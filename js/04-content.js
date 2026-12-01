const LEGENDS = {
pele: {
name: 'Pelé',
subtitle: 'Brasil · Delantero · El Rey',
years: '1957–1977',
clubs: 'Santos · New York Cosmos',
goals: '1.000+',
bio: 'Edson Arantes do Nascimento, Pelé, es considerado por muchos el mejor jugador de la historia. Tres veces campeón del mundo con Brasil y símbolo global del fútbol.',
stats: [
{ k: 'Mundiales', v: '3' },
{ k: 'Goles', v: '1.000+' },
{ k: 'Época', v: '1957–77' }
],
achievements: [
'Mundial 1958, 1962 y 1970 con Brasil',
'Campeón de la Copa Libertadores con Santos',
'Múltiples Campeonatos Paulistas y torneos intercontinentales',
'Máximo goleador histórico del Santos',
'Embajador global del fútbol y legado cultural único'
]
},
maradona: {
name: 'Diego Maradona',
subtitle: 'Argentina · Mediapunta · El Diego',
years: '1976–1997',
clubs: 'Argentinos · Boca · Barcelona · Nápoles · Sevilla',
goals: '300+',
bio: 'Genio imprevisible y líder carismático. Llevó a Argentina al Mundial 1986 y convirtió al Nápoles en campeón de Italia por primera vez.',
stats: [
{ k: 'Mundial', v: '1986' },
{ k: 'Scudetti', v: '2' },
{ k: 'Época', v: '1976–97' }
],
achievements: [
'Campeón del Mundo 1986 (capitán y figura)',
'Subcampeón del Mundo 1990',
'2 Ligas italianas con el Nápoles',
'Copa UEFA con el Nápoles',
'Copa del Rey y títulos con Barcelona y Boca',
'Gol del Siglo y “Mano de Dios” vs Inglaterra (1986)'
]
},
zidane: {
name: 'Zinedine Zidane',
subtitle: 'Francia · Mediocentro · Zizou',
years: '1989–2006',
clubs: 'Cannes · Burdeos · Juventus · Real Madrid',
goals: '150+',
bio: 'Elegancia, visión y liderazgo. Campeón del mundo y de Europa como jugador, y leyenda también en el banquillo del Real Madrid.',
stats: [
{ k: 'Mundial', v: '1998' },
{ k: 'Champions', v: '1+3*' },
{ k: 'Balón Oro', v: '1998' }
],
achievements: [
'Mundial 1998 y Eurocopa 2000 con Francia',
'Champions League 2002 con el Real Madrid (gol de volea en la final)',
'Ligas con Juventus y Real Madrid',
'Balón de Oro 1998',
'Como entrenador: 3 Champions seguidas con el Madrid (2016–18)'
]
},
ronaldo: {
name: 'Ronaldo Nazário',
subtitle: 'Brasil · Delantero · El Fenómeno',
years: '1993–2011',
clubs: 'Cruzeiro · PSV · Barcelona · Inter · Real Madrid · Milan · Corinthians',
goals: '400+',
bio: 'Delantero total: potencia, regate y definición. Superó graves lesiones de rodilla y volvió a ser campeón del mundo en 2002.',
stats: [
{ k: 'Mundiales', v: '2' },
{ k: 'Balón Oro', v: '2' },
{ k: 'Época', v: '1993–11' }
],
achievements: [
'Mundial 1994 (plantilla) y 2002 (máximo goleador y figura)',
'2 Balones de Oro (1997 y 2002)',
'Copa del Rey y títulos con Barcelona y Real Madrid',
'Máximo goleador de mundiales en su momento (15 goles)',
'Referente de una generación de delanteros'
]
},
cruyff: {
name: 'Johan Cruyff',
subtitle: 'Países Bajos · Medapunta · Fútbol total',
years: '1964–1984',
clubs: 'Ajax · Barcelona · Feyenoord',
goals: '400+',
bio: 'Cerebro del “fútbol total”. Como jugador y entrenador cambió la forma de entender el juego, especialmente en Ajax y Barcelona.',
stats: [
{ k: 'Balón Oro', v: '3' },
{ k: 'Copas Europa', v: '3' },
{ k: 'Época', v: '1964–84' }
],
achievements: [
'3 Copas de Europa consecutivas con el Ajax (1971–73)',
'3 Balones de Oro (1971, 1973, 1974)',
'Subcampeón del Mundo 1974 con Países Bajos',
'Liga y revolución de estilo en el Barcelona como jugador',
'Como técnico: Dream Team del Barça y legado de La Masia'
]
},
distefano: {
name: 'Alfredo Di Stéfano',
subtitle: 'Argentina / España · Delantero · La Saeta Rubia',
years: '1945–1966',
clubs: 'River · Millonarios · Real Madrid · Espanyol',
goals: '500+',
bio: 'Motor del Real Madrid de las cinco Copas de Europa seguidas. Completo, incansable y decisivo en todas las zonas del campo.',
stats: [
{ k: 'Copas Europa', v: '5' },
{ k: 'Ligas ESP', v: '8' },
{ k: 'Época', v: '1945–66' }
],
achievements: [
'5 Copas de Europa consecutivas con el Real Madrid (1956–60)',
'8 Ligas españolas',
'Balón de Oro (1957 y 1959)',
'Máximo goleador en varias temporadas europeas',
'Leyenda fundacional del Madrid moderno'
]
}
};

function openLegendModal(id) {
const L = LEGENDS[id];
if (!L) return;
document.getElementById('lName').textContent = L.name;
document.getElementById('lSubtitle').textContent = L.subtitle;
document.getElementById('lBio').textContent = L.bio;
document.getElementById('lStats').innerHTML = L.stats.map(s =>
'<div class="modal-stat"><strong>' + s.v + '</strong><span>' + s.k + '</span></div>'
).join('');
document.getElementById('lAchievements').innerHTML = L.achievements.map(a =>
'<li style="color:var(--text-muted);padding:0.4rem 0;border-bottom:1px solid rgba(255,255,255,0.06);">🏆 ' + a + '</li>'
).join('');

const card = document.querySelector('.legend-card[onclick*="' + id + '"] img');
const img = document.getElementById('lImg');
if (img && card) { img.src = card.src; img.alt = L.name; }
document.getElementById('legendModal').classList.add('active');
}
function closeLegendModal() {
document.getElementById('legendModal')?.classList.remove('active');
}
document.getElementById('legendModal')?.addEventListener('click', (e) => {
if (e.target.id === 'legendModal') closeLegendModal();
});
document.addEventListener('keydown', (e) => {
if (e.key === 'Escape') closeLegendModal();
});

const stadiums = [
{
id: 'bernabeu',
name: 'Santiago Bernabéu',
club: 'Real Madrid',
city: 'Madrid',
capacity: '78.297',
opened: '1947 (remodelado 2024)',
surface: 'Césped natural',
dimensions: '105 × 68 m',
cost: 'Remodelación ~1.000 M€',
image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=900&q=80',
bio: 'Templo del Real Madrid y sede de finales europeas. La última remodelación lo convirtió en un estadio techado con césped retráctil y un anillo 360° de pantallas.',
highlights: [
'15 títulos de Champions / Copa de Europa del club local',
'Cubierta retráctil y césped deslizable',
'Uno de los estadios más visitados de Europa',
'Finales de Champions y partidos de la selección'
]
},
{
id: 'campnou',
name: 'Spotify Camp Nou',
club: 'FC Barcelona',
city: 'Barcelona',
capacity: '99.354 (proyecto Espai Barça)',
opened: '1957 (en reforma)',
surface: 'Césped natural',
dimensions: '105 × 68 m',
cost: 'Espai Barça en curso',
image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=900&q=80',
bio: 'El estadio con más aforo de España y uno de los más grandes de Europa. El proyecto Espai Barça moderniza gradas, accesos y el entorno del barrio de Les Corts.',
highlights: [
'Récord histórico de aforo en LaLiga',
'Casa de La Masia y del Barça femenino en grandes noches',
'Múltiples finales europeas y clásicos',
'Museo y tour entre los más visitados del fútbol'
]
},
{
id: 'metropolitano',
name: 'Cívitas Metropolitano',
club: 'Atlético de Madrid',
city: 'Madrid',
capacity: '70.460',
opened: '2017',
surface: 'Césped natural',
dimensions: '105 × 68 m',
cost: '~300 M€ (construcción)',
image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=900&q=80',
bio: 'Estadio moderno del Atlético en el este de Madrid. Excelente visibilidad, acústica potente y sede de la final de la Champions 2019.',
highlights: [
'Final de la Champions League 2019',
'Diseño contemporáneo y accesos amplios',
'Gran ambiente rojiblanco',
'Certificaciones de sostenibilidad y confort'
]
},
{
id: 'sanmames',
name: 'San Mamés',
club: 'Athletic Club',
city: 'Bilbao',
capacity: '53.289',
opened: '2013',
surface: 'Césped natural',
dimensions: '105 × 68 m',
cost: '~170 M€',
image: 'https://images.unsplash.com/photo-1459865264687-595d652de67e?auto=format&fit=crop&w=900&q=80',
bio: 'La Catedral del fútbol vasco. Sustituyó al histórico San Mamés manteniendo la identidad y la presión sobre el rival.',
highlights: [
'Apodo: La Catedral',
'Sede de finales de Copa y partidos internacionales',
'Arquitectura premiada',
'Afición muy cercana al terreno de juego'
]
},
{
id: 'mestalla',
name: 'Mestalla',
club: 'Valencia CF',
city: 'Valencia',
capacity: '49.430',
opened: '1923',
surface: 'Césped natural',
dimensions: '105 × 68 m',
cost: 'Histórico (ampliaciones sucesivas)',
image: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=900&q=80',
bio: 'Uno de los estadios más veteranos y evocadores de España. Gradas muy verticales y un ambiente eléctrico en las grandes noches che.',
highlights: [
'Inaugurado en 1923',
'Finales de Copa del Rey y partidos de selección',
'Gradas con gran pendiente y cercanía',
'Símbolo de la historia del Valencia CF'
]
},
{
id: 'villamarin',
name: 'Benito Villamarín',
club: 'Real Betis',
city: 'Sevilla',
capacity: '60.721',
opened: '1929 (remodelado)',
surface: 'Césped natural',
dimensions: '105 × 68 m',
cost: 'Remodelaciones por fases',
image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=900&q=80',
bio: 'Caldera verdiblanca. Tras las últimas ampliaciones se consolidó entre los estadios con más aforo de LaLiga y un ruido característico.',
highlights: [
'Ambiente de los más intensos de España',
'Ampliación reciente del fondo Gol Norte',
'Noches europeas memorables',
'Identidad muy ligada al barrio de Heliópolis'
]
},
{
id: 'pizjuan',
name: 'Ramón Sánchez-Pizjuán',
club: 'Sevilla FC',
city: 'Sevilla',
capacity: '42.714',
opened: '1958',
surface: 'Césped natural',
dimensions: '105 × 68 m',
cost: 'Histórico + reformas',
image: 'https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?auto=format&fit=crop&w=900&q=80',
bio: 'La casa de las noches europeas del Sevilla. Escenario de gesta en UEFA/Europa League y de un calor de afición muy particular.',
highlights: [
'Múltiples títulos europeos del Sevilla FC',
'Final de la Eurocopa 1982 (semis/ambiente histórico en la ciudad)',
'Mosaicos y murales icónicos en los accesos',
'Presión alta sobre el rival en competición continental'
]
},
{
id: 'reale',
name: 'Reale Arena',
club: 'Real Sociedad',
city: 'San Sebastián',
capacity: '39.500',
opened: '1993 (remodelado 2019)',
surface: 'Césped natural',
dimensions: '105 × 68 m',
cost: 'Remodelación integral reciente',
image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=900&q=80',
bio: 'También conocido como Anoeta. Tras la reforma eliminó la pista de atletismo y acercó al público al campo, mejorando la experiencia de partido.',
highlights: [
'Reforma que acercó las gradas al césped',
'Gran ambiente txuri-urdin',
'Partidos europeos y de selección',
'Ubicación privilegiada en Donostia'
]
}
];

function buildStadiums() {
const grid = document.getElementById('stadiumsGrid');
if (!grid) return;
grid.innerHTML = stadiums.map(s => (
'<div class="stadium-card" onclick="openStadiumModal(\'' + s.id + '\')">' +
'<img class="stad-img" src="' + s.image + '" alt="' + s.name + '" loading="lazy">' +
'<div class="stad-body">' +
'<h3>' + s.name + '</h3>' +
'<div class="stad-club">' + s.club + ' · ' + s.city + '</div>' +
'<div class="stad-meta">' +
'<span>👥 ' + s.capacity + '</span>' +
'<span>📅 ' + s.opened.split(' ')[0] + '</span>' +
'</div></div></div>'
)).join('');
}

function openStadiumModal(id) {
const s = stadiums.find(x => x.id === id);
if (!s) return;
const hero = document.getElementById('sHero');
if (hero) hero.style.backgroundImage = 'url(\'' + s.image + '\')';
document.getElementById('sName').textContent = s.name;
document.getElementById('sClub').textContent = s.club + ' · ' + s.city;
document.getElementById('sBio').textContent = s.bio;
document.getElementById('sFacts').innerHTML =
'<div class="fact"><strong>Aforo</strong><span>' + s.capacity + '</span></div>' +
'<div class="fact"><strong>Inauguración</strong><span>' + s.opened + '</span></div>' +
'<div class="fact"><strong>Superficie</strong><span>' + s.surface + '</span></div>' +
'<div class="fact"><strong>Dimensiones</strong><span>' + s.dimensions + '</span></div>' +
'<div class="fact"><strong>Ciudad</strong><span>' + s.city + '</span></div>' +
'<div class="fact"><strong>Inversión</strong><span>' + s.cost + '</span></div>';
document.getElementById('sHighlights').innerHTML = s.highlights.map(h => '<li style="color:var(--text-muted);padding:0.35rem 0;border-bottom:1px solid rgba(255,255,255,0.05);">🏟️ ' + h + '</li>').join('');
document.getElementById('stadiumModal').classList.add('active');
}

function closeStadiumModal() {
document.getElementById('stadiumModal').classList.remove('active');
}

document.getElementById('stadiumModal')?.addEventListener('click', (e) => {
if (e.target.id === 'stadiumModal') closeStadiumModal();
});

const quizData = [
{ q: '¿Qué club tiene más Champions League?', opts: ['FC Barcelona', 'Real Madrid', 'Bayern Múnich', 'Liverpool'], a: 1 },
{ q: '¿Quién ganó el Balón de Oro 2023?', opts: ['Messi', 'Haaland', 'Mbappé', 'De Bruyne'], a: 0 },
{ q: '¿En qué estadio juega el Athletic Club?', opts: ['Mestalla', 'San Mamés', 'Benito Villamarín', 'Balaídos'], a: 1 },
{ q: '¿Cuántos jugadores hay en el campo por equipo?', opts: ['9', '10', '11', '12'], a: 2 },
{ q: '¿Qué selección ganó el Mundial 2022?', opts: ['Francia', 'Brasil', 'Argentina', 'Croacia'], a: 2 }
];
let quizIndex = 0, quizPoints = 0, quizAnswered = false;

function startQuiz() {
quizIndex = 0; quizPoints = 0; quizAnswered = false;
const hide = id => { const el = document.getElementById(id); if (el) el.style.display = 'none'; };
hide('quizScore'); hide('quizRestart'); hide('quizNext');
showQuizQuestion();
}

function showQuizQuestion() {
quizAnswered = false;
const item = quizData[quizIndex];
if (!item) return;
const prog = document.getElementById('quizProgress');
const qel = document.getElementById('quizQuestion');
const box = document.getElementById('quizOptions');
if (prog) prog.textContent = 'Pregunta ' + (quizIndex + 1) + ' / ' + quizData.length;
if (qel) qel.textContent = item.q;
if (!box) return;
box.innerHTML = '';
item.opts.forEach((opt, i) => {
const btn = document.createElement('button');
btn.textContent = opt;
btn.onclick = () => answerQuiz(i, btn);
box.appendChild(btn);
});
const next = document.getElementById('quizNext');
if (next) next.style.display = 'none';
}

function answerQuiz(i, btn) {
if (quizAnswered) return;
quizAnswered = true;
const correct = quizData[quizIndex].a;
const buttons = document.querySelectorAll('#quizOptions button');
buttons.forEach((b, idx) => {
if (idx === correct) b.classList.add('correct');
if (idx === i && i !== correct) b.classList.add('wrong');
});
if (i === correct) {
quizPoints++;
try { localStorage.setItem('fw_quiz', String(quizPoints)); } catch(e) {}
const el = document.getElementById('statQuiz');
if (el) el.textContent = quizPoints;
}
document.getElementById('quizNext').style.display = 'inline-flex';
if (quizIndex >= quizData.length - 1) {
document.getElementById('quizNext').style.display = 'none';
document.getElementById('quizScore').style.display = 'block';
document.getElementById('quizScore').textContent = 'Resultado: ' + quizPoints + ' / ' + quizData.length;
document.getElementById('quizRestart').style.display = 'inline-flex';
}
}

function nextQuiz() {
if (quizIndex < quizData.length - 1) {
quizIndex++;
showQuizQuestion();
}
}

const PLAYOFF_SEED = {
q1: ['Levante', 'Tenerife'],
q2: ['Real Oviedo', 'Sporting'],
q3: ['Espanyol', 'Zaragoza'],
q4: ['Racing', 'Elche']
};
const PLAYOFF_NEXT = {
q1: { to: 's1', side: 'a' },
q2: { to: 's1', side: 'b' },
q3: { to: 's2', side: 'a' },
q4: { to: 's2', side: 'b' },
s1: { to: 'f1', side: 'a' },
s2: { to: 'f1', side: 'b' }
};
let playoffState = {};

function rollScore() {

const weights = [0,0,0,1,1,1,1,2,2,2,3,3,4];
return weights[Math.floor(Math.random() * weights.length)];
}

function simulateFixture(a, b) {
let sa = rollScore(), sb = rollScore();
let extra = false;
if (sa === sb) {
extra = true;

if (Math.random() < 0.5) sa++; else sb++;
}
return { sa, sb, winner: sa > sb ? a : b, loser: sa > sb ? b : a, extra };
}

function setTeamName(matchId, side, name) {
const el = document.querySelector('.playoff-match[data-id="' + matchId + '"] .pm-team[data-side="' + side + '"] .pm-name');
if (el) el.textContent = name || 'Por decidir';
}

function unlockMatch(matchId) {
const el = document.querySelector('.playoff-match[data-id="' + matchId + '"]');
if (!el) return;
el.classList.remove('locked');
const a = el.querySelector('.pm-team[data-side="a"] .pm-name')?.textContent;
const b = el.querySelector('.pm-team[data-side="b"] .pm-name')?.textContent;
if (a && b && a !== 'Por decidir' && b !== 'Por decidir') {

}
}

function playMatch(id) {
const el = document.querySelector('.playoff-match[data-id="' + id + '"]');
if (!el || el.classList.contains('locked') || el.classList.contains('played')) return;
const nameA = el.querySelector('.pm-team[data-side="a"] .pm-name')?.textContent;
const nameB = el.querySelector('.pm-team[data-side="b"] .pm-name')?.textContent;
if (!nameA || !nameB || nameA === 'Por decidir' || nameB === 'Por decidir') return;

const res = simulateFixture(nameA, nameB);
playoffState[id] = res;

const teamA = el.querySelector('.pm-team[data-side="a"]');
const teamB = el.querySelector('.pm-team[data-side="b"]');
teamA.querySelector('.pm-score').textContent = res.sa;
teamB.querySelector('.pm-score').textContent = res.sb;
teamA.classList.toggle('winner', res.winner === nameA);
teamB.classList.toggle('winner', res.winner === nameB);
teamA.classList.toggle('loser', res.loser === nameA);
teamB.classList.toggle('loser', res.loser === nameB);
el.classList.add('played');
const meta = el.querySelector('.pm-meta');
if (meta) meta.textContent = (meta.textContent.split('·')[0].trim()) + (res.extra ? ' · Prórroga' : ' · 90\'') + ' · Finalizado';

const next = PLAYOFF_NEXT[id];
if (next) {
setTeamName(next.to, next.side, res.winner);

const nextEl = document.querySelector('.playoff-match[data-id="' + next.to + '"]');
if (nextEl) {
const na = nextEl.querySelector('.pm-team[data-side="a"] .pm-name')?.textContent;
const nb = nextEl.querySelector('.pm-team[data-side="b"] .pm-name')?.textContent;
if (na && nb && na !== 'Por decidir' && nb !== 'Por decidir') {
nextEl.classList.remove('locked');
}
}
} else if (id === 'f1') {
const champ = document.getElementById('playoffChamp');
if (champ) champ.textContent = res.winner;
}

try {
const n = Number(localStorage.getItem('fw_playoff') || 0) + 1;
localStorage.setItem('fw_playoff', String(n));
const elp = document.getElementById('statPlayoff');
if (elp) elp.textContent = n;
} catch (e) {}
}

function simAllPlayoffs() {
['q1','q2','q3','q4','s1','s2','f1'].forEach(id => {
const el = document.querySelector('.playoff-match[data-id="' + id + '"]');
if (el && !el.classList.contains('played')) playMatch(id);
});
}

function resetPlayoffs() {
playoffState = {};

Object.keys(PLAYOFF_SEED).forEach(id => {
const [a, b] = PLAYOFF_SEED[id];
const el = document.querySelector('.playoff-match[data-id="' + id + '"]');
if (!el) return;
el.classList.remove('played', 'locked');
el.querySelectorAll('.pm-team').forEach(t => t.classList.remove('winner', 'loser'));
setTeamName(id, 'a', a);
setTeamName(id, 'b', b);
el.querySelectorAll('.pm-score').forEach(s => s.textContent = '–');
const meta = el.querySelector('.pm-meta');
if (meta) {
const labels = { q1: '3º vs 10º · Cuartos', q2: '4º vs 9º · Cuartos', q3: '5º vs 8º · Cuartos', q4: '6º vs 7º · Cuartos' };
meta.textContent = labels[id] || 'Cuartos';
}
});

['s1','s2','f1'].forEach(id => {
const el = document.querySelector('.playoff-match[data-id="' + id + '"]');
if (!el) return;
el.classList.add('locked');
el.classList.remove('played');
el.querySelectorAll('.pm-team').forEach(t => t.classList.remove('winner', 'loser'));
setTeamName(id, 'a', 'Por decidir');
setTeamName(id, 'b', 'Por decidir');
el.querySelectorAll('.pm-score').forEach(s => s.textContent = '–');
const meta = el.querySelector('.pm-meta');
if (meta) {
if (id === 's1') meta.textContent = 'Ganador Q1 vs Ganador Q2';
if (id === 's2') meta.textContent = 'Ganador Q3 vs Ganador Q4';
if (id === 'f1') meta.textContent = 'Final · Ascenso a Primera';
}
});
const champ = document.getElementById('playoffChamp');
if (champ) champ.textContent = '—';
}

function simPlayoff() { /* deprecated */ }

function saveProfile() {
const name = document.getElementById('profileInput').value.trim() || 'Fan FutbolX';
document.getElementById('profileName').textContent = name;
document.getElementById('profileAvatar').textContent = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
try { localStorage.setItem('fw_name', name); } catch(e) {}
}
function loadProfile() {
try {
const name = localStorage.getItem('fw_name');
const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
const setVal = (id, val) => { const el = document.getElementById(id); if (el) el.value = val; };
if (name) {
set('profileName', name);
setVal('profileInput', name);
set('profileAvatar', name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase());
}
set('statQuiz', localStorage.getItem('fw_quiz') || '0');
set('statPlayoff', localStorage.getItem('fw_playoff') || '0');
set('statChats', localStorage.getItem('fw_chats') || '0');
const fav = localStorage.getItem('fw_fav');
if (fav) set('favTeam', fav);
} catch(e) {}
}

const _origSelect = typeof selectPlayer === 'function' ? selectPlayer : null;

const _origTeam = openTeamModal;
openTeamModal = function(id) {
_origTeam(id);
try {
if (teams[id]) {
localStorage.setItem('fw_fav', teams[id].name);
const el = document.getElementById('favTeam');
if (el) el.textContent = teams[id].name;
}
} catch(e) {}
};

function fillTeamAchievements() {
const grid = document.getElementById('teamAchievementsGrid');
if (!grid || typeof teams === 'undefined') return;
const list = Object.values(teams).sort((a, b) => {
if (a.league !== b.league) return a.league === 'primera' ? -1 : 1;
return (b.titles || 0) - (a.titles || 0);
});
grid.innerHTML = list.map(t => {
const league = t.league === 'primera' ? 'LaLiga EA Sports' : 'LaLiga Hypermotion';
const ach = (t.achievements || []).slice(0, 5).map(a => '<li>' + a + '</li>').join('');
return '<div class="team-ach-card" onclick="openTeamModal(\'' + t.id + '\')">' +
'<div class="team-head">' +
'<div class="badge-init">' + t.initials + '</div>' +
'<div><h3>' + t.name + '</h3><div class="league-tag">' + league + '</div></div>' +
'</div>' +
'<ul>' + ach + '</ul>' +
'<div class="team-ach-stats">' +
'<span>' + (t.titles || 0) + ' Ligas</span>' +
'<span>' + (t.ucl || 0) + ' Champions</span>' +
'<span>' + (t.cups || 0) + ' Copas</span>' +
'</div></div>';
}).join('');
}

try { if (typeof startQuiz === 'function') startQuiz(); } catch (err) { console.warn('Quiz init:', err); }
try { if (typeof loadProfile === 'function') loadProfile(); } catch (err) { console.warn('Profile init:', err); }
try { if (typeof buildStandings === 'function') buildStandings(); } catch (err) { console.warn('Standings init:', err); }
try { fillTeamAchievements(); } catch (err) { console.warn('Achievements init:', err); }
try { buildStadiums(); } catch (err) { console.warn('Stadiums init:', err); }

function handleSubmit(e) {
e.preventDefault();
const form = e.target;
let status = form.querySelector('.form-status');
if (!status) {
status = document.createElement('p');
status.className = 'form-status';
status.setAttribute('role', 'status');
status.setAttribute('aria-live', 'polite');
form.appendChild(status);
}
status.textContent = 'La web está en modo demostración: tu mensaje no se ha enviado. Conecta este formulario a un servicio de correo o backend para recibir consultas.';
}

(function() {
const links = document.querySelectorAll('.side-link[data-section], .side-logo');
if (!links.length) return;

function goToSection(id, e) {
if (e) e.preventDefault();
const el = document.getElementById(id);
if (!el) {
console.warn('Sección no encontrada:', id);
return;
}
const top = el.getBoundingClientRect().top + window.pageYOffset - 80;
window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });

document.querySelectorAll('.side-link[data-section]').forEach(link => {
link.classList.toggle('active', link.getAttribute('data-section') === id);
});

try {
if (window.history && typeof history.replaceState === 'function') {
history.replaceState(null, '', '#' + id);
}
} catch (err) { /* origen null: ignorar */ }
}

document.querySelectorAll('.side-link[data-section]').forEach(link => {
link.addEventListener('click', function(e) {
const id = this.getAttribute('data-section');
goToSection(id, e);
});
});
const logo = document.querySelector('.side-logo');
if (logo) logo.addEventListener('click', function(e) { goToSection('inicio', e); });

function setActive() {
const scrollY = window.scrollY + 140;
let current = 'inicio';
document.querySelectorAll('.side-link[data-section]').forEach(link => {
const id = link.getAttribute('data-section');
const el = document.getElementById(id);
if (el && el.offsetTop <= scrollY) current = id;
});
document.querySelectorAll('.side-link[data-section]').forEach(link => {
link.classList.toggle('active', link.getAttribute('data-section') === current);
});
}
window.addEventListener('scroll', setActive, { passive: true });
setActive();

if (location.hash) {
const id = location.hash.slice(1);
setTimeout(function() { goToSection(id); }, 100);
}
})();
