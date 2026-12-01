const squadGrid = document.getElementById('squadGrid');
if (squadGrid) {
players.forEach(p => {
const card = document.createElement('div');
card.className = 'player-card';
card.onclick = () => openModal(p.id);
var avHtml = p.photo
? '<div class="avatar has-img"><img src="' + p.photo + '" alt="' + p.name + '"></div>'
: '<div class="avatar">' + p.initials + '</div>';
card.innerHTML = avHtml + '<h4>' + p.name + '</h4><div class="pos">' + p.pos + ' · ' + p.cat + '</div><div class="meta">' + p.goles + ' goles · ' + p.asist + ' asist.</div>';
squadGrid.appendChild(card);
});
}

const playerList = document.getElementById('playerList');
if (playerList) {
players.forEach(p => {
const item = document.createElement('div');
item.className = 'player-item';
item.dataset.id = p.id;
var av = p.photo
? '<div class="player-avatar has-img"><img src="' + p.photo + '" alt="' + p.name + '"></div>'
: '<div class="player-avatar">' + p.initials + '</div>';
item.innerHTML = av + '<div class="player-meta"><h5>' + p.name + '</h5><span>' + p.pos + ' · ' + p.cat + '</span></div>';
item.addEventListener('click', () => selectPlayer(p.id));
playerList.appendChild(item);
});
}

(function preloadLeagueStars() {
Object.values(teams).forEach(t => {
t.stars.forEach((star, i) => {
const pid = t.id + '_star_' + i;
if (players.find(x => x.id === pid)) return;
const initials = star.name.split(' ').map(w => w[0]).join('').slice(0, 3).toUpperCase();
const starPhotos = ['https://images.unsplash.com/photo-1560272564-de3932e39068?auto=format&fit=crop&w=400&q=80', 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=400&q=80', 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=400&q=80', 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=400&q=80', 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=400&q=80', 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=400&q=80', 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=400&q=80', 'https://images.unsplash.com/photo-1459865264687-595d652de67e?auto=format&fit=crop&w=400&q=80', 'https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?auto=format&fit=crop&w=400&q=80', 'https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&w=400&q=80'];
players.push({
id: pid,
name: star.name,
initials: initials,
photo: photoFor(star.name) || starPhotos[0],
pos: star.pos,
cat: t.name,
age: 24,
nac: 'España',
pie: 'Derecho',
goles: 6 + i,
asist: 3 + i,
partidos: 18,
nota: (8.2 + i * 0.2).toFixed(1),
bio: star.note + ' · ' + t.name,
responses: [
'¡Hola! Soy ' + star.name + ' del ' + t.name + '. ' + star.note + '.',
'Entrenamos a un nivel muy alto. LaLiga es muy exigente.',
'Mi objetivo es ganar títulos con el club. ¡Gracias por el apoyo!',
'¿Sigues al ' + t.name + '? La afición es increíble.',
'Cualquier duda sobre fútbol o entrenamiento, ¡pregúntame!'
]
});
});
});

const playerList = document.getElementById('playerList');
if (playerList) {

players.filter(p => p.id.includes('_star_')).forEach(p => {
if (playerList.querySelector('[data-id="' + p.id + '"]')) return;
const item = document.createElement('div');
item.className = 'player-item';
item.dataset.id = p.id;
var av = p.photo
? '<div class="player-avatar has-img"><img src="' + p.photo + '" alt="' + p.name + '"></div>'
: '<div class="player-avatar">' + p.initials + '</div>';
item.innerHTML = av + '<div class="player-meta"><h5>' + p.name + '</h5><span>' + p.pos + ' · ' + p.cat + '</span></div>';
item.addEventListener('click', () => selectPlayer(p.id));
playerList.appendChild(item);
});
}
})();

let currentModalPlayer = null;

function openModal(id) {
const p = players.find(x => x.id === id);
if (!p) return;
currentModalPlayer = p;
var mAv = document.getElementById('mAvatar');
if (mAv) {
if (p.photo) {
mAv.className = 'modal-avatar has-img';
mAv.innerHTML = '<img src="' + p.photo + '" alt="' + p.name + '">';
} else {
mAv.className = 'modal-avatar';
mAv.textContent = p.initials;
}
}
document.getElementById('mName').textContent = p.name;
document.getElementById('mPos').textContent = p.pos + ' · ' + p.cat;
document.getElementById('mGoles').textContent = p.goles;
document.getElementById('mAsist').textContent = p.asist;
document.getElementById('mPartidos').textContent = p.partidos;
document.getElementById('mNota').textContent = p.nota;
document.getElementById('mEdad').textContent = p.age;
document.getElementById('mNac').textContent = p.nac;
document.getElementById('mPie').textContent = p.pie;
document.getElementById('mBio').textContent = p.bio;
document.getElementById('playerModal').classList.add('active');
}

function closeModal() {
document.getElementById('playerModal').classList.remove('active');
}

function chatFromModal() {
closeModal();
if (currentModalPlayer) {
document.getElementById('chat').scrollIntoView({ behavior: 'smooth' });
setTimeout(() => selectPlayer(currentModalPlayer.id), 400);
}
}

document.getElementById('playerModal')?.addEventListener('click', (e) => {
if (e.target.id === 'playerModal') closeModal();
});
document.getElementById('teamModal')?.addEventListener('click', (e) => {
if (e.target.id === 'teamModal') closeTeamModal();
});

let currentPlayer = null;
let responseIndex = {};

function selectPlayer(id) {
const p = players.find(x => x.id === id);
if (!p) return;
try {
const n = Number(localStorage.getItem('fw_chats') || 0) + 1;
localStorage.setItem('fw_chats', String(n));
const el = document.getElementById('statChats');
if (el) el.textContent = n;
} catch (e) {}

document.querySelectorAll('.player-item').forEach(i => i.classList.remove('active'));
const item = document.querySelector(`.player-item[data-id="${id}"]`);
if (item) item.classList.add('active');

currentPlayer = id;
responseIndex[id] = 0;

const ph = document.getElementById('chatPlaceholder');
const ca = document.getElementById('chatActive');
if (ph) ph.style.display = 'none';
if (ca) ca.style.display = 'flex';
const chatAv = document.getElementById('chatAvatar');
if (chatAv) {
if (p.photo) {
chatAv.className = 'player-avatar has-img';
chatAv.innerHTML = '<img src="' + p.photo + '" alt="' + p.name + '">';
} else {
chatAv.className = 'player-avatar';
chatAv.textContent = p.initials;
}
}
const setT = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
setT('chatName', p.name);
setT('chatPos', p.pos + ' · ' + p.cat);
const messages = document.getElementById('chatMessages');
if (messages) {
messages.innerHTML = '';
if (p.responses && p.responses[0]) addBotMessage(p.responses[0]);
}
responseIndex[id] = 1;
}

function addBotMessage(text) {
const messages = document.getElementById('chatMessages');
const div = document.createElement('div');
div.className = 'message bot';
const time = new Date().toLocaleTimeString('es-ES', {hour: '2-digit', minute:'2-digit'});
const content = document.createElement('span');
content.textContent = text;
const stamp = document.createElement('span');
stamp.className = 'time';
stamp.textContent = time;
div.append(content, stamp);
messages.appendChild(div);
messages.scrollTop = messages.scrollHeight;
}

function addUserMessage(text) {
const messages = document.getElementById('chatMessages');
const div = document.createElement('div');
div.className = 'message user';
const time = new Date().toLocaleTimeString('es-ES', {hour: '2-digit', minute:'2-digit'});
const content = document.createElement('span');
content.textContent = text;
const stamp = document.createElement('span');
stamp.className = 'time';
stamp.textContent = time;
div.append(content, stamp);
messages.appendChild(div);
messages.scrollTop = messages.scrollHeight;
}

function sendMessage() {
const input = document.getElementById('chatInput');
const text = input.value.trim();
if (!text || !currentPlayer) return;

addUserMessage(text);
input.value = '';

const p = players.find(x => x.id === currentPlayer);
setTimeout(() => {
let idx = responseIndex[currentPlayer] || 0;
if (idx >= p.responses.length) idx = 1;
addBotMessage(p.responses[idx]);
responseIndex[currentPlayer] = idx + 1;
}, 700 + Math.random() * 600);
}

document.getElementById('chatInput')?.addEventListener('keypress', (e) => {
if (e.key === 'Enter') sendMessage();
});

function showTable(league) {
document.getElementById('table-primera').style.display = league === 'primera' ? 'block' : 'none';
document.getElementById('table-segunda').style.display = league === 'segunda' ? 'block' : 'none';
document.querySelectorAll('.tab-btn').forEach(btn => {
btn.classList.remove('active');
if ((league === 'primera' && btn.textContent.includes('Primera')) ||
(league === 'segunda' && btn.textContent.includes('Segunda'))) {
btn.classList.add('active');
}
});
}

const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
if (window.scrollY > 50) navbar.classList.add('scrolled');
else navbar.classList.remove('scrolled');
});

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
if (menuToggle && navLinks) menuToggle.addEventListener('click', () => {
const isOpen = navLinks.classList.toggle('active');
menuToggle.setAttribute('aria-expanded', String(isOpen));
menuToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
});
document.querySelectorAll('.nav-links a').forEach(link => {
link.addEventListener('click', () => {
if (navLinks) navLinks.classList.remove('active');
if (menuToggle) {
menuToggle.setAttribute('aria-expanded', 'false');
menuToggle.setAttribute('aria-label', 'Abrir menú');
}
});
});
document.addEventListener('keydown', (e) => {
if (e.key === 'Escape') {
if (typeof closeModal === 'function') closeModal();
if (typeof closeTeamModal === 'function') closeTeamModal();
if (navLinks) navLinks.classList.remove('active');
if (menuToggle) {
menuToggle.setAttribute('aria-expanded', 'false');
menuToggle.setAttribute('aria-label', 'Abrir menú');
}
}
});
