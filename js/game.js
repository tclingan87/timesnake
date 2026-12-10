{
// ───────────────────────── constants ─────────────────────────
const COLS = 7, ROWS = 9, MAX_LEN = 20, START_LEN = 4, S = 48;
const maxLen = () => !G ? MAX_LEN : G.players.length <= 2 ? 20 : G.players.length <= 4 ? 24 : 28;
const SAVE_KEY = 'timesnake-save-v1';
const END = { end: true };
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

const ERAS = [
  { id: 'stone', name: 'Stone Age', short: 'Stone', when: 'Before 3000 BC', color: '#a4552a',
    intro: 'Mammoths, firelight and painted caves. The Timesnake wakes here, at the very start of the story.' },
  { id: 'ancient', name: 'The Ancient World', short: 'Ancient', when: '3000 BC to AD 500', color: '#b07d14',
    intro: 'Pyramids, temples and empires from Egypt to China. Every name it swallows here vanishes from the record.' },
  { id: 'medieval', name: 'Middle Ages', short: 'Medieval', when: 'AD 500 to 1400', color: '#35507a',
    intro: 'Castles, knights and kingdoms. Careful: in this era a Disease card becomes the Plague, and it spreads to anyone next to you.' },
  { id: 'renaissance', name: 'Renaissance', short: 'Renaissance', when: '1400 to 1650', color: '#8c2b45',
    intro: 'Painters, printers and explorers on wooden ships. Art, science and maps are all on the menu.' },
  { id: 'modern', name: 'Modern Times', short: 'Modern', when: '1750 to today', color: '#16707f',
    intro: 'Engines, rockets and screens. There is no portal yet: answer 3 questions correctly as a team to open the Present Gate.' }
];

const ERA_ICON = {
  stone: '<path d="M24 3 L34 20 L27.5 31 H20.5 L14 20 Z"/><rect x="22" y="30" width="4" height="15" rx="2"/>',
  ancient: '<path d="M5 16 L24 5 L43 16 Z"/><rect x="7" y="17.5" width="34" height="3.5"/><rect x="9.5" y="22.5" width="4.5" height="15"/><rect x="17.5" y="22.5" width="4.5" height="15"/><rect x="26" y="22.5" width="4.5" height="15"/><rect x="34" y="22.5" width="4.5" height="15"/><rect x="5" y="39" width="38" height="4.5"/>',
  medieval: '<path d="M9 44V13h5.5v5h5v-5h9v5h5v-5H39v31H28.5v-9a4.5 4.5 0 0 0-9 0v9Z"/>',
  renaissance: '<path d="M5 31h38l-6.5 11h-25Z"/><rect x="22.6" y="5" width="2.8" height="26"/><path d="M27 7.5 L39 28 H27Z"/><path d="M21 11 L11 28 H21Z"/>',
  modern: '<rect x="5" y="22" width="9" height="22"/><rect x="16" y="6" width="10" height="38"/><rect x="28" y="15" width="8" height="29"/><rect x="38" y="26" width="6" height="18"/>'
};

const CHARS = [
  { id: 'scientist', name: 'Scientist', skill: 'Recalculate', text: 'Reroll the snake’s die before it moves.', color: '#2f6fb0', when: 'move',
    glyph: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3M7.5 15h9"/>' },
  { id: 'archaeologist', name: 'Archaeologist', skill: 'Expert Eye', text: 'Remove two wrong answers from a question.', color: '#9a5b2e', when: 'question',
    glyph: '<path d="M3 15h18M6 15c0-5 2.5-8 6-8s6 3 6 8M9 7.5 10 4h4l1 3.5"/>' },
  { id: 'benefactor', name: 'Rich Benefactor', skill: 'Funding', text: 'Place a wall for free.', color: '#a37f12', when: 'move',
    glyph: '<circle cx="12" cy="12" r="8.5"/><path d="M14.6 9.2c-.6-.8-1.5-1.2-2.6-1.2-1.4 0-2.5.8-2.5 2s1.1 1.6 2.5 2 2.5.8 2.5 2-1.1 2-2.5 2c-1 0-2-.4-2.6-1.2M12 6.3v11.4"/>' },
  { id: 'nepo', name: 'Nepo Kid', skill: 'Dad Knows a Guy', text: 'Skip a question. It counts as correct.', color: '#b8407e', when: 'question',
    glyph: '<path d="M2 9h20M4 9l.8 4.2a2.6 2.6 0 0 0 5.2-.2V9M14 9v4a2.6 2.6 0 0 0 5.2.2L20 9"/>' },
  { id: 'activist', name: 'Activist', skill: 'Blockade', text: 'The snake can’t move this turn.', color: '#c84b23', when: 'move',
    glyph: '<path d="M3 10v4h3l9 5V5L6 10zM18.5 9.5a3.5 3.5 0 0 1 0 5M7.5 14.5 9 19.5"/>' },
  { id: 'dog', name: 'Dog', skill: 'Squeeze Through', text: 'Move through snake segments this turn.', color: '#5c5348', when: 'move',
    glyph: '<circle cx="12" cy="15.5" r="3.6"/><circle cx="6" cy="10.5" r="1.9"/><circle cx="9.8" cy="6.3" r="1.9"/><circle cx="14.2" cy="6.3" r="1.9"/><circle cx="18" cy="10.5" r="1.9"/>' }
];
const CH = Object.fromEntries(CHARS.map(c => [c.id, c]));

const TIME_CARDS = [
  { id: 'wall', name: 'Place a Wall', text: 'Put a wall anywhere on the board. Walls block the snake.', w: 3 },
  { id: 'food', name: 'Food', text: 'A good meal. Move up to 3 more spaces.', w: 3 },
  { id: 'attack', name: 'Attack!', text: 'Keep this card. When you’re next to the snake’s body, use it to chop off a segment.', w: 2 },
  { id: 'assist', name: 'Assistance', text: 'Move any traveler up to 2 spaces.', w: 2 },
  { id: 'confusion', name: 'Confusion', text: 'Next roll, do not roll for the snake. It stays put.', w: 2 },
  { id: 'discovery', name: 'Discovery!', text: 'Add a portal anywhere along the far edge.', w: 1 },
  { id: 'breakthrough', name: 'Breakthrough!', text: 'Advance to the portal. Any teammate ahead of you is pushed through with you.', w: 1 }
];
const HAZARD_CARDS = [
  { id: 'poison', name: 'Poison', text: 'You lose your next turn.', w: 2 },
  { id: 'disease', name: 'Disease', text: 'Move only half your roll for your next 2 turns.', w: 2 },
  { id: 'lost', name: 'Lost', text: 'You must move 2 spaces left or right.', w: 2 }
];
const EYES_CARDS = [
  { id: 'fortify', name: 'Fortify', text: 'Two walls go up around you, one of them on the side toward the portal.' },
  { id: 'hiss', name: 'Hiss', text: 'On your next turn, only roll for the snake. You don’t move.' },
  { id: 'shed', name: 'Shed Skin', text: 'Until your next turn the snake can’t catch you and no card can hurt you. But you can’t move on that turn.' }
];

const PIPS = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
const DIR4 = [[-1, 0], [0, -1], [0, 1], [1, 0]];
const DIR8 = [[-1, 0], [-1, -1], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 1], [1, 0]];

// ───────────────────────── helpers ─────────────────────────
const $ = id => document.getElementById(id);
const rnd = n => Math.floor(Math.random() * n);
const d6 = () => 1 + rnd(6);
const sleep = ms => new Promise(r => setTimeout(r, reduced ? ms * 0.35 : ms));
const K = (r, c) => r * COLS + c;
const inB = (r, c) => r >= 0 && r < ROWS && c >= 0 && c < COLS;
const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const weighted = list => { let t = list.reduce((s, x) => s + (x.w || 1), 0), r = Math.random() * t; for (const x of list) { r -= (x.w || 1); if (r < 0) return x; } return list[0]; };
const eraOf = () => ERAS[G.era];
const tokSVG = (ch, sm) => `<span class="tok${sm ? ' sm' : ''}" style="background:${CH[ch].color}"><svg viewBox="0 0 24 24">${CH[ch].glyph}</svg></span>`;
const eraSVG = (id, cls = '') => `<svg class="${cls}" viewBox="0 0 48 48" aria-hidden="true">${ERA_ICON[id]}</svg>`;
const dieHTML = (v, cls = '') => `<div class="die ${cls}${v ? '' : ' blank'}">${Array.from({ length: 9 }, (_, i) => `<i class="${v && PIPS[v].includes(i) ? 'on' : ''}"></i>`).join('')}</div>`;

let G = null;        // game state (plain JSON)
let ui = {};         // current prompt: { prompt, buttons, cells, cellStyle, resolve }
let diceView = null; // { you, sn, spin }
let afterFn = null;  // follow-up action queued by a skill

// ───────────────────────── board queries ─────────────────────────
const wallAt = (r, c) => G.walls.some(w => w[0] === r && w[1] === c);
const snakeAt = (r, c) => G.body.findIndex(b => b[0] === r && b[1] === c);
const portalAt = (r, c) => r === 0 && G.portals.includes(c);
const active = () => G.players.filter(p => !p.safe);
const allSafe = () => G.players.every(p => p.safe);
const cur = () => G.players[G.cur];

function say(t) { G.msg = t; render(); }

function choose(opts) {
  return new Promise(res => {
    ui = { ...opts, resolve: v => { ui = {}; res(v); } };
    render();
  });
}

// ───────────────────────── setup / eras ─────────────────────────
function newGame(team, solo) {
  G = {
    solo, era: 0, len: START_LEN, body: [], walls: [], portals: [], rift: 0,
    turn: 0, cur: 0, used: {}, modernRight: 0, confuse: false, msg: '', over: null,
    players: team.map(t => ({ name: t.name, ch: t.ch, r: 0, c: 0, sc: 0, safe: false, used: false,
      attack: 0, poison: false, disease: 0, hiss: false, shed: 0 }))
  };
  setupEra();
}

function setupEra() {
  G.walls = [];
  G.rift = rnd(2) ? 0 : COLS - 1;
  G.body = [[ROWS - 1, G.rift]];
  G.modernRight = 0;
  G.confuse = false;
  G.digest = false;
  const cols = [3, 2, 4, 1, 5, 0, 6].filter(c => c !== G.rift);
  G.players.forEach((p, i) => {
    p.sc = cols[i % cols.length];
    p.r = ROWS - 1; p.c = p.sc; p.safe = false; p.used = false;
    p.poison = false; p.disease = 0; p.hiss = false; p.shed = 0;
  });
  if (eraOf().id === 'modern') G.portals = [];
  else {
    const far = G.rift === 0 ? [3, 4, 5, 6] : [0, 1, 2, 3];
    G.portals = [far[rnd(far.length)]];
  }
  G.cur = 0;
}

function sendToStart(p) { p.r = ROWS - 1; p.c = p.sc; }

// ───────────────────────── movement ─────────────────────────
function reach(p, steps, squeeze) {
  const dist = new Map(), prev = new Map();
  dist.set(K(p.r, p.c), 0);
  const q = [[p.r, p.c]];
  while (q.length) {
    const [r, c] = q.shift();
    const d = dist.get(K(r, c));
    if (d >= steps) continue;
    if (portalAt(r, c) && !(r === p.r && c === p.c)) continue;
    for (const [dr, dc] of DIR4) {
      const nr = r + dr, nc = c + dc, k = K(nr, nc);
      if (!inB(nr, nc) || dist.has(k) || wallAt(nr, nc)) continue;
      const si = snakeAt(nr, nc);
      if (si === 0 || (si > 0 && !squeeze)) continue;
      dist.set(k, d + 1); prev.set(k, K(r, c)); q.push([nr, nc]);
    }
  }
  const ends = new Map();
  for (const k of dist.keys()) {
    const r = Math.floor(k / COLS), c = k % COLS;
    if (k !== K(p.r, p.c) && snakeAt(r, c) < 0) ends.set(k, { cell: [r, c] });
  }
  return { ends, prev };
}

async function walk(p, prev, target) {
  const path = [];
  let k = K(target[0], target[1]);
  const start = K(p.r, p.c);
  while (k !== start && k !== undefined) { path.unshift(k); k = prev.get(k); }
  for (const s of path) {
    p.r = Math.floor(s / COLS); p.c = s % COLS;
    render();
    await sleep(110);
  }
  arrive(p);
}

function arrive(p) {
  if (!p.safe && portalAt(p.r, p.c)) {
    p.safe = true;
    say(`${p.name} made it through the portal!`);
  }
}

async function movePhase(p, steps, prompt, extras = true) {
  for (;;) {
    const { ends, prev } = reach(p, steps, G.squeeze && p === cur());
    const buttons = [{ label: steps > 0 && ends.size ? 'Stay put' : 'Continue', value: 'stay' }];
    if (extras) buttons.push(...extraButtons(p, 'move'));
    const v = await choose({ prompt: ends.size ? prompt : 'No open spaces to move to.', buttons, cells: ends, cellStyle: 'move' });
    if (v === 'stay') return;
    if (v && v.cell) { await walk(p, prev, v.cell); return; }
    await useExtra(p, v);
    if (afterFn) { const f = afterFn; afterFn = null; await f(); }
  }
}

// ───────────────────────── the snake ─────────────────────────
function snakeNext() {
  const [hr, hc] = G.body[0];
  const tailFree = G.body.length >= G.len;
  const blocked = (r, c) => {
    if (!inB(r, c) || wallAt(r, c)) return true;
    const i = snakeAt(r, c);
    if (i >= 0 && !(tailFree && i === G.body.length - 1)) return true;
    return G.players.some(p => !p.safe && p.shed && p.r === r && p.c === c);
  };
  const bfs = goal => {
    const prev = new Map([[K(hr, hc), -1]]);
    const q = [[hr, hc]];
    while (q.length) {
      const [r, c] = q.shift();
      for (const [dr, dc] of DIR8) {
        const nr = r + dr, nc = c + dc, k = K(nr, nc);
        if (prev.has(k) || blocked(nr, nc)) continue;
        prev.set(k, K(r, c));
        if (goal(nr, nc)) {
          let s = k;
          while (prev.get(s) !== K(hr, hc)) s = prev.get(s);
          return [Math.floor(s / COLS), s % COLS];
        }
        q.push([nr, nc]);
      }
    }
    return null;
  };
  let step = G.portals.length ? bfs((r, c) => portalAt(r, c)) : null;
  if (!step) step = bfs((r, c) => G.players.some(p => !p.safe && !p.shed && p.r === r && p.c === c));
  return step;
}

async function snakeMove(n) {
  for (let i = 0; i < n; i++) {
    if (allSafe()) return;
    const nx = snakeNext();
    if (!nx) { say('The Timesnake bit its own tail and stopped for this turn.'); await sleep(500); return; }
    G.body.unshift(nx);
    while (G.body.length > G.len) G.body.pop();
    render();
    await sleep(200);
    if (portalAt(nx[0], nx[1])) {
      G.len += 2;
      G.digest = true;
      say(`The Timesnake reached the portal and devoured a slice of ${eraOf().name}. It grows by 2, then curls up to digest.`);
      await sleep(700);
      G.body = [[ROWS - 1, G.rift]];
      render();
      checkLose();
      await sleep(500);
      return;
    }
    const hit = G.players.filter(p => !p.safe && !p.shed && p.r === nx[0] && p.c === nx[1]);
    if (hit.length) {
      hit.forEach(sendToStart);
      G.len += 1;
      say(`The Timesnake caught ${hit.map(p => p.name).join(' and ')}! Back to the start of the era. It grows by 1.`);
      render();
      checkLose();
      await sleep(900);
      return;
    }
  }
}

function checkLose() {
  if (G.len >= maxLen()) { G.over = 'lose'; render(); throw END; }
}

// ───────────────────────── walls ─────────────────────────
function pathsOK(extra) {
  const isWall = (r, c) => wallAt(r, c) || extra.some(w => w[0] === r && w[1] === c);
  const goal = (r, c) => G.portals.length ? portalAt(r, c) : r === 0;
  const can = (sr, sc, dirs) => {
    const seen = new Set([K(sr, sc)]), q = [[sr, sc]];
    while (q.length) {
      const [r, c] = q.shift();
      if (goal(r, c)) return true;
      for (const [dr, dc] of dirs) {
        const nr = r + dr, nc = c + dc, k = K(nr, nc);
        if (!inB(nr, nc) || seen.has(k) || isWall(nr, nc)) continue;
        seen.add(k); q.push([nr, nc]);
      }
    }
    return false;
  };
  if (!active().every(p => can(p.r, p.c, DIR4))) return false;
  if (G.portals.length && !can(G.body[0][0], G.body[0][1], DIR8)) return false;
  return true;
}

function cellFree(r, c) {
  return inB(r, c) && !wallAt(r, c) && snakeAt(r, c) < 0 && !portalAt(r, c) &&
    !(r === ROWS - 1 && c === G.rift) && !active().some(p => p.r === r && p.c === c);
}

function wallCells(r, c, o) { return o === 'h' ? [[r, c], [r, c + 1]] : [[r, c], [r + 1, c]]; }

async function placeWall(label) {
  let o = 'h';
  for (;;) {
    const cells = new Map();
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      const w = wallCells(r, c, o);
      if (w.every(([a, b]) => cellFree(a, b)) && pathsOK(w)) cells.set(K(r, c), { cell: [r, c] });
    }
    const v = await choose({
      prompt: `${label} Tap a square to build a ${o === 'h' ? 'side-to-side' : 'up-and-down'} wall.`,
      buttons: [{ label: o === 'h' ? 'Turn wall upright' : 'Turn wall sideways', value: 'rot' }, { label: 'Skip', value: 'skip', cls: 'link' }],
      cells, cellStyle: 'wall'
    });
    if (v === 'skip') return false;
    if (v === 'rot') { o = o === 'h' ? 'v' : 'h'; continue; }
    G.walls.push(...wallCells(v.cell[0], v.cell[1], o));
    say('A wall goes up.');
    return true;
  }
}

// ───────────────────────── skills & held cards ─────────────────────────
function besideBody(p) {
  return !p.safe && G.body.some(([r, c], i) => i > 0 && Math.max(Math.abs(r - p.r), Math.abs(c - p.c)) === 1);
}

function extraButtons(p, phase) {
  const out = [];
  const ch = CH[p.ch];
  if (p === cur() && !p.used && ch.when === phase && !p.safe) {
    if (!(ch.id === 'scientist' && !G.dice)) out.push({ label: `${ch.skill}`, value: 'skill', cls: 'era' });
  }
  if (p === cur() && p.attack > 0 && besideBody(p)) out.push({ label: `Attack! (${p.attack})`, value: 'attack', cls: 'era' });
  return out;
}

async function useExtra(p, v) {
  if (v === 'attack') {
    p.attack--;
    if (G.len > 2) G.len--;
    while (G.body.length > G.len) G.body.pop();
    say(`${p.name} attacks! The Timesnake loses a segment.`);
    return;
  }
  if (v !== 'skill') return;
  p.used = true;
  switch (p.ch) {
    case 'scientist':
      await rollAnim(G.dice.you, null);
      G.dice.sn = d6();
      diceView = { ...G.dice };
      say(`Recalculated! The snake’s die is now ${G.dice.sn}.`);
      break;
    case 'activist':
      G.blockade = true;
      say('Blockade! The Timesnake can’t move this turn.');
      break;
    case 'dog':
      G.squeeze = true;
      say('Squeeze through! You can slip past snake segments this turn.');
      break;
    case 'benefactor':
      afterFn = async () => { if (!(await placeWall('Funding:'))) p.used = false; };
      break;
  }
}

// ───────────────────────── dice ─────────────────────────
async function rollAnim(you, sn) {
  const t0 = Date.now();
  while (Date.now() - t0 < (reduced ? 150 : 650)) {
    diceView = { you: sn === null || you === 0 ? you : d6(), sn: d6(), spin: true, only: sn === null ? 'sn' : null };
    renderDice();
    await sleep(70);
  }
  diceView = { you, sn };
  renderDice();
}

// ───────────────────────── modals ─────────────────────────
function modal(html, onClick) {
  return new Promise(res => {
    const m = $('modal'), sh = $('sheet');
    sh.innerHTML = html;
    m.hidden = false;
    const first = sh.querySelector('button:not(:disabled)');
    if (first) first.focus({ preventScroll: true });
    sh.onclick = async e => {
      const b = e.target.closest('button[data-v]');
      if (!b || b.disabled) return;
      const v = b.dataset.v;
      if (onClick) { const keep = await onClick(v, sh); if (keep) return; }
      m.hidden = true; sh.onclick = null; res(v);
    };
  });
}

function eraBand(sub) {
  const e = eraOf();
  return `<div class="band" style="background:${e.color}">${eraSVG(e.id, 'big')}<h2>${e.name}</h2><p>${sub || e.when}</p></div>`;
}

function cardHTML(kind, card) {
  const label = kind === 'time' ? 'Time card' : kind === 'hazard' ? 'Hazard' : 'Snake Eyes';
  return `<div class="card"><div class="top ${kind}"><span>${label}</span><span>Timesnake</span></div><div class="mid"><h4>${esc(card.name)}</h4><p>${esc(card.text)}</p></div></div>`;
}

async function showCard(kind, card, extra = '') {
  await modal(`<div class="body">${cardHTML(kind, card)}${extra}<div class="modal-btns"><button class="btn primary" data-v="ok">OK</button></div></div>`);
}

const RULES_HTML = `
<div class="band" style="background:var(--snake)"><h2>How to play</h2><p>Co-op for 1 to 6 players. Everyone wins or everyone loses.</p></div>
<div class="body rules">
<p class="story">Your time machine cracked open a prison at the dawn of history, and the Timesnake slithered out. It eats history and grows with every bite. Get back to the present before it devours all of history, and you along with it.</p>
<h4>The goal</h4>
<p>Get every traveler through each era’s portal, from the Stone Age to Modern Times. If the Timesnake grows to 20 segments (24 with 3 or 4 players, 28 with 5 or 6), history is gone and you lose.</p>
<h4>Your turn</h4>
<ul>
<li>Roll your white die and the snake’s green die.</li>
<li>Move up to your number, up, down, left or right. You can’t cross the snake.</li>
<li>The snake moves its number toward the portal. It can move diagonally.</li>
<li>Answer a history question. The snake’s roll sets how hard it is, from 1 to 6.</li>
<li>Wrong: the snake rolls again and moves again. Right: bonus roll. A 1 or 6 lets you slide the portal up to 3 spaces along the far edge. A 2 to 5 draws a card, good or bad.</li>
</ul>
<h4>Snake eyes</h4>
<p>Roll double 1s and your turn is over: back to the start of the era, the snake moves 2, and you draw a Snake Eyes card.</p>
<h4>The Timesnake</h4>
<ul>
<li>It heads for the portal by the shortest way around walls. If it can’t get there, it hunts the nearest traveler.</li>
<li>If it lands on you, you go back to the start of the era and it grows 1.</li>
<li>If it reaches the portal first, it eats that slice of history, grows 2, starts over from its rift, and skips its next move while it digests.</li>
<li>If it bites its own body, it stops for the rest of that turn.</li>
<li>With 3 or more players it only moves on every second turn, though wrong answers and snake eyes always move it.</li>
</ul>
<h4>Walls</h4>
<p>Walls block the snake and travelers. You can’t build on a portal or seal one off. Walls come down when the era ends.</p>
<h4>Modern Times</h4>
<p>No portal at first. Answer 3 questions correctly as a team and the Present Gate opens. Get everyone through it to win.</p>
<h4>Travelers</h4>
<ul>${CHARS.map(c => `<li><b>${c.name}</b>, ${c.skill}: ${c.text}</li>`).join('')}</ul>
<div class="modal-btns"><button class="btn primary" data-v="ok">Got it</button></div>
</div>`;

// ───────────────────────── questions ─────────────────────────
function pickQuestion(diff) {
  const era = eraOf().id;
  const list = TS_QUESTIONS[era][diff];
  let free = list.map((q, i) => i).filter(i => !G.used[`${era}-${diff}-${i}`]);
  if (!free.length) { list.forEach((q, i) => delete G.used[`${era}-${diff}-${i}`]); free = list.map((q, i) => i); }
  const i = free[rnd(free.length)];
  G.used[`${era}-${diff}-${i}`] = 1;
  return list[i];
}

async function questionPhase(p, diff) {
  const q = pickQuestion(diff);
  const answers = shuffle(q.a.map((t, i) => ({ t, ok: i === 0 })));
  let hidden = [];
  const ch = CH[p.ch];
  const draw = done => {
    const skill = !done && !p.used && ch.when === 'question'
      ? `<div class="modal-btns"><button class="btn small era" data-v="skill">${ch.skill}</button></div>` : '';
    return `<div class="body">
      <div class="qhead"><span>${esc(eraOf().name)} · ${esc(p.name)}</span><span class="pips" aria-label="Difficulty ${diff} of 6">${[1, 2, 3, 4, 5, 6].map(n => `<i class="${n <= diff ? 'on' : ''}"></i>`).join('')}</span></div>
      <h3>${esc(q.q)}</h3>
      <div class="answers">${answers.map((a, i) => `<button class="ans${hidden.includes(i) ? ' gone' : ''}" data-v="${i}">${esc(a.t)}</button>`).join('')}</div>
      ${skill}</div>`;
  };
  let correct = null, picked = -1;
  await modal(draw(false), async (v, sh) => {
    if (v === 'next') return false;
    if (v === 'skill') {
      p.used = true;
      if (p.ch === 'nepo') { correct = true; picked = answers.findIndex(a => a.ok); }
      else {
        hidden = shuffle(answers.map((a, i) => i).filter(i => !answers[i].ok)).slice(0, 2);
        sh.innerHTML = draw(true);
        return true;
      }
    } else { picked = +v; correct = answers[picked].ok; }
    sh.querySelectorAll('.ans').forEach((b, i) => {
      b.disabled = true;
      if (answers[i].ok) b.classList.add('right');
      else if (i === picked) b.classList.add('wrong');
    });
    const sk = sh.querySelector('[data-v=skill]'); if (sk) sk.parentElement.remove();
    const verdict = p.ch === 'nepo' && v === 'skill' ? 'Dad knows a guy. Counted as correct.' : correct ? 'Correct!' : 'Not quite.';
    sh.querySelector('.body').insertAdjacentHTML('beforeend',
      `<p class="verdict ${correct ? 'good' : 'bad'}">${verdict}</p><div class="modal-btns"><button class="btn primary" data-v="next">${correct ? 'Take a bonus roll' : 'The snake rolls again'}</button></div>`);
    sh.querySelector('[data-v=next]').focus();
    return true;
  });
  if (correct) {
    say(`${p.name} answered correctly.`);
    if (eraOf().id === 'modern' && !G.portals.length) {
      G.modernRight++;
      if (G.modernRight >= 3) await openGate();
      else say(`Timeline repair: ${G.modernRight} of 3 correct answers.`);
    }
    await bonusRoll(p);
  } else {
    say('Wrong answer. The Timesnake rolls again.');
    const r = d6();
    await rollAnim(G.dice.you, null);
    G.dice.sn = r; diceView = { ...G.dice }; renderDice();
    if (G.blockade) say(`The snake rolled ${r}, but the blockade holds it back.`);
    else if (G.players.length >= 3 && G.turn % 2 === 1) {
      const n = Math.ceil(r / 2);
      say(`The Timesnake rolled ${r}. It\u2019s resting, so it only stirs ${n}.`); await sleep(300); await snakeMove(n);
    } else { say(`The Timesnake rolled ${r}.`); await sleep(300); await snakeMove(r); }
  }
}

async function openGate() {
  const opts = [0, 1, 2, 3, 4, 5, 6].filter(c => !wallAt(0, c) && snakeAt(0, c) < 0);
  G.portals = [opts.length ? opts[rnd(opts.length)] : 3];
  render();
  await modal(`${eraBand('The timeline is repaired')}<div class="body"><p>Three right answers. The Present Gate flickers open on the far edge. Get everyone through it!</p><div class="modal-btns"><button class="btn primary" data-v="ok">Go!</button></div></div>`);
}

async function bonusRoll(p) {
  const r = d6();
  let html = n => `<div class="body"><h3>Bonus roll</h3><div class="bonus">${dieHTML(n, n ? '' : 'spin')}<div>${n ? (n === 1 || n === 6 ? '<b>Move the door.</b> Slide a portal up to 3 spaces along the far edge.' : '<b>Draw a card.</b> It could be good or bad.') : 'Rolling…'}</div></div><div class="modal-btns"><button class="btn primary" data-v="ok" ${n ? '' : 'disabled'}>Continue</button></div></div>`;
  $('sheet').innerHTML = html(0); $('modal').hidden = false;
  const t0 = Date.now();
  while (Date.now() - t0 < (reduced ? 150 : 600)) { $('sheet').innerHTML = html(d6()).replace('data-v="ok"', 'data-v="ok" disabled'); await sleep(80); }
  await modal(html(r));
  if (r === 1 || r === 6) {
    if (G.portals.length) await moveDoor(p);
    else { say('No door to move yet, so you draw a card instead.'); await drawCard(p); }
  } else await drawCard(p);
}

async function moveDoor(p, prompt) {
  const pc = p.safe ? 3 : p.c;
  const from = G.portals.slice().sort((a, b) => Math.abs(a - pc) - Math.abs(b - pc))[0];
  const cells = new Map();
  for (let c = Math.max(0, from - 3); c <= Math.min(COLS - 1, from + 3); c++) {
    if (c !== from && !G.portals.includes(c) && !wallAt(0, c) && snakeAt(0, c) < 0) cells.set(K(0, c), { cell: [0, c] });
  }
  const v = await choose({ prompt: prompt || 'Move the door: tap a highlighted square on the far edge.', buttons: [{ label: 'Leave it', value: 'skip' }], cells, cellStyle: 'door' });
  if (v === 'skip') return;
  G.portals[G.portals.indexOf(from)] = v.cell[1];
  say('The portal slides along the edge of the era.');
}

// ───────────────────────── cards ─────────────────────────
function beneficiary(p) {
  if (!p.safe) return p;
  const a = active();
  return a.length ? a.sort((x, y) => y.r - x.r)[0] : null;
}

async function pickPlayer(prompt) {
  const a = active();
  if (a.length <= 1) return a[0] || null;
  const cells = new Map();
  a.forEach(p => cells.set(K(p.r, p.c), p));
  const v = await choose({ prompt, buttons: a.map(p => ({ label: p.name, value: p })), cells, cellStyle: 'pick' });
  return v;
}

async function drawCard(p) {
  const bad = Math.random() < 0.3;
  const card = weighted(bad ? HAZARD_CARDS : TIME_CARDS);
  await showCard(bad ? 'hazard' : 'time', card);
  const b = beneficiary(p);
  switch (card.id) {
    case 'wall': await placeWall('Place a wall:'); break;
    case 'food':
      if (!b) break;
      if (b !== p) say(`${p.name} is already through, so ${b.name} gets the food.`);
      await movePhase(b, 3, `Food! ${b.name} can move up to 3 spaces.`, false);
      break;
    case 'attack':
      if (!b) break;
      b.attack++;
      say(`${b.name} keeps the Attack! card for later.`);
      break;
    case 'assist': {
      const t = await pickPlayer('Assistance: tap the traveler to move.');
      if (t) await movePhase(t, 2, `Assistance: move ${t.name} up to 2 spaces.`, false);
      break;
    }
    case 'confusion': G.confuse = true; say('Confusion! The snake skips its next roll.'); break;
    case 'discovery': {
      if (G.portals.length >= 2) { await moveDoor(p, 'Both portals are open. Slide one instead.'); break; }
      const cells = new Map();
      for (let c = 0; c < COLS; c++) if (!G.portals.includes(c) && !wallAt(0, c) && snakeAt(0, c) < 0) cells.set(K(0, c), { cell: [0, c] });
      const v = await choose({ prompt: G.portals.length ? 'Discovery: tap the far edge to add a second portal.' : 'Discovery: tap the far edge to open the Present Gate!', buttons: [{ label: 'Skip', value: 'skip' }], cells, cellStyle: 'door' });
      if (v === 'skip') break;
      G.portals.push(v.cell[1]);
      say('A new portal shimmers open.');
      break;
    }
    case 'breakthrough': {
      if (!b) break;
      if (!G.portals.length) {
        const cs = [b.c, ...[1, 2, 3, 4, 5, 6].flatMap(d => [b.c - d, b.c + d])].filter(c => c >= 0 && c < COLS && !wallAt(0, c) && snakeAt(0, c) < 0);
        b.r = 0; b.c = cs[0] ?? b.c;
        say(`Breakthrough! ${b.name} dashes to the far edge.`);
        break;
      }
      const ahead = active().filter(o => o !== b && o.r < b.r);
      [b, ...ahead].forEach(o => {
        o.c = G.portals.slice().sort((x, y) => Math.abs(x - o.c) - Math.abs(y - o.c))[0];
        o.r = 0; o.safe = true;
      });
      say(ahead.length ? `Breakthrough! ${b.name} charges through the portal, pushing ${ahead.map(o => o.name).join(' and ')} along.` : `Breakthrough! ${b.name} goes straight through the portal.`);
      break;
    }
    case 'poison':
      if (p.safe) { say('You’re safe through the portal. The poison fizzles.'); break; }
      p.poison = true; say(`${p.name} is poisoned and will lose their next turn.`); break;
    case 'disease': {
      if (p.safe) { say('You’re safe through the portal. The disease fizzles.'); break; }
      p.disease = 2;
      if (eraOf().id === 'medieval') {
        const near = active().filter(o => o !== p && !o.shed && Math.max(Math.abs(o.r - p.r), Math.abs(o.c - p.c)) <= 1);
        near.forEach(o => { o.disease = 2; });
        say(near.length ? `The Plague! ${p.name} and ${near.map(o => o.name).join(', ')} are sick for 2 turns.` : `The Plague! ${p.name} is sick for 2 turns.`);
      } else say(`${p.name} is sick and moves half speed for 2 turns.`);
      break;
    }
    case 'lost': {
      if (p.safe) { say('You’re safe through the portal. You can’t get lost now.'); break; }
      const v = await choose({ prompt: 'Lost! Which way do you wander?', buttons: [{ label: '← Left', value: -1 }, { label: 'Right →', value: 1 }] });
      for (let i = 0; i < 2; i++) {
        const nc = p.c + v;
        if (!inB(p.r, nc) || wallAt(p.r, nc) || snakeAt(p.r, nc) >= 0) break;
        p.c = nc; render(); await sleep(140);
        arrive(p); if (p.safe) break;
      }
      if (!p.safe) say(`${p.name} wanders ${v < 0 ? 'left' : 'right'}.`);
      break;
    }
  }
  render();
}

async function snakeEyes(p) {
  sendToStart(p);
  render();
  await modal(`<div class="body"><div class="bonus">${dieHTML(1)}${dieHTML(1, 'snake')}<div><b>Snake eyes!</b> Your turn is over. Back to the start of the era, and the snake moves 2.</div></div><div class="modal-btns"><button class="btn primary" data-v="ok">Ugh. OK</button></div></div>`);
  say(`Snake eyes! ${p.name} goes back to the start.`);
  await snakeMove(2);
  const card = EYES_CARDS[rnd(EYES_CARDS.length)];
  await showCard('eyes', card);
  if (card.id === 'hiss') { p.hiss = true; say(`Hiss! Next turn ${p.name} only rolls for the snake.`); }
  if (card.id === 'shed') { p.shed = 1; say(`${p.name} sheds their skin. Safe until their next turn, but they can’t move then.`); }
  if (card.id === 'fortify') {
    const head = G.body[0];
    const side = head[1] < p.c ? -1 : 1;
    const spots = [[p.r - 1, p.c], [p.r, p.c + side], [p.r, p.c - side]];
    let built = 0;
    for (const [r, c] of spots) {
      if (built >= 2) break;
      if (cellFree(r, c) && pathsOK([[r, c]])) { G.walls.push([r, c]); built++; }
    }
    say(built ? `Fortify! ${built} wall${built > 1 ? 's' : ''} go up around ${p.name}.` : 'Fortify! There was no room to build.');
  }
  render();
}

// ───────────────────────── turn loop ─────────────────────────
function save() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(G)); } catch (e) { /* storage unavailable */ }
}
function clearSave() { try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* ignore */ } }

async function playTurn() {
  const p = cur();
  G.dice = null; G.blockade = false; G.squeeze = false; afterFn = null;
  diceView = null;
  save();
  if (p.poison) {
    p.poison = false;
    say(`${p.name} is poisoned and loses this turn.`);
    await choose({ prompt: '', buttons: [{ label: 'Next turn', value: 1, cls: 'primary' }] });
    return;
  }
  const hiss = p.hiss; p.hiss = false;
  const shed = p.shed > 0; p.shed = 0;
  const snakeTurn = G.players.length < 3 || G.turn % 2 === 0;

  let prompt = hiss ? 'Hiss! Only the snake rolls this turn.' : shed ? 'You’re shedding your skin and can’t move this turn.' : 'Roll the dice.';
  for (;;) {
    const v = await choose({ prompt, buttons: [{ label: 'Roll', value: 'roll', cls: 'primary' }, ...extraButtons(p, 'move')] });
    if (v === 'roll') break;
    await useExtra(p, v);
    if (afterFn) { const f = afterFn; afterFn = null; await f(); }
  }

  const you = hiss ? 0 : d6(), sn = d6();
  await rollAnim(you, sn);
  G.dice = { you, sn };
  if (!hiss && you === 1 && sn === 1) { await snakeEyes(p); return; }

  if (!hiss && !shed) {
    let steps = you;
    if (p.disease > 0) { steps = Math.ceil(you / 2); p.disease--; }
    await movePhase(p, steps, `Move up to ${steps} space${steps > 1 ? 's' : ''}${p.disease >= 0 && steps !== you ? ' (sick: half speed)' : ''}. Tap a highlighted square.`);
  } else if (shed) {
    for (;;) {
      const v = await choose({ prompt: 'You can’t move this turn.', buttons: [{ label: 'Continue', value: 'go', cls: 'primary' }, ...extraButtons(p, 'move')] });
      if (v === 'go') break;
      await useExtra(p, v);
      if (afterFn) { const f = afterFn; afterFn = null; await f(); }
    }
  }
  if (allSafe()) return;

  if (hiss || snakeTurn) {
    if (G.blockade) say('The blockade holds. The Timesnake can’t move.');
    else if (G.confuse && !hiss) { G.confuse = false; say('The Timesnake is confused and stays put.'); }
    else if (G.digest) { G.digest = false; say('The Timesnake is still digesting and stays put.'); }
    else { say(`The Timesnake slithers ${G.dice.sn}.`); await sleep(250); await snakeMove(G.dice.sn); }
  } else say('The Timesnake rests this turn.');
  if (hiss || allSafe()) { await sleep(400); return; }

  await sleep(350);
  await questionPhase(p, G.dice.sn);
}

async function endTurn() {
  if (allSafe()) await nextEra();
  G.turn++;
  for (let i = 1; i <= G.players.length; i++) {
    const j = (G.cur + i) % G.players.length;
    if (!G.players[j].safe) { G.cur = j; break; }
  }
}

async function nextEra() {
  if (G.era === ERAS.length - 1) { G.over = 'win'; throw END; }
  const done = eraOf().name;
  G.era++;
  setupEra();
  render();
  await modal(`${eraBand()}<div class="body"><p><b>Everyone escaped ${esc(done)}.</b> ${esc(eraOf().intro)}</p><div class="modal-btns"><button class="btn primary" data-v="ok">Enter ${esc(eraOf().name)}</button></div></div>`);
  G.turn = -1; // so the first turn of the era is turn 0
  G.cur = G.players.length - 1;
}

async function loop() {
  try {
    while (!G.over) { await playTurn(); await endTurn(); }
  } catch (e) {
    if (e !== END) { console.error(e); throw e; }
  }
  await gameOver();
}

async function gameOver() {
  clearSave();
  render();
  const win = G.over === 'win';
  const html = win
    ? `<div class="band" style="background:var(--snake)"><h2>History is saved</h2><p>Back in the present, with ${G.len} segments to spare a thought for.</p></div><div class="body"><p>The Present Gate slams shut behind you and the Timesnake is sealed in the cracks between the ages. Everything it swallowed slowly flickers back.</p>`
    : `<div class="band" style="background:#222"><h2>History has been eaten</h2><p>The Timesnake reached ${G.len} segments in ${esc(eraOf().name)}.</p></div><div class="body"><p>It coiled around the last of the timeline and swallowed it whole. And then it came for you.</p>`;
  const v = await modal(`${html}<div class="modal-btns"><button class="btn primary" data-v="again">Play again</button><button class="btn" data-v="home">Home</button></div></div>`);
  if (v === 'again') { newGame(G.players.map(p => ({ name: p.name, ch: p.ch })), G.solo); startGame(true); }
  else showScreen('home');
}

// ───────────────────────── rendering ─────────────────────────
function render() {
  if (!G || $('game').hidden) return;
  document.documentElement.style.setProperty('--era', eraOf().color);
  renderEras(); renderBoard(); renderPanel();
}

function renderEras() {
  $('eras').innerHTML = ERAS.map((e, i) =>
    `<div class="era-pill ${i < G.era ? 'done' : ''} ${i === G.era ? 'now' : ''}" title="${e.name}">${eraSVG(e.id)}<span>${i === G.era ? e.name : e.short}</span></div>`).join('');
}

function renderBoard() {
  const W = COLS * S, H = ROWS * S, e = eraOf();
  const svg = $('board');
  svg.setAttribute('viewBox', `-4 -4 ${W + 8} ${H + 8}`);
  let h = `<rect x="-4" y="-4" width="${W + 8}" height="${H + 8}" rx="14" fill="var(--board)"/>`;
  // edges
  h += `<rect x="0" y="0" width="${W}" height="${S}" rx="8" fill="${e.color}" opacity=".16"/>`;
  h += `<rect x="0" y="${H - S}" width="${W}" height="${S}" rx="8" fill="var(--snake)" opacity=".08"/>`;
  // watermark era icon
  h += `<g transform="translate(${W / 2 - 84} ${H / 2 - 84}) scale(3.5)" fill="${e.color}" opacity=".07">${ERA_ICON[e.id]}</g>`;
  // cells
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    h += `<rect x="${c * S + 2}" y="${r * S + 2}" width="${S - 4}" height="${S - 4}" rx="7" fill="${(r + c) % 2 ? 'var(--cell2)' : 'var(--cell)'}" opacity=".9"/>`;
  }
  // highlights
  if (ui.cells) {
    const col = ui.cellStyle === 'wall' ? 'var(--ink)' : ui.cellStyle === 'pick' ? 'var(--gold)' : e.color;
    for (const k of ui.cells.keys()) {
      const r = Math.floor(k / COLS), c = k % COLS;
      h += `<rect class="hl" x="${c * S + 4}" y="${r * S + 4}" width="${S - 8}" height="${S - 8}" rx="6" fill="${col}" fill-opacity=".22" stroke="${col}" stroke-width="2"/>`;
    }
  }
  // rift
  {
    const x = G.rift * S + S / 2, y = (ROWS - 1) * S + S / 2;
    h += `<ellipse cx="${x}" cy="${y}" rx="18" ry="12" fill="#1b1b1b"/><path d="M${x - 11} ${y} q5 -7 11 0 t11 0" stroke="#5c4b8a" stroke-width="2.5" fill="none"/>`;
  }
  // portals
  G.portals.forEach(c => {
    const x = c * S + S / 2, y = S / 2;
    h += `<circle cx="${x}" cy="${y}" r="19" fill="${e.color}" opacity=".25"/>
      <circle class="portal-ring" cx="${x}" cy="${y}" r="16" fill="none" stroke="${e.color}" stroke-width="4" stroke-dasharray="14 6"/>
      <circle cx="${x}" cy="${y}" r="8" fill="${e.color}"/><circle cx="${x - 2.5}" cy="${y - 2.5}" r="2.5" fill="#fff" opacity=".8"/>`;
  });
  // walls
  G.walls.forEach(([r, c]) => {
    const x = c * S + 3, y = r * S + 3, w = S - 6;
    h += `<rect x="${x}" y="${y}" width="${w}" height="${w}" rx="5" fill="color-mix(in srgb, ${e.color} 55%, #222)"/>
      <path d="M${x} ${y + w / 3}h${w}M${x} ${y + 2 * w / 3}h${w}M${x + w / 2} ${y}v${w / 3}M${x + w / 4} ${y + w / 3}v${w / 3}M${x + 3 * w / 4} ${y + w / 3}v${w / 3}M${x + w / 2} ${y + 2 * w / 3}v${w / 3}" stroke="rgba(255,255,255,.28)" stroke-width="1.5"/>`;
  });
  // snake
  const pts = G.body.map(([r, c]) => [c * S + S / 2, r * S + S / 2]);
  if (pts.length > 1) {
    const d = 'M' + pts.map(p => p.join(' ')).join(' L');
    h += `<path d="${d}" fill="none" stroke="var(--snake-dark)" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${d}" fill="none" stroke="var(--snake)" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${d}" fill="none" stroke="var(--snake-light)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 9" opacity=".8"/>`;
  }
  pts.slice(1).forEach(([x, y], i) => {
    const last = i === pts.length - 2;
    h += `<circle cx="${x}" cy="${y}" r="${last ? 8 : 10}" fill="var(--snake)" stroke="var(--snake-light)" stroke-width="1.5" opacity=".95"/>`;
  });
  if (pts.length) {
    const [x, y] = pts[0];
    let ang = -90;
    if (pts.length > 1) ang = Math.atan2(pts[0][1] - pts[1][1], pts[0][0] - pts[1][0]) * 180 / Math.PI;
    h += `<g transform="translate(${x} ${y}) rotate(${ang})">
      <path d="M17 0 h9 l4 -3 M26 0 l4 3" stroke="#c9453a" stroke-width="2" fill="none" stroke-linecap="round"/>
      <ellipse cx="0" cy="0" rx="19" ry="16" fill="var(--snake-dark)"/>
      <ellipse cx="2" cy="0" rx="16" ry="13.5" fill="var(--snake)"/>
      <ellipse cx="7" cy="-7" rx="5" ry="4.2" fill="#f4e04d"/><ellipse cx="7" cy="7" rx="5" ry="4.2" fill="#f4e04d"/>
      <rect x="6" y="-10" width="2.2" height="6.4" rx="1.1" fill="#111"/><rect x="6" y="3.6" width="2.2" height="6.4" rx="1.1" fill="#111"/>
    </g>`;
  }
  // travelers
  const groups = {};
  active().forEach(p => { (groups[K(p.r, p.c)] ||= []).push(p); });
  Object.values(groups).forEach(g => g.forEach((p, i) => {
    const off = g.length > 1 ? (i - (g.length - 1) / 2) * 10 : 0;
    const x = p.c * S + S / 2 + off, y = p.r * S + S / 2 + (g.length > 1 ? (i % 2 ? 4 : -4) : 0);
    const isCur = p === cur() && !G.over;
    h += `<g transform="translate(${x} ${y})">
      ${isCur ? `<circle r="20" fill="none" stroke="var(--ink)" stroke-width="2.5"/>` : ''}
      ${p.shed ? `<circle r="20" fill="none" stroke="var(--gold)" stroke-width="3" stroke-dasharray="4 3"/>` : ''}
      <circle r="16" fill="${CH[p.ch].color}" stroke="#fff" stroke-width="2.5"/>
      <g transform="translate(-10 -10) scale(.833)" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${CH[p.ch].glyph}</g>
    </g>`;
  }));
  // click targets
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const go = ui.cells && ui.cells.has(K(r, c));
    h += `<rect class="hit${go ? ' go' : ''}" data-k="${K(r, c)}" x="${c * S}" y="${r * S}" width="${S}" height="${S}" fill="transparent"/>`;
  }
  svg.innerHTML = h;
}

function renderDice() {
  const dv = diceView;
  $('dice').innerHTML = dv
    ? dieHTML(dv.you, dv.spin && dv.only !== 'sn' ? 'spin' : '') + dieHTML(dv.sn, 'snake' + (dv.spin ? ' spin' : ''))
    : dieHTML(0) + dieHTML(0, 'snake');
}

function renderPanel() {
  const p = cur();
  const ml = maxLen();
  $('len').textContent = `${G.len} / ${ml}`;
  const lc = $('lencells');
  lc.className = 'lencells' + (G.len >= ml - 4 ? ' danger' : '');
  lc.style.gridTemplateColumns = `repeat(${ml}, minmax(0, 1fr))`;
  lc.innerHTML = Array.from({ length: ml }, (_, i) => `<i class="${i < G.len ? 'on' : ''}"></i>`).join('');

  const ch = CH[p.ch];
  const chips = [];
  chips.push(p.used ? `<span class="chip">${ch.skill} used</span>` : `<span class="chip good">${ch.skill} ready</span>`);
  if (p.attack) chips.push(`<span class="chip good">Attack! ×${p.attack}</span>`);
  if (p.poison) chips.push('<span class="chip bad">Poisoned</span>');
  if (p.disease) chips.push(`<span class="chip bad">Sick · ${p.disease}</span>`);
  if (p.hiss) chips.push('<span class="chip bad">Hiss</span>');
  if (p.shed) chips.push('<span class="chip good">Shed skin</span>');
  if (eraOf().id === 'modern' && !G.portals.length) chips.push(`<span class="chip">Gate ${G.modernRight}/3</span>`);
  $('who').innerHTML = `${tokSVG(p.ch)}<div><h3>${esc(p.name)}${G.solo ? '' : '’s turn'}</h3><p>${ch.name} · ${ch.skill}: ${ch.text}</p><div class="chips">${chips.join('')}</div></div>`;

  renderDice();
  const many = G.players.length >= 3;
  $('snake-note').textContent = G.digest ? 'The snake is digesting: it skips its next move.' : G.confuse ? 'The snake is confused: it skips its next roll.'
    : many ? (G.turn % 2 === 0 ? 'The snake moves this turn.' : 'The snake rests this turn.') : '';

  $('event').textContent = G.msg || '';
  $('prompt').textContent = ui.prompt || '';
  const acts = $('actions');
  acts.innerHTML = (ui.buttons || []).map((b, i) => `<button class="btn small ${b.cls || ''}" data-i="${i}">${esc(b.label)}</button>`).join('');

  $('team').innerHTML = G.solo ? '' : G.players.map(o =>
    `<span class="mate${o === p ? ' cur' : ''}${o.safe ? ' safe' : ''}">${tokSVG(o.ch, true)}${esc(o.name)}${o.safe ? ' ✓' : ''}</span>`).join('');
}

// ───────────────────────── screens ─────────────────────────
function showScreen(id) {
  ['home', 'setup', 'game'].forEach(s => { $(s).hidden = s !== id; });
  if (id === 'home') {
    document.documentElement.style.setProperty('--era', ERAS[0].color);
    let has = false;
    try { has = !!localStorage.getItem(SAVE_KEY); } catch (e) { /* ignore */ }
    $('b-continue').hidden = !has;
  }
  window.scrollTo(0, 0);
}

function startGame(fresh) {
  showScreen('game');
  ui = {}; diceView = null;
  render();
  const go = async () => {
    if (fresh) {
      await modal(`${eraBand('Where it all began')}<div class="body"><p class="story">Your time machine was supposed to make one quick hop. Instead it cracked open a prison at the dawn of history, and the Timesnake slithered out. It feeds on history, and every bite makes it longer. You set it loose, so you have to fix it: race back to the present before it devours all of history, and you along with it.</p><p>${esc(ERAS[0].intro)}</p><div class="modal-btns"><button class="btn primary" data-v="ok">Begin</button></div></div>`);
    }
    loop();
  };
  go();
}

let setupMode = 'solo', picked = [];
function openSetup(mode) {
  setupMode = mode; picked = [];
  $('setup-title').textContent = mode === 'solo' ? 'Choose your traveler' : 'Choose your team';
  $('setup-sub').textContent = mode === 'solo'
    ? 'Each traveler has one skill, usable once per era.'
    : 'Pick 2 to 6 travelers, in turn order. Each has one skill, usable once per era.';
  renderSetup();
  showScreen('setup');
}

function renderSetup() {
  $('chars').innerHTML = CHARS.map(c => {
    const i = picked.findIndex(x => x.ch === c.id);
    return `<button class="char${i >= 0 ? ' on' : ''}" data-ch="${c.id}" aria-pressed="${i >= 0}">
      ${tokSVG(c.id)}<b>${c.name}</b><span class="sk">${c.skill}</span><span class="tx">${c.text}</span>
      ${i >= 0 && setupMode !== 'solo' ? `<span class="num">${i + 1}</span>` : ''}</button>`;
  }).join('');
  $('team-names').innerHTML = setupMode === 'solo' ? '' : picked.map((x, i) =>
    `<label class="tn">${tokSVG(x.ch, true)}<input id="name-${x.ch}" data-ch="${x.ch}" value="${esc(x.name)}" maxlength="16" aria-label="Name for player ${i + 1}"></label>`).join('');
  const n = picked.length;
  $('b-start').disabled = setupMode === 'solo' ? n !== 1 : n < 2;
  $('b-start').textContent = setupMode === 'solo' ? 'Start' : n < 2 ? 'Pick at least 2' : `Start with ${n} players`;
}

// ───────────────────────── home art ─────────────────────────
function drawHomeArt() {
  let h = '';
  ERAS.forEach((e, i) => {
    h += `<rect x="${i * 120}" y="0" width="120" height="240" fill="${e.color}"/>`;
    h += `<g transform="translate(${i * 120 + 34} 34) scale(1.1)" fill="#fff" opacity=".92">${ERA_ICON[e.id]}</g>`;
  });
  const d = 'M-20 190 C 40 120, 100 230, 170 175 S 290 120, 350 178 S 470 228, 520 168';
  h += `<path d="${d}" fill="none" stroke="#123b20" stroke-width="34" stroke-linecap="round"/>
    <path d="${d}" fill="none" stroke="#2e7d46" stroke-width="27" stroke-linecap="round"/>
    <path d="${d}" fill="none" stroke="#8cc97a" stroke-width="6" stroke-linecap="round" stroke-dasharray="3 11"/>
    <g transform="translate(524 163) rotate(-22)">
      <path d="M20 0 h12 l5 -4 M32 0 l5 4" stroke="#ff6b5a" stroke-width="3" fill="none" stroke-linecap="round"/>
      <ellipse rx="25" ry="20" fill="#123b20"/><ellipse cx="2" rx="21" ry="17" fill="#2e7d46"/>
      <ellipse cx="9" cy="-8" rx="6.5" ry="5.5" fill="#f4e04d"/><ellipse cx="9" cy="8" rx="6.5" ry="5.5" fill="#f4e04d"/>
      <rect x="8" y="-12" width="2.6" height="8" rx="1.3" fill="#111"/><rect x="8" y="4" width="2.6" height="8" rx="1.3" fill="#111"/>
    </g>`;
  $('home-art').innerHTML = h;
}

// ───────────────────────── events ─────────────────────────
$('actions').addEventListener('click', e => {
  const b = e.target.closest('button[data-i]');
  if (!b || !ui.buttons || !ui.resolve) return;
  ui.resolve(ui.buttons[+b.dataset.i].value);
});
$('board').addEventListener('click', e => {
  const t = e.target.closest('[data-k]');
  if (!t || !ui.cells || !ui.resolve) return;
  const v = ui.cells.get(+t.dataset.k);
  if (v !== undefined) ui.resolve(v);
});
$('b-solo').onclick = () => openSetup('solo');
$('b-party').onclick = () => openSetup('party');
$('b-back').onclick = () => showScreen('home');
$('b-rules').onclick = () => modal(RULES_HTML);
$('b-help').onclick = () => { if ($('modal').hidden) modal(RULES_HTML); };
$('b-menu').onclick = async () => {
  if (!$('modal').hidden) return;
  const v = await modal(`<div class="body"><h3>Menu</h3><p>Your game is saved at the start of every turn.</p><div class="modal-btns"><button class="btn primary" data-v="close">Back to the game</button><button class="btn" data-v="rules">How to play</button><button class="btn" data-v="home">Quit to home</button></div></div>`);
  if (v === 'rules') modal(RULES_HTML);
  if (v === 'home') location.reload();
};
$('b-continue').onclick = () => {
  try { G = JSON.parse(localStorage.getItem(SAVE_KEY)); } catch (e) { G = null; }
  if (G && G.players) startGame(false); else showScreen('home');
};
$('chars').addEventListener('click', e => {
  const b = e.target.closest('.char');
  if (!b) return;
  const id = b.dataset.ch, i = picked.findIndex(x => x.ch === id);
  if (setupMode === 'solo') picked = [{ ch: id, name: CH[id].name }];
  else if (i >= 0) picked.splice(i, 1);
  else if (picked.length < 6) picked.push({ ch: id, name: CH[id].name });
  renderSetup();
});
$('team-names').addEventListener('input', e => {
  const x = picked.find(p => p.ch === e.target.dataset.ch);
  if (x) x.name = e.target.value;
});
$('b-start').onclick = () => {
  const team = picked.map(x => ({ ch: x.ch, name: (x.name || '').trim() || CH[x.ch].name }));
  newGame(team, setupMode === 'solo');
  startGame(true);
};

// ───────────────────────── boot ─────────────────────────
drawHomeArt();
window.claude?.hot?.snapshot?.(() => (G && !G.over ? G : {}));
const boot = data => {
  if (data && data.players) { G = data; startGame(false); }
  else showScreen('home');
};
if (window.claude?.hot?.ready) window.claude.hot.ready(boot);
else boot(window.claude?.hot?.data ?? {});

// test hook
window.__ts = { get G() { return G; }, get ui() { return ui; } };
}
