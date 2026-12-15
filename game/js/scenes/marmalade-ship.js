// Lot: "The Good Ship Marmalade". A pirate ship sliced open like a loaf, so you can see what they really get up to.
import { lighter, darker, hash } from '../pen.js';
import { folk } from '../folk.js';
import { lantern, bird, teapot } from '../props.js';

const HULL = '#a5602f';
const DECK = '#d9a05f';
const SAIL = '#fbeccb';

export default {
  id: 'marmalade-ship',
  title: 'The Good Ship Marmalade',
  by: 'Barnaby Saltash',
  slips: [
    { id: 'spyglass', kind: 'taken', tier: 2, name: "the lookout's spyglass" },
    { id: 'anchor', kind: 'taken', tier: 1, name: 'the anchor at the bow' },
    { id: 'barrel', kind: 'taken', tier: 2, name: 'a barrel in the hold' },
    { id: 'dolphin', kind: 'taken', tier: 1, name: 'the dolphin alongside' },
    { id: 'pillow', kind: 'taken', tier: 3, name: 'the pillow in the hammock' },
    { id: 'gull', kind: 'added', tier: 1, name: 'a gull on the yardarm' },
    { id: 'bottle', kind: 'added', tier: 2, name: 'a message in a bottle' },
    { id: 'patch', kind: 'added', tier: 1, name: 'a patch on the mainsail' },
    { id: 'rat', kind: 'added', tier: 2, name: 'a stowaway in the hold' },
    { id: 'sock', kind: 'added', tier: 3, name: 'a sock on the rigging' },
    { id: 'pennant', kind: 'dyed', tier: 2, name: 'the pennant at the masthead' },
    { id: 'captain', kind: 'dyed', tier: 1, name: "the captain's coat" },
    { id: 'fruit', kind: 'dyed', tier: 3, name: 'the fruit on the galley table' },
    { id: 'mizzen', kind: 'dyed', tier: 1, name: 'the small sail' },
    { id: 'stove', kind: 'dyed', tier: 3, name: 'the pot on the stove' },
    { id: 'wheel', kind: 'turned', tier: 3, name: 'the compass needle' },
    { id: 'emblem', kind: 'turned', tier: 1, name: 'the cat on the mainsail' },
    { id: 'cannon', kind: 'turned', tier: 2, name: 'the little cannon' },
    { id: 'shark', kind: 'turned', tier: 2, name: 'the hopeful shark' },
    { id: 'map', kind: 'turned', tier: 3, name: 'the chart on the cabin wall' },
  ],
  draw(p, on) {
    sky(p);
    farSea(p);
    rigging(p, on);
    hull(p, on);
    cabins(p, on);
    crew(p, on);
    nearSea(p, on);
  },
};

function sky(p) {
  p.wash(0, 0, 600, 640, [[0, '#4fb0d4'], [0.4, '#a6e0e4'], [0.62, '#fbeec0'], [1, '#fbeec0']]);
  p.glow(96, 110, 150, '#fff3b0', 0.8);
  p.ell(96, 110, 34, 34, { f: '#ffd95e', hatch: false });
  const cloud = (x, y, s) => p.at(x, y, { s }, () => p.blob([[-52, 10], [-44, -8], [-22, -10], [-12, -26], [12, -24], [22, -10], [44, -10], [52, 8], [20, 14], [-20, 14]], { f: '#fffaf0', s: '#86b6c4', w: 1.6, hatch: false }));
  cloud(64, 212, 0.95);
  cloud(540, 92, 1.1);
  cloud(556, 254, 0.8);
}

function farSea(p) {
  p.wash(0, 420, 600, 220, [[0, '#3fa0b8'], [1, '#256a94']]);
  p.line([[-5, 420], [605, 420]], { w: 1.8, s: '#23607e' });
  p.blob([[496, 421], [506, 396], [532, 384], [566, 392], [584, 421]], { f: '#e7cf8a' });
  p.tube([[540, 392], [544, 366], [552, 350]], 5, '#a56a3f');
  for (const t of [-2.7, -2.1, -0.9, -0.3, 0.4]) p.blob([[552, 350], [552 + Math.cos(t) * 12, 345 + Math.sin(t) * 10], [552 + Math.cos(t) * 27, 354 + Math.sin(t) * 16]], { f: '#5fa35a', w: 1.4 });
}

function rigging(p, on) {
  // masts
  p.tube([[300, 400], [300, 34]], 11, '#8f5630', { straight: true });
  p.tube([[446, 400], [446, 120]], 9, '#8f5630', { straight: true });
  // ratlines
  for (const k of [-1, 1]) {
    for (const j of [0, 1, 2]) p.line([[300 + k * 8, 84], [300 + k * (84 + j * 17), 392]], { w: 1.4, s: '#6b4a34' });
    for (let i = 1; i < 10; i++) p.line([[300 + k * (8 + i * 7.8), 84 + i * 31], [300 + k * (8 + i * 11.2), 84 + i * 31]], { w: 1.2, s: '#6b4a34' });
  }
  p.line([[446, 128], [580, 338]], { w: 1.8, s: '#6b4a34' });
  p.line([[300, 60], [52, 356]], { w: 1.8, s: '#6b4a34' });
  // pennant and crow's nest
  const red = on('pennant') ? '#7a5aa6' : '#d8403a';
  p.blob([[301, 18], [340, 12], [372, 22], [398, 14], [374, 32], [340, 30], [301, 38]], { f: red });
  p.ell(300, 12, 6, 6, { f: '#f2c14e' });
  folk(p, 300, 104, { sp: 'cat', s: 0.62, coat: '#5f8fb5', stripes: SAIL, left: 'out', right: 'down', hat: 'night', hatC: '#d8403a', holdL: on('spyglass') ? undefined : (q, x, y) => {
    q.poly([[x + 6, y - 3], [x + 6, y + 4], [x - 20, y + 2], [x - 20, y - 6]], { f: '#e0a43f' });
    q.poly([[x - 20, y - 8], [x - 38, y - 10], [x - 38, y + 3], [x - 20, y + 3]], { f: '#c98432' });
  } });
  p.poly([[268, 78], [332, 78], [324, 108], [276, 108]], { f: '#b5703c' });
  for (const x of [284, 300, 316]) p.line([[x, 80], [x, 106]], { w: 1.3 });
  p.rect(264, 74, 72, 7, { f: DECK });
  // mainsail, with its cat
  p.rect(184, 126, 232, 9, { f: '#8f5630' });
  p.blob([[192, 134], [300, 142], [408, 134], [420, 200], [412, 290], [352, 306], [300, 308], [248, 306], [188, 290], [180, 200]], { f: SAIL, d: 12 });
  for (const y of [172, 260]) p.line([[183, y], [300, y + 9], [417, y]], { curve: true, s: '#e2c795', w: 2.2 });
  p.at(300, 220, { flip: on('emblem') }, () => {
    const C = '#d8403a';
    p.blob([[-42, 28], [-46, -8], [-24, -24], [8, -18], [22, -30], [46, -28], [54, -10], [40, 4], [30, 10], [34, 34], [22, 34], [14, 14], [-14, 14], [-22, 34], [-36, 34]], { f: C, w: 1.4, d: 0 });
    p.tube([[-40, -4], [-62, -18], [-58, -44], [-46, -42]], 8, C, { ow: 2 });
    p.poly([[24, -26], [24, -44], [36, -30]], { f: C, w: 1.4, d: 0 });
    p.poly([[42, -30], [54, -42], [53, -22]], { f: C, w: 1.4, d: 0 });
    p.dot(42, -14, 3, SAIL);
    p.rect(30, -18, 18, 3, { f: SAIL, s: false, d: 0 });
  });
  if (on('patch')) p.at(220, 276, { r: 0.12 }, () => {
    p.rect(-14, -13, 28, 26, { f: '#5fa8a0' });
    for (const k of [-9, 0, 9]) for (const j of [-13, 13]) p.line([[k, j - 4], [k, j + 4]], { w: 1.6 });
  });
  // mizzen sail
  p.rect(396, 172, 100, 7, { f: '#8f5630' });
  p.blob([[402, 178], [446, 182], [490, 178], [500, 230], [494, 284], [446, 294], [412, 286], [404, 240]], { f: on('mizzen') ? '#8fbf7a' : '#f2b84c', d: 9 });
  p.line([[403, 232], [446, 238], [499, 232]], { curve: true, s: '#2a1a2255', w: 2.2 });
  if (on('gull')) bird(p, 398, 123, { s: 1.2, c: '#eef2f2', breast: '#ffffff' });
  if (on('sock')) p.at(139, 258, { r: 0.1 }, () => {
    p.rect(-3, -9, 5, 9, { f: '#e0a860', d: 0, w: 1.1 });
    p.blob([[-8, -2], [6, -2], [6, 16], [16, 22], [13, 31], [-4, 29], [-9, 18]], { f: '#6fa84a', d: 2 });
    p.line([[-8, 5], [6, 5]], { s: '#fff3d0', w: 3 });
  });
}

const HULL_SHAPE = [[40, 372], [150, 396], [430, 396], [556, 338], [570, 360], [552, 440], [520, 520], [470, 566], [160, 566], [104, 520], [70, 446]];

function hull(p, on) {
  // bowsprit and figurehead at the left
  p.tube([[96, 392], [14, 340]], 9, '#8f5630', { straight: true });
  p.poly(HULL_SHAPE, { f: HULL, d: 12 });
  p.clip(p.polyPath(HULL_SHAPE), () => {
    for (const y of [420, 446, 472, 498, 524, 548]) p.line([[40, y], [300, y + 6], [570, y]], { curve: true, s: '#7d4522', w: 1.8 });
  });
  p.poly([[42, 380], [150, 404], [430, 404], [557, 347], [564, 362], [434, 420], [148, 420], [48, 396]], { f: '#3f6fa5', d: 3 });
  for (const x of [170, 210, 390, 428]) p.star(x, 412, 6, { f: '#f2c14e', w: 1 });
  // stern gallery rail
  p.rect(426, 360, 130, 9, { f: DECK });
  for (let i = 0; i < 7; i++) p.rect(432 + i * 18, 342, 5, 20, { f: '#f2c14e', w: 1.2, d: 1 });
  p.rect(424, 334, 134, 9, { f: DECK });
  p.rect(136, 388, 296, 9, { f: DECK });
  if (!on('anchor')) p.at(92, 452, {}, () => {
    p.line([[2, -44], [0, -24]], { w: 2.4 });
    p.ell(0, -20, 6, 6, { s: '#2a1a22', w: 6 });
    p.ell(0, -20, 6, 6, { s: '#9fb0b8', w: 3 });
    p.tube([[0, -14], [0, 22]], 5, '#9fb0b8', { straight: true });
    p.tube([[-13, -6], [13, -6]], 4, '#9fb0b8', { straight: true });
    p.tube([[-20, 8], [-12, 22], [0, 26], [12, 22], [20, 8]], 5, '#9fb0b8');
  });
}

function cabins(p, on) {
  // three rooms cut out of the hull, then the hold beneath them
  const room = (x, y, w, h, wall) => {
    p.rect(x - 5, y - 5, w + 10, h + 10, { f: '#6b3a1e', r: 8 });
    p.rect(x, y, w, h, { f: wall, r: 5, d: 4 });
    p.rect(x, y + h - 9, w, 9, { f: DECK, d: 0 });
  };
  room(140, 430, 112, 62, '#d9b27a');
  room(264, 430, 112, 62, '#c9785a');
  room(388, 430, 118, 62, '#7fa5a0');
  room(176, 506, 270, 46, '#8a5f4a');
  // bunks: one sleeper
  p.line([[148, 446], [160, 462]], { w: 2 });
  p.line([[244, 446], [232, 462]], { w: 2 });
  p.blob([[158, 460], [196, 476], [234, 460], [226, 482], [196, 488], [166, 482]], { f: '#5f8fb5' });
  if (!on('pillow')) p.blob([[160, 458], [172, 450], [188, 456], [184, 468], [166, 468]], { f: '#fff9ea', d: 1 });
  p.at(181, 462, { r: -0.35, s: 0.42 }, () => {
    p.poly([[-22, -8], [-20, -32], [-4, -20]], { f: '#d9a04c' });
    p.poly([[22, -8], [20, -32], [4, -20]], { f: '#d9a04c' });
    p.ell(0, 0, 26, 24, { f: '#d9a04c' });
    for (const k of [-1, 1]) p.line([[k * 11 - 5, -2], [k * 11, 2], [k * 11 + 5, -2]], { curve: true, w: 2.6 });
    p.ell(0, 8, 3.4, 2.6, { f: '#2a1a22', d: 0 });
  });
  p.text('z', 204, 448, 13, { f: '#6b3a1e' });
  p.text('z', 214, 441, 10, { f: '#6b3a1e' });
  // galley: stove, pot, table
  p.rect(270, 456, 30, 28, { f: '#4a4a58' });
  p.rect(275, 466, 20, 11, { f: '#ffb84d', d: 0, w: 1.3 });
  p.blob([[273, 446], [299, 446], [297, 457], [275, 457]], { f: on('stove') ? '#5fa35a' : '#c8403a', d: 2 });
  for (const k of [0, 8]) p.line([[282 + k, 443], [285 + k, 437], [281 + k, 432]], { curve: true, s: '#fff6e4', w: 2 });
  p.rect(328, 464, 42, 6, { f: DECK });
  for (const x of [332, 362]) p.rect(x, 470, 5, 14, { f: DECK, d: 0 });
  const citrus = on('fruit') ? '#8fc04a' : '#f29a2e';
  for (const [x, y] of [[340, 458], [352, 458], [346, 449]]) p.ell(x, y, 6.6, 6.4, { f: citrus, d: 1.4, hatch: false });
  // captain's cabin: chart, desk, lantern
  p.at(422, 450, { flip: on('map') }, () => {
    p.rect(-22, -14, 44, 28, { f: '#f7e6b4', d: 1 });
    p.blob([[-14, -2], [-8, -9], [0, -5], [-2, 4], [-10, 6]], { f: '#8fbf63', d: 0, w: 1 });
    for (const [x, y] of [[4, 4], [8, 1], [11, -3]]) p.dot(x, y, 1.1);
    p.line([[12, -10], [18, -5]], { w: 1.9, s: '#c8403a' });
    p.line([[18, -10], [12, -5]], { w: 1.9, s: '#c8403a' });
  });
  lantern(p, 458, 440, { s: 0.6, c: '#8b3f57' });
  p.rect(462, 468, 40, 16, { f: '#8f5630' });
  p.ell(482, 459, 13, 10, { f: '#f2c14e' });
  p.ell(482, 459, 9, 7, { f: '#fff6dc', d: 0, w: 1 });
  p.line(on('wheel') ? [[476, 456], [488, 462]] : [[476, 462], [488, 456]], { w: 2.4, s: '#c8403a' });
  // hold: barrels, chest, jars of marmalade
  const barrel = (x) => {
    p.blob([[x - 12, 514], [x + 12, 514], [x + 15, 529], [x + 12, 544], [x - 12, 544], [x - 15, 529]], { f: '#c9844a' });
    for (const y of [521, 537]) p.line([[x - 14, y], [x + 14, y]], { w: 2.6, s: '#5a5a66' });
  };
  barrel(198);
  if (!on('barrel')) barrel(230);
  barrel(262);
  for (let i = 0; i < 5; i++) {
    p.rect(288 + i * 15, 522, 12, 21, { f: '#f29a2e', r: 3, w: 1.3 });
    p.rect(287 + i * 15, 518, 14, 6, { f: '#fbeccb', w: 1.2, d: 0 });
  }
  p.rect(388, 522, 46, 22, { f: '#8b4a2a' });
  p.blob([[386, 524], [390, 510], [411, 505], [432, 510], [436, 524]], { f: '#a5602f' });
  p.rect(406, 520, 10, 10, { f: '#f2c14e', d: 0, w: 1.2 });
  if (on('rat')) p.at(374, 545, { s: 0.34 }, () => folk(p, 0, 0, { sp: 'mouse', fur: '#cfc4c0', coat: '#e0627a' }));
}

function crew(p, on) {
  // the captain at the wheel, on the poop deck
  const coat = on('captain') ? '#3f8a6a' : '#c8302f';
  p.line([[462, 334], [462, 306]], { w: 6 });
  folk(p, 500, 336, { sp: 'cat', s: 0.98, fur: '#e08a3c', coat, buttons: '#f2c14e', left: 'out', right: 'hip', hat: undefined, boots: '#2c2438', trousers: '#fbeccb', belt: '#f2c14e' });
  p.at(500, 336, { s: 0.98 }, () => {
    p.blob([[-36, -88], [-24, -108], [0, -98], [24, -108], [36, -88], [14, -86], [0, -82], [-14, -86]], { f: '#2c2438' });
    p.star(0, -93, 6.5, { f: '#f2c14e', w: 1 });
    p.poly([[4, -83], [17, -84], [15, -72], [6, -72]], { f: '#2c2438', d: 0 });
  });
  p.at(456, 300, {}, () => {
    for (let i = 0; i < 8; i++) p.line([[0, 0], [Math.cos(i * 0.785) * 25, Math.sin(i * 0.785) * 25]], { w: 4.4, s: '#6b3a1e' });
    p.ell(0, 0, 17, 17, { s: '#2a1a22', w: 8 });
    p.ell(0, 0, 17, 17, { s: '#d99a55', w: 5 });
    p.ell(0, 0, 5, 5, { f: '#f2c14e' });
  });
  // the cannon
  p.at(186, 388, { flip: on('cannon') }, () => {
    p.poly([[-32, -22], [18, -27], [22, -8], [-32, -9]], { f: '#4a4a58' });
    p.ell(-33, -15.5, 5, 8, { f: '#2c2438' });
    p.ell(20, -17, 7, 11, { f: '#4a4a58' });
    p.poly([[-12, -8], [24, -8], [28, 2], [-16, 2]], { f: '#b5703c' });
    for (const x of [-9, 19]) p.ell(x, 1, 8, 8, { f: '#f2c14e' });
  });
  // the bosun with the tea, and a cook's mate swabbing
  folk(p, 246, 390, { sp: 'badger', s: 0.8, coat: '#f2c14e', stripes: '#3f6fa5', right: 'out', left: 'hip', boots: '#4b3040', hold: (q, x, y) => {
    q.ell(x + 5, y - 5, 17, 4, { f: '#e8eef0' });
    teapot(q, x + 5, y - 7, 0.44, '#5fa8a0');
  } });
  folk(p, 364, 390, { sp: 'frog', s: 0.8, coat: '#5fa8a0', left: 'hold', scarf: '#d8403a', holdL: (q, x, y) => {
    q.line([[x + 8, y - 34], [x - 22, y + 32]], { w: 6, s: '#2a1a22' });
    q.line([[x + 8, y - 34], [x - 22, y + 32]], { w: 3.4, s: '#e0a860' });
    for (const k of [-9, -3, 3, 9]) q.line([[x - 22, y + 28], [x - 22 + k, y + 42]], { w: 4, s: '#eef2f2' });
  } });
}

function nearSea(p, on) {
  const wave = (y, amp, c, seed) => {
    const pts = [[-20, 660]];
    for (let i = 0; i <= 15; i++) pts.push([i * 42 - 16, y + (i % 2 ? amp : -amp) + hash(i, seed) * 5]);
    pts.push([620, 660]);
    p.blob(pts, { f: c, d: 5, hatch: false, s: '#1d4f72' });
  };
  wave(556, 7, '#2f86ac', 1);
  if (!on('dolphin')) p.at(64, 566, { r: -0.2 }, () => {
    p.blob([[-44, 26], [-34, -4], [-8, -24], [18, -24], [34, -10], [50, -4], [34, 4], [14, 2], [-6, 12], [-20, 32]], { f: '#7f9fc4' });
    p.blob([[34, 3], [14, 1], [-6, 11], [-16, 28], [-8, 26], [6, 12], [24, 8]], { f: '#e6eef2', s: false, d: 0 });
    p.poly([[-8, -22], [-16, -42], [10, -26]], { f: '#6a8ab0' });
    p.dot(26, -11, 2.6);
    p.line([[48, -3], [36, -2], [31, -5]], { curve: true, w: 1.4 });
  });
  p.at(520, 578, { flip: on('shark') }, () => {
    p.blob([[-48, 26], [-44, 2], [-18, -14], [14, -12], [40, 4], [50, 26]], { f: '#8795a8' });
    p.poly([[-4, -12], [12, -40], [22, -8]], { f: '#76849a' });
    p.ell(-26, 0, 5.4, 5.4, { f: '#fff', d: 0, w: 1.3 });
    p.dot(-27, 0, 2.6);
    p.poly([[-45, 10], [-38, 17], [-32, 10], [-25, 17], [-18, 10], [-12, 17], [-9, 11]], { f: '#fff', d: 0, w: 1.4 });
  });
  wave(592, 7, '#2a749c', 2);
  if (on('bottle')) p.at(300, 596, { r: 0.4 }, () => {
    p.rect(-24, -9, 34, 18, { f: '#bfe6cc', r: 7 });
    p.rect(9, -5, 13, 10, { f: '#bfe6cc', d: 0 });
    p.rect(21, -5, 6, 10, { f: '#b5703c', d: 0 });
    p.rect(-17, -5, 19, 10, { f: '#fdf1d0', d: 0, w: 1.1 });
  });
  wave(622, 7, '#235f88', 3);
  for (const [x, y] of [[150, 578], [396, 582], [232, 612], [450, 616], [80, 632], [340, 636]]) p.line([[x - 14, y], [x, y - 5], [x + 14, y]], { curve: true, s: '#d8f3f4', w: 2.4 });
}
