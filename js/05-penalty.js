(function() {
const MAX_ROUNDS = 5;
const CW = 780, CH = 520;
let myTeam = null, rivalTeam = null;
let myGoals = 0, rivalGoals = 0, round = 1;

let phase = 'idle';
let aimX = 0.5, aimY = 0.28;
let power = 0, curve = 0, chargeStart = 0, chargeRAF = null;
let ball, keeper, taker;
let particles = [];
let netRipple = 0, shake = 0, flashAlpha = 0;
let animRAF = null, lastT = 0;
let myShots = [], rivalShots = [];
let pointerDown = false;
let difficulty = 'normal';
let lastPointerX = 0.5;
let audioCtx = null;
let crowdT = 0;
let slowMo = 1;
let resultTimer = 0;
let camY = 0; // subtle camera bob

const DIFF = {
easy: { reach: 0.11, react: 0.48, ai: 0.40, jitter: 0.012, dive: 0.020 },
normal: { reach: 0.13, react: 0.70, ai: 0.55, jitter: 0.022, dive: 0.028 },
hard: { reach: 0.15, react: 0.88, ai: 0.70, jitter: 0.034, dive: 0.036 }
};

const GOAL = { x0: 0.22, x1: 0.78, y0: 0.08, y1: 0.36 };

function beep(freq, dur, type, vol) {
try {
if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
const o = audioCtx.createOscillator();
const g = audioCtx.createGain();
o.type = type || 'sine';
o.frequency.value = freq;
g.gain.value = vol || 0.07;
o.connect(g); g.connect(audioCtx.destination);
o.start();
g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
o.stop(audioCtx.currentTime + dur);
} catch (e) {}
}

function setDiffUI() {
document.querySelectorAll('#penaltyDiff button').forEach(b => {
b.classList.toggle('active', b.getAttribute('data-diff') === difficulty);
});
}
window.setPenaltyDiff = function(d) { difficulty = d; setDiffUI(); };

function populateSelects() {
const mySel = document.getElementById('myTeamSelect');
const rivSel = document.getElementById('rivalTeamSelect');
if (!mySel || !rivSel || typeof teams === 'undefined') return;
const list = Object.values(teams).sort((a, b) => {
if (a.league !== b.league) return a.league === 'primera' ? -1 : 1;
return a.name.localeCompare(b.name, 'es');
});
const opts = list.map(t => {
const tag = t.league === 'primera' ? '1ª' : '2ª';
return '<option value="' + t.id + '">' + t.name + ' (' + tag + ')</option>';
}).join('');
mySel.innerHTML = opts;
rivSel.innerHTML = opts;
if (list.length > 1) { mySel.value = list[0].id; rivSel.value = list[1].id; }
}

function getTeam(id) {
return (typeof teams !== 'undefined' && teams[id]) ? teams[id] : { id: id, name: id, initials: '??' };
}

function setHudPower(p, show) {
const wrap = document.getElementById('hudPower');
const fill = document.getElementById('hudPowerFill');
if (!wrap || !fill) return;
wrap.style.opacity = show ? '1' : '0.35';
fill.style.height = Math.round(Math.max(0, Math.min(1, p)) * 100) + '%';
}

function resetScene(forAI) {

ball = {
x: 0.5, y: 0.72, z: 0,
vx: 0, vy: 0, vz: 0,
r: 13, spin: 0, trail: [], rot: 0,
_isAI: false, _t: 0
};
keeper = {
x: 0.5, y: 0.30,
tx: 0.5, ty: 0.30,
dive: 0, side: 0, state: 'ready'
};

taker = {
x: 0.5, y: 0.98,
run: 0, leg: 0,
plant: 0
};
particles = [];
netRipple = 0;
slowMo = 1;
camY = 0;
}

window.startPenaltyGame = function() {
const myId = document.getElementById('myTeamSelect').value;
const rivId = document.getElementById('rivalTeamSelect').value;
if (myId === rivId) { alert('Elige dos equipos diferentes.'); return; }
myTeam = getTeam(myId);
rivalTeam = getTeam(rivId);
myGoals = 0; rivalGoals = 0; round = 1;
myShots = []; rivalShots = [];
phase = 'ready';
document.getElementById('penaltySetup').style.display = 'none';
document.getElementById('penaltyGame').style.display = 'block';
document.getElementById('psMyTeam').textContent = myTeam.name;
document.getElementById('psRivalTeam').textContent = rivalTeam.name;
document.getElementById('psMyGoals').textContent = '0';
document.getElementById('psRivalGoals').textContent = '0';
document.getElementById('psRound').textContent = '1';
document.getElementById('psTurn').textContent = 'Tu turno';
document.getElementById('psResult').style.display = 'none';
document.getElementById('psHint').textContent = 'Haz clic para iniciar la carrera hacia el penalti.';
setHudPower(0, false);
renderShots();
resetScene(false);
lastT = 0;
loop();
try { localStorage.setItem('fw_penalties', String(Number(localStorage.getItem('fw_penalties') || 0) + 1)); } catch (e) {}
};

window.resetPenaltyGame = function() {
cancelAnimationFrame(animRAF);
cancelAnimationFrame(chargeRAF);
phase = 'idle';
document.getElementById('penaltyGame').style.display = 'none';
document.getElementById('penaltySetup').style.display = 'block';
setHudPower(0, false);
};

function renderShots() {
const box = document.getElementById('psShotsMy');
if (!box) return;
let html = '';
for (let i = 0; i < MAX_ROUNDS; i++) {
const cls = i < myShots.length ? (myShots[i] ? 'goal' : 'miss') : 'pending';
html += '<span class="shot-dot ' + cls + '"></span>';
}
html += '<span class="shot-sep"></span>';
for (let i = 0; i < MAX_ROUNDS; i++) {
const cls = i < rivalShots.length ? (rivalShots[i] ? 'goal' : 'miss') : 'pending';
html += '<span class="shot-dot ' + cls + '"></span>';
}
box.innerHTML = html;
}

function updateScoreboard() {
document.getElementById('psMyGoals').textContent = myGoals;
document.getElementById('psRivalGoals').textContent = rivalGoals;
document.getElementById('psRound').textContent = Math.min(round, MAX_ROUNDS);
renderShots();
}

function canvasPos(e) {
const c = document.getElementById('penaltyCanvas');
const rect = c.getBoundingClientRect();
const clientX = e.touches ? e.touches[0].clientX : e.clientX;
const clientY = e.touches ? e.touches[0].clientY : e.clientY;
return {
x: (clientX - rect.left) / rect.width,
y: (clientY - rect.top) / rect.height
};
}

function onPointerDown(e) {
e.preventDefault();
if (phase === 'ready') {
phase = 'runup';
taker.run = 0;
document.getElementById('psHint').textContent = 'Carrera… apunta a la portería. Al llegar, mantén pulsado para potencia.';
beep(150, 0.05, 'triangle', 0.04);
return;
}
if ((phase === 'runup' && taker.run > 0.88) || phase === 'aim') {
startCharge(e);
}
}

function startCharge(e) {
pointerDown = true;
phase = 'charging';
power = 0; curve = 0;
chargeStart = performance.now();
const p = canvasPos(e);
lastPointerX = p.x;
aimX = clamp(p.x, GOAL.x0 - 0.05, GOAL.x1 + 0.05);
aimY = clamp(p.y, GOAL.y0 - 0.02, GOAL.y1 + 0.05);
setHudPower(0, true);
beep(200, 0.04, 'triangle', 0.04);
const tick = (t) => {
if (!pointerDown) return;
power = Math.min(1, (t - chargeStart) / 950);
setHudPower(power, true);
chargeRAF = requestAnimationFrame(tick);
};
chargeRAF = requestAnimationFrame(tick);
}

function onPointerMove(e) {
if (phase !== 'ready' && phase !== 'runup' && phase !== 'aim' && phase !== 'charging') return;
const p = canvasPos(e);
aimX = clamp(p.x, 0.05, 0.95);
aimY = clamp(p.y, 0.04, 0.55);
if (phase === 'charging') {
curve = clamp(curve + (p.x - lastPointerX) * 11, -1, 1);
lastPointerX = p.x;
}
}

function onPointerUp(e) {
if (phase !== 'charging') return;
e.preventDefault();
pointerDown = false;
cancelAnimationFrame(chargeRAF);
setHudPower(power, true);
taker.plant = 1;
shoot(aimX, aimY, Math.max(0.28, power), curve, false);
}

function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

function spawn(x, y, n, color) {
for (let i = 0; i < n; i++) {
particles.push({
x: x, y: y,
vx: (Math.random() - 0.5) * 0.028,
vy: (Math.random() - 0.5) * 0.022 - 0.004,
life: 0.45 + Math.random() * 0.55,
max: 0.45 + Math.random() * 0.55,
r: 1.5 + Math.random() * 3.2,
color: color
});
}
}

function shoot(tx, ty, pow, spin, isAI) {
phase = 'flying';
const cfg = DIFF[difficulty];
slowMo = 1;

const reacts = Math.random() < cfg.react;
const bias = reacts ? (tx - 0.5) * (0.48 + Math.random() * 0.42) : (Math.random() - 0.5) * 1.05;
const hBias = reacts ? (ty - 0.22) * 0.5 : (Math.random() - 0.5) * 0.18;
keeper.tx = clamp(0.5 + bias, 0.24, 0.76);
keeper.ty = clamp(0.30 + hBias, 0.14, 0.38);
keeper.dive = 0;
keeper.state = 'diving';
keeper.side = Math.sign(keeper.tx - 0.5) || 1;

const jitter = cfg.jitter + (pow > 0.88 ? 0.03 : 0) + (Math.abs(spin) > 0.75 ? 0.012 : 0);
tx = clamp(tx + (Math.random() - 0.5) * jitter * 2, 0.05, 0.95);
ty = clamp(ty + (Math.random() - 0.5) * jitter * 1.4, 0.04, 0.55);

ball.x = 0.5; ball.y = 0.72; ball.z = 0.03;
ball.trail = []; ball.rot = 0; ball.spin = spin;
ball._isAI = isAI; ball._tx = tx; ball._ty = ty; ball._pow = pow;
ball._t = 0; ball._maxT = 34 + pow * 18;

const dx = tx - ball.x, dy = ty - ball.y;
const dist = Math.sqrt(dx * dx + dy * dy) || 0.01;
const speed = 0.012 + pow * 0.028;
ball.vx = (dx / dist) * speed;
ball.vy = (dy / dist) * speed;
const loft = Math.max(0, (0.32 - ty)) * 0.14 + pow * 0.03;
ball.vz = loft;
ball._spinF = spin * 0.0017 * (0.55 + pow);

beep(250 + pow * 90, 0.07, 'square', 0.05);
spawn(0.5, 0.72, 8, 'rgba(190,170,110,0.75)');
setTimeout(function() { setHudPower(0, false); }, 400);
}

function updateFlying(dt) {
const cfg = DIFF[difficulty];
const s = slowMo * (dt / 16);
ball._t += s;

ball.vx += ball._spinF * s;
ball.x += ball.vx * s;
ball.y += ball.vy * s;
ball.vz -= 0.003 * s;
ball.z = Math.max(0, ball.z + ball.vz * s);
ball.rot += (0.3 + ball._pow * 0.35) * s;

ball.trail.push({ x: ball.x, y: ball.y - ball.z * 0.35 });
if (ball.trail.length > 18) ball.trail.shift();

keeper.dive = Math.min(1, keeper.dive + cfg.dive * s);
const ease = 1 - Math.pow(1 - keeper.dive, 2.3);
keeper.x = 0.5 + (keeper.tx - 0.5) * ease;
keeper.y = 0.30 + (keeper.ty - 0.30) * ease;

if (ball.y < 0.48 && ball.y > 0.34 && slowMo > 0.42) {
slowMo = Math.max(0.42, slowMo - 0.025);
}

camY = (0.72 - ball.y) * 0.04;

if (ball.y <= 0.34 || ball._t > ball._maxT) {
resolveShot(ball._tx, ball._ty, ball._pow, ball._isAI);
}
}

function resolveShot(tx, ty, pow, isAI) {
const cfg = DIFF[difficulty];
slowMo = 1;
const inX = tx > GOAL.x0 && tx < GOAL.x1;
const inY = ty > GOAL.y0 && ty < GOAL.y1;
const inMouth = inX && inY;
const post = (Math.abs(tx - GOAL.x0) < 0.02 || Math.abs(tx - GOAL.x1) < 0.02) && ty > GOAL.y0 - 0.015 && ty < GOAL.y1;
const bar = inX && Math.abs(ty - GOAL.y0) < 0.02;
const reach = cfg.reach + (1 - pow) * 0.025;
const distK = Math.hypot(tx - keeper.x, (ty - keeper.y) * 0.8);
const saved = inMouth && distK < reach && keeper.dive > 0.28;

let isGoal = false, msg = '', good = false;

if (post || bar) {
msg = bar ? '¡Al larguero!' : '¡Al palo!';
beep(125, 0.14, 'sawtooth', 0.08);
spawn(tx, ty, 16, 'rgba(255,255,255,0.9)');
shake = 9;
} else if (saved) {
msg = isAI ? '¡Parada de tu portero!' : '¡Paradón del portero!';
good = !!isAI;
beep(95, 0.16, 'triangle', 0.09);
spawn(keeper.x, keeper.y, 18, 'rgba(255,170,50,0.95)');
shake = 5;
keeper.state = 'grounded';
} else if (!inMouth || pow < 0.22) {
msg = ty < GOAL.y0 ? '¡Por encima!' : (!inX ? '¡Desviado!' : '¡Tiro flojo!');
beep(80, 0.1, 'sine', 0.05);
} else {
isGoal = true;
msg = isAI ? ('¡Gol de ' + rivalTeam.name + '!') : '¡GOOOOOOL!';
good = !isAI;
netRipple = 1.3;
shake = 14;
flashAlpha = 0.4;
spawn(tx, ty, 30, 'rgba(255,77,0,0.95)');
spawn(tx, ty, 14, 'rgba(255,255,255,0.85)');
beep(440, 0.07, 'sine', 0.07);
setTimeout(function() { beep(554, 0.08, 'sine', 0.06); }, 70);
setTimeout(function() { beep(659, 0.15, 'sine', 0.05); }, 150);
}

if (!isAI) { myShots.push(isGoal); if (isGoal) myGoals++; }
else { rivalShots.push(isGoal); if (isGoal) rivalGoals++; }
updateScoreboard();
showFlash(msg, good);
phase = 'result';
resultTimer = 0;
}

function updateResult(dt) {
resultTimer += dt;
if (netRipple > 0) netRipple -= 0.022 * (dt / 16);
if (shake > 0) shake *= Math.pow(0.87, dt / 16);
if (flashAlpha > 0) flashAlpha -= 0.014 * (dt / 16);
if (resultTimer > 1150) {
const isAI = ball && ball._isAI;
if (!isAI) {
if (round >= MAX_ROUNDS && rivalShots.length >= MAX_ROUNDS) endGame();
else {
phase = 'ai';
document.getElementById('psTurn').textContent = 'Turno del rival';
document.getElementById('psHint').textContent = rivalTeam.name + ' se prepara para lanzar...';
resetScene(true);
setTimeout(aiSequence, 800 + Math.random() * 400);
}
} else {
round++;
if (round > MAX_ROUNDS) endGame();
else {
phase = 'ready';
document.getElementById('psTurn').textContent = 'Tu turno';
document.getElementById('psHint').textContent = 'Ronda ' + round + '. Clic para correr y chutar.';
document.getElementById('psRound').textContent = round;
resetScene(false);
}
}
}
}

function aiSequence() {
if (phase === 'idle' || phase === 'done') return;
phase = 'runup';
taker.run = 0;
const step = () => {
if (phase === 'done' || phase === 'idle') return;
taker.run = Math.min(1, taker.run + 0.045);
taker.y = 0.98 + (0.78 - 0.98) * taker.run;
taker.leg = Math.sin(taker.run * 20) * 0.55;
if (taker.run < 1) { setTimeout(step, 28); return; }
const cfg = DIFF[difficulty];
let tx, ty, pow, spin;
if (Math.random() < cfg.ai) {
const side = Math.random() < 0.5 ? -1 : 1;
tx = 0.5 + side * (0.22 + Math.random() * 0.14);
ty = 0.12 + Math.random() * 0.16;
pow = 0.58 + Math.random() * 0.32;
spin = side * (0.3 + Math.random() * 0.5);
} else {
tx = 0.32 + Math.random() * 0.36;
ty = 0.18 + Math.random() * 0.18;
pow = 0.36 + Math.random() * 0.38;
spin = (Math.random() - 0.5) * 0.55;
}
taker.plant = 1;
shoot(tx, ty, pow, spin, true);
};
step();
}

function showFlash(msg, good) {
const el = document.getElementById('psResult');
el.style.display = 'block';
el.textContent = msg;
el.style.borderColor = good ? 'rgba(34,197,94,0.5)' : 'rgba(239,68,68,0.45)';
el.style.background = good ? 'rgba(34,197,94,0.14)' : 'rgba(239,68,68,0.12)';
setTimeout(function() { if (phase !== 'done') el.style.display = 'none'; }, 1300);
}

function endGame() {
phase = 'done';
const el = document.getElementById('psResult');
el.style.display = 'block';
let msg;
if (myGoals > rivalGoals) msg = '¡Victoria! ' + myTeam.name + ' ' + myGoals + ' – ' + rivalGoals + ' ' + rivalTeam.name;
else if (myGoals < rivalGoals) msg = 'Derrota. ' + myTeam.name + ' ' + myGoals + ' – ' + rivalGoals + ' ' + rivalTeam.name;
else msg = 'Empate ' + myGoals + ' – ' + rivalGoals + '. ¡Gran tanda!';
el.textContent = msg;
el.style.borderColor = 'rgba(255,77,0,0.5)';
el.style.background = 'rgba(255,77,0,0.14)';
document.getElementById('psTurn').textContent = 'Fin de la tanda';
document.getElementById('psHint').textContent = 'Reinicia para otra tanda o cambia equipos/dificultad.';
try {
const best = Number(localStorage.getItem('fw_pen_best') || 0);
if (myGoals > best) localStorage.setItem('fw_pen_best', String(myGoals));
} catch (e) {}
beep(523, 0.09, 'sine', 0.06);
setTimeout(function() { beep(659, 0.1, 'sine', 0.05); }, 90);
setTimeout(function() { beep(784, 0.16, 'sine', 0.05); }, 200);
}

function updateRunup(dt) {
taker.run = Math.min(1, taker.run + 0.017 * (dt / 16));
taker.y = 0.98 + (0.78 - 0.98) * taker.run;
taker.leg = Math.sin(taker.run * 22) * 0.6;
camY = taker.run * 0.015;
if (taker.run >= 1) {
phase = 'aim';
document.getElementById('psHint').textContent = '¡Ahora! Mantén pulsado = potencia. Mueve a los lados = efecto. Suelta = chut.';
beep(320, 0.04, 'sine', 0.03);
}
}

function updateParticles(dt) {
for (let i = particles.length - 1; i >= 0; i--) {
const p = particles[i];
p.x += p.vx * (dt / 16);
p.y += p.vy * (dt / 16);
p.vy += 0.00035 * (dt / 16);
p.life -= 0.026 * (dt / 16);
if (p.life <= 0) particles.splice(i, 1);
}
}

function perspY(ny) {

return ny;
}
function scaleAt(ny) {

return 0.55 + (ny * 0.7);
}

function drawKeeper(ctx) {
if (!keeper) return;
const kx = keeper.x * CW;
const ky = (keeper.y - camY) * CH;
const sc = scaleAt(keeper.y) * 1.05;
const lean = (keeper.x - 0.5) * 55;
const dive = keeper.dive;
ctx.save();
ctx.translate(kx, ky);
ctx.scale(sc, sc);
ctx.rotate(lean * Math.PI / 180);

ctx.fillStyle = 'rgba(0,0,0,0.3)';
ctx.beginPath();
ctx.ellipse(0, 28, 22, 7, 0, 0, Math.PI * 2);
ctx.fill();

ctx.strokeStyle = '#0b1220';
ctx.lineWidth = 9;
ctx.lineCap = 'round';
const legOut = dive * 28 * keeper.side;
ctx.beginPath();
ctx.moveTo(-5, 8); ctx.lineTo(-14 - Math.abs(legOut) * 0.3, 36);
ctx.moveTo(5, 8); ctx.lineTo(14 + Math.abs(legOut) * 0.3, 36);
ctx.stroke();

ctx.fillStyle = '#1e3a5f';
ctx.beginPath();
ctx.moveTo(-15, -14); ctx.lineTo(15, -14); ctx.lineTo(13, 14); ctx.lineTo(-13, 14);
ctx.closePath();
ctx.fill();

ctx.fillStyle = 'rgba(255,255,255,0.35)';
ctx.font = 'bold 11px sans-serif';
ctx.textAlign = 'center';
ctx.fillText('1', 0, 6);

const armR = 22 + dive * 26;
ctx.strokeStyle = '#1e3a5f';
ctx.lineWidth = 7;
ctx.beginPath();
ctx.moveTo(-12, -4); ctx.lineTo(-armR, -10 - dive * 14);
ctx.moveTo(12, -4); ctx.lineTo(armR, -10 - dive * 14);
ctx.stroke();

ctx.fillStyle = '#ff4d00';
ctx.beginPath();
ctx.arc(-armR, -10 - dive * 14, 9, 0, Math.PI * 2);
ctx.arc(armR, -10 - dive * 14, 9, 0, Math.PI * 2);
ctx.fill();

ctx.fillStyle = '#e8c4a0';
ctx.beginPath();
ctx.arc(0, -26, 12, 0, Math.PI * 2);
ctx.fill();
ctx.fillStyle = '#1a1a1a';
ctx.beginPath();
ctx.arc(-4, -27, 1.8, 0, Math.PI * 2);
ctx.arc(4, -27, 1.8, 0, Math.PI * 2);
ctx.fill();
ctx.restore();
}

function drawTaker(ctx) {
if (!taker) return;
if (!(phase === 'ready' || phase === 'runup' || phase === 'aim' || phase === 'charging' || (phase === 'flying' && !ball._isAI))) return;
const tx = taker.x * CW;
const ty = (taker.y - camY) * CH;
const sc = scaleAt(taker.y) * 1.15;
ctx.save();
ctx.translate(tx, ty);
ctx.scale(sc, sc);

ctx.fillStyle = 'rgba(0,0,0,0.28)';
ctx.beginPath();
ctx.ellipse(0, 30, 20, 6, 0, 0, Math.PI * 2);
ctx.fill();

ctx.strokeStyle = '#111827';
ctx.lineWidth = 9;
ctx.lineCap = 'round';
const lp = taker.leg || 0;
const plant = taker.plant || 0;
ctx.beginPath();
ctx.moveTo(-6, 6); ctx.lineTo(-12 - lp * 14, 34);
ctx.moveTo(6, 6); ctx.lineTo(12 + lp * 14 + plant * 8, 34 - plant * 6);
ctx.stroke();

ctx.fillStyle = '#0a0a0a';
ctx.beginPath();
ctx.ellipse(-12 - lp * 14, 36, 9, 4, 0, 0, Math.PI * 2);
ctx.ellipse(12 + lp * 14, 36, 9, 4, 0, 0, Math.PI * 2);
ctx.fill();

ctx.fillStyle = '#0f172a';
ctx.beginPath();
ctx.moveTo(-14, -16); ctx.lineTo(14, -16); ctx.lineTo(12, 12); ctx.lineTo(-12, 12);
ctx.closePath();
ctx.fill();

ctx.strokeStyle = '#0f172a';
ctx.lineWidth = 7;
const armSwing = phase === 'charging' ? 0.4 : 0.15;
ctx.beginPath();
ctx.moveTo(-11, -4); ctx.lineTo(-20, 8 - armSwing * 10);
ctx.moveTo(11, -4); ctx.lineTo(20, 8 - armSwing * 10);
ctx.stroke();

ctx.fillStyle = '#e8c4a0';
ctx.beginPath();
ctx.arc(0, -28, 12, 0, Math.PI * 2);
ctx.fill();
ctx.fillStyle = '#1a1a1a';
ctx.beginPath();
ctx.arc(-3.5, -29, 1.7, 0, Math.PI * 2);
ctx.arc(3.5, -29, 1.7, 0, Math.PI * 2);
ctx.fill();
ctx.restore();
}

function draw() {
const c = document.getElementById('penaltyCanvas');
if (!c) return;
const ctx = c.getContext('2d');
crowdT += 0.025;

ctx.save();
if (shake > 0.5) {
ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake * 0.6);
}
ctx.clearRect(-30, -30, CW + 60, CH + 60);

const sky = ctx.createLinearGradient(0, 0, 0, CH * 0.18);
sky.addColorStop(0, '#07060f');
sky.addColorStop(1, '#0c2418');
ctx.fillStyle = sky;
ctx.fillRect(0, 0, CW, CH * 0.18);

[[0.18, 0.02], [0.82, 0.02]].forEach(function(p) {
const g = ctx.createRadialGradient(p[0]*CW, p[1]*CH, 10, p[0]*CW, p[1]*CH, 160);
g.addColorStop(0, 'rgba(255,245,200,0.12)');
g.addColorStop(1, 'rgba(255,245,200,0)');
ctx.fillStyle = g;
ctx.fillRect(0, 0, CW, CH * 0.4);
});

ctx.fillStyle = '#151022';
ctx.fillRect(0, CH * 0.10, CW, CH * 0.09);
for (let i = 0; i < 48; i++) {
const cx = (i / 48) * CW + Math.sin(crowdT + i * 0.7) * 2;
const cy = CH * 0.115 + (i % 4) * 5 + Math.sin(crowdT * 1.5 + i) * 1.2;
ctx.fillStyle = 'hsla(' + ((i * 41) % 360) + ',35%,40%,0.5)';
ctx.fillRect(cx, cy, 5, 6);
}

const pitchTop = CH * 0.17;
for (let i = 0; i < 14; i++) {
const y0 = pitchTop + (CH - pitchTop) * (i / 14);
const y1 = pitchTop + (CH - pitchTop) * ((i + 1) / 14);

const far = i / 14;
ctx.fillStyle = i % 2 === 0
? 'rgb(' + Math.floor(8 + far * 6) + ',' + Math.floor(90 - far * 20) + ',' + Math.floor(40 - far * 8) + ')'
: 'rgb(' + Math.floor(6 + far * 5) + ',' + Math.floor(75 - far * 18) + ',' + Math.floor(34 - far * 7) + ')';
ctx.fillRect(0, y0 - camY * CH, CW, y1 - y0 + 1);
}

ctx.strokeStyle = 'rgba(255,255,255,0.22)';
ctx.lineWidth = 2;
ctx.beginPath();
ctx.moveTo(CW * 0.01, CH);
ctx.lineTo(CW * 0.18, pitchTop);
ctx.moveTo(CW * 0.99, CH);
ctx.lineTo(CW * 0.82, pitchTop);
ctx.stroke();

ctx.strokeStyle = 'rgba(255,255,255,0.38)';
ctx.lineWidth = 2.5;
const boxY = CH * 0.10 - camY * CH;
ctx.strokeRect(CW * 0.14, boxY, CW * 0.72, CH * 0.42);
ctx.strokeRect(CW * 0.28, boxY, CW * 0.44, CH * 0.16);

ctx.beginPath();
ctx.arc(CW * 0.5, CH * 0.55 - camY * CH, CW * 0.11, 0.15 * Math.PI, 0.85 * Math.PI);
ctx.stroke();

ctx.fillStyle = 'rgba(255,255,255,0.8)';
ctx.beginPath();
ctx.arc(CW * 0.5, CH * 0.72 - camY * CH, 5, 0, Math.PI * 2);
ctx.fill();

const gx = GOAL.x0 * CW, gy = (GOAL.y0 - camY) * CH;
const gw = (GOAL.x1 - GOAL.x0) * CW, gh = (GOAL.y1 - GOAL.y0) * CH;
const gin = ctx.createLinearGradient(gx, gy, gx, gy + gh);
gin.addColorStop(0, 'rgba(0,0,0,0.55)');
gin.addColorStop(1, 'rgba(0,0,0,0.22)');
ctx.fillStyle = gin;
ctx.fillRect(gx, gy, gw, gh);

ctx.save();
if (netRipple > 0) ctx.translate(Math.sin(netRipple * 24) * 3.5, Math.cos(netRipple * 18) * 2);
ctx.strokeStyle = 'rgba(220,225,240,0.2)';
ctx.lineWidth = 1;
for (let i = 0; i <= 18; i++) {
const x = gx + gw * i / 18;
ctx.beginPath();
ctx.moveTo(x, gy);
ctx.lineTo(x + (i - 9) * 1.4, gy + gh);
ctx.stroke();
}
for (let j = 0; j <= 10; j++) {
const y = gy + gh * j / 10;
ctx.beginPath();
ctx.moveTo(gx, y); ctx.lineTo(gx + gw, y);
ctx.stroke();
}
ctx.restore();

ctx.strokeStyle = '#f0f0f0';
ctx.lineWidth = 9;
ctx.lineCap = 'butt';
ctx.beginPath();
ctx.moveTo(gx, gy + gh + 8);
ctx.lineTo(gx, gy);
ctx.lineTo(gx + gw, gy);
ctx.lineTo(gx + gw, gy + gh + 8);
ctx.stroke();
ctx.strokeStyle = 'rgba(255,255,255,0.45)';
ctx.lineWidth = 2;
ctx.beginPath();
ctx.moveTo(gx + 5, gy + gh);
ctx.lineTo(gx + 5, gy + 4);
ctx.lineTo(gx + gw - 5, gy + 4);
ctx.lineTo(gx + gw - 5, gy + gh);
ctx.stroke();

if (phase === 'ready' || phase === 'runup' || phase === 'aim' || phase === 'charging') {
const ax = aimX * CW, ay = (aimY - camY) * CH;
const hot = power > 0.85;
ctx.strokeStyle = hot ? 'rgba(239,68,68,0.9)' : 'rgba(255,77,0,0.85)';
ctx.lineWidth = 2.2;
ctx.beginPath();
ctx.arc(ax, ay, 13, 0, Math.PI * 2);
ctx.stroke();
ctx.beginPath();
ctx.moveTo(ax - 20, ay); ctx.lineTo(ax + 20, ay);
ctx.moveTo(ax, ay - 20); ctx.lineTo(ax, ay + 20);
ctx.stroke();

ctx.strokeStyle = 'rgba(255,77,0,0.25)';
ctx.setLineDash([4, 4]);
ctx.beginPath();
ctx.moveTo(CW * 0.5, CH * 0.72 - camY * CH);
ctx.lineTo(ax, ay);
ctx.stroke();
ctx.setLineDash([]);
if (phase === 'charging' && Math.abs(curve) > 0.08) {
ctx.strokeStyle = 'rgba(0,229,255,0.8)';
ctx.beginPath();
ctx.arc(ax, ay, 24, curve > 0 ? -1 : Math.PI - 1, curve > 0 ? 1 : Math.PI + 1);
ctx.stroke();
}
}

drawKeeper(ctx);

if (ball && ball.trail) {
for (let i = 0; i < ball.trail.length; i++) {
const tr = ball.trail[i];
const a = ((i + 1) / ball.trail.length) * 0.4;
ctx.beginPath();
ctx.arc(tr.x * CW, (tr.y - camY) * CH, ball.r * (0.3 + a * 0.5) * scaleAt(tr.y), 0, Math.PI * 2);
ctx.fillStyle = 'rgba(255,255,255,' + a + ')';
ctx.fill();
}
}

if (ball) {
const sc = scaleAt(ball.y) * (1 + ball.z * 0.5);
const bx = ball.x * CW;
const by = (ball.y - ball.z * 0.38 - camY) * CH;
const br = ball.r * sc;

ctx.fillStyle = 'rgba(0,0,0,' + (0.35 * (1 - ball.z * 0.65)) + ')';
ctx.beginPath();
ctx.ellipse(ball.x * CW, (ball.y - camY) * CH + 10, br * 1.05, br * 0.35, 0, 0, Math.PI * 2);
ctx.fill();
ctx.save();
ctx.translate(bx, by);
ctx.rotate(ball.rot || 0);
const grd = ctx.createRadialGradient(-br * 0.3, -br * 0.35, br * 0.1, 0, 0, br);
grd.addColorStop(0, '#fff');
grd.addColorStop(0.65, '#e6e6e6');
grd.addColorStop(1, '#a8a8a8');
ctx.beginPath();
ctx.arc(0, 0, br, 0, Math.PI * 2);
ctx.fillStyle = grd;
ctx.fill();
ctx.strokeStyle = '#2a2a2a';
ctx.lineWidth = 1.2;
ctx.stroke();
ctx.strokeStyle = '#333';
ctx.beginPath();
for (let i = 0; i < 5; i++) {
const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
const x = Math.cos(a) * br * 0.55, y = Math.sin(a) * br * 0.55;
if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
}
ctx.closePath();
ctx.stroke();
ctx.beginPath();
ctx.arc(0, 0, br * 0.28, 0, Math.PI * 2);
ctx.stroke();
ctx.restore();
}

drawTaker(ctx);

particles.forEach(function(p) {
ctx.globalAlpha = Math.max(0, p.life / p.max);
ctx.fillStyle = p.color;
ctx.beginPath();
ctx.arc(p.x * CW, (p.y - camY) * CH, p.r, 0, Math.PI * 2);
ctx.fill();
ctx.globalAlpha = 1;
});

if (flashAlpha > 0) {
ctx.fillStyle = 'rgba(255,210,100,' + flashAlpha + ')';
ctx.fillRect(0, 0, CW, CH);
}

ctx.restore();
}

function loop(t) {
if (phase === 'idle') return;
const now = t || performance.now();
if (!lastT) lastT = now;
const dt = Math.min(32, now - lastT);
lastT = now;

if (phase === 'runup') updateRunup(dt);
if (phase === 'flying') updateFlying(dt);
if (phase === 'result') updateResult(dt);
updateParticles(dt);

draw();
animRAF = requestAnimationFrame(loop);
}

function bindCanvas() {
const c = document.getElementById('penaltyCanvas');
if (!c || c._penBound) return;
c._penBound = true;
c.addEventListener('mousedown', onPointerDown);
c.addEventListener('mousemove', onPointerMove);
window.addEventListener('mouseup', onPointerUp);
c.addEventListener('touchstart', onPointerDown, { passive: false });
c.addEventListener('touchmove', onPointerMove, { passive: false });
window.addEventListener('touchend', onPointerUp);
}

function initPenalty() {
populateSelects();
bindCanvas();
setDiffUI();
}
if (document.readyState === 'loading') {
document.addEventListener('DOMContentLoaded', initPenalty);
} else {
setTimeout(initPenalty, 80);
setTimeout(populateSelects, 300);
setTimeout(populateSelects, 1000);
}
})();

document.querySelectorAll('.section-action[aria-controls]').forEach((button) => {
button.addEventListener('click', () => {
const panel = document.getElementById(button.getAttribute('aria-controls'));
if (!panel) return;
const willOpen = panel.hidden;
panel.hidden = !willOpen;
button.setAttribute('aria-expanded', String(willOpen));
const label = (button.textContent || '').trim().replace(/^[＋−]\s*/, '');
const prefix = button.classList.contains('hero-action') ? 'Descubrir FutbolX' : label;
button.innerHTML = '<span>' + (willOpen ? '−' : '＋') + '</span> ' + (willOpen ? 'Cerrar información' : prefix);
if (willOpen) panel.scrollIntoView({behavior: 'smooth', block: 'nearest'});
});
});
