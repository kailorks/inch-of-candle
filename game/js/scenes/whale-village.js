// Lot: "The Village on the Whale". It rains upward there about once an hour.
import { darker } from '../pen.js';
import { folk } from '../folk.js';
import { bird, lantern } from '../props.js';

const WHALE = '#4a6fa0';

export default {
  id: 'whale-village',
  title: 'The Village on the Whale',
  by: 'Morwenna Pilchard',
  slips: [
    { id: 'bell', kind: 'taken', tier: 2, name: 'the bell in the tower' },
    { id: 'barrel', kind: 'taken', tier: 2, name: 'the barrel adrift' },
    { id: 'tree', kind: 'taken', tier: 1, name: 'the round tree' },
    { id: 'lamp', kind: 'taken', tier: 2, name: 'the lamp on the green' },
    { id: 'barnacle', kind: 'taken', tier: 3, name: "a barnacle on the whale's chin" },
    { id: 'gull', kind: 'added', tier: 2, name: 'a gull on the green roof' },
    { id: 'flyfish', kind: 'added', tier: 1, name: 'a flying fish' },
    { id: 'sock', kind: 'added', tier: 3, name: 'a sock on the washing line' },
    { id: 'starfish', kind: 'added', tier: 2, name: "a starfish on the whale's side" },
    { id: 'buoy', kind: 'added', tier: 1, name: 'a buoy on the waves' },
    { id: 'roof', kind: 'dyed', tier: 1, name: 'the tallest roof' },
    { id: 'shirt', kind: 'dyed', tier: 2, name: 'a shirt on the line' },
    { id: 'frontdoor', kind: 'dyed', tier: 3, name: 'a front door' },
    { id: 'hull', kind: 'dyed', tier: 2, name: 'the post boat' },
    { id: 'awning', kind: 'dyed', tier: 2, name: 'the fish shop awning' },
    { id: 'vane', kind: 'turned', tier: 3, name: 'the ship on the weather vane' },
    { id: 'angler', kind: 'turned', tier: 1, name: 'the fox with the fishing rod' },
    { id: 'squid', kind: 'turned', tier: 2, name: 'the squid below' },
    { id: 'goat', kind: 'turned', tier: 2, name: 'the goat on the green' },
    { id: 'sign', kind: 'turned', tier: 3, name: 'the sign of the fish shop' },
  ],
  draw(p, on) {
    sky(p, on);
    farSea(p);
    whale(p, on);
    spout(p);
    houses(p, on);
    green(p, on);
    nearSea(p, on);
  },
};

function sky(p, on) {
  p.wash(0, 0, 600, 400, [[0, '#f2b48a'], [0.4, '#f7dca6'], [1, '#bfe0d4']]);
  p.glow(84, 84, 130, '#fff3c0', 0.9);
  p.ell(84, 84, 32, 32, { f: '#ffd65e', hatch: false });
  for (let i = 0; i < 12; i++) {
    const [a, b, far] = [Math.cos(i * 0.5236), Math.sin(i * 0.5236), i % 2 ? 52 : 60];
    p.line([[84 + a * 42, 84 + b * 42], [84 + a * far, 84 + b * far]], { w: 3.4, s: '#e8a33a' });
  }
  for (const [x, y, s] of [[260, 50, 0.8], [566, 60, 0.7]]) p.at(x, y, { s }, () => p.blob([[-56, 10], [-40, -8], [-18, -10], [-4, -26], [24, -18], [44, -6], [60, 10], [0, 14]], { f: '#fff7ea', w: 1.4, hatch: false }));
  if (on('flyfish')) p.at(50, 226, { r: -0.35, s: 1.15 }, () => {
    p.poly([[-24, 0], [-42, -12], [-36, 0], [-42, 12]], { f: '#4f8fa8' });
    p.blob([[-28, 0], [-6, -10], [18, -6], [28, 2], [14, 9], [-8, 8]], { f: '#6fb5c4' });
    p.blob([[-4, -6], [-20, -34], [0, -28], [10, -6]], { f: '#dff3ee' });
    p.dot(19, -1, 2.4);
  });
}

/** The spout doubles as the fountain in the village square. */
function spout(p) {
  p.ell(464, 374, 40, 11, { f: '#c9b49a' });
  p.ell(464, 371, 29, 7, { f: '#d8f2f0', d: 0 });
  for (const x of [-46, 46, -24, 24]) p.taper([[464, 372], [464 + x * 0.2, 200], [464 + x * 0.8, 112 + Math.abs(x) * 0.5], [464 + x * 1.7, 156 + Math.abs(x) * 0.6]], 22, 9, { f: '#d8f2f0', w: 1.8 });
  for (const [x, y, r] of [[376, 222, 6], [390, 200, 5], [552, 222, 6], [540, 198, 5], [442, 92, 6], [490, 88, 5], [465, 72, 7]]) p.ell(x, y, r, r * 1.25, { f: '#d8f2f0', w: 1.5, d: 1 });
}

function farSea(p) {
  p.wash(0, 372, 600, 270, [[0, '#4fa3a8'], [0.4, '#2f7f95'], [1, '#1f4f70']]);
  p.line([[0, 372], [600, 372]], { w: 1.6 });
  for (const [x, y] of [[4, 392], [572, 384], [560, 404]]) p.line([[x, y], [x + 12, y - 4], [x + 24, y]], { curve: true, s: '#d6f0e6', w: 2 });
}

function whale(p, on) {
  p.taper([[520, 430], [562, 390], [566, 336], [556, 296]], 60, 20, { f: WHALE });
  p.blob([[556, 304], [520, 292], [498, 262], [528, 266], [554, 282], [572, 260], [600, 254], [588, 286]], { f: WHALE });
  const side = [[12, 440], [14, 396], [44, 366], [120, 350], [230, 340], [350, 340], [460, 352], [548, 394], [556, 450], [490, 514], [370, 548], [210, 552], [80, 530], [26, 490]];
  p.blob(side, { f: WHALE });
  p.clip(p.curvePath(side), () => {
    p.blob([[-10, 474], [90, 486], [230, 506], [390, 500], [560, 450], [560, 600], [-10, 600]], { f: '#dfe8e2', w: 1.8 });
    for (let i = 0; i < 9; i++) p.line([[40 + i * 36, 492 + Math.sin(i * 0.35) * 14], [60 + i * 34, 560]], { w: 1.6, s: '#93a9b4' });
    p.blob([[-10, 300], [600, 300], [600, 380], [510, 392], [420, 380], [330, 376], [220, 376], [120, 386], [50, 398], [-10, 414]], { f: '#7fae5a' });
    p.dabs(60, 358, 450, 16, 34, (x, y) => p.line([[x, y + 6], [x + 2, y - 2]], { w: 1.4, s: '#4f7f3f' }), 5);
  });
  p.line([[24, 470], [80, 478], [128, 466], [148, 446]], { curve: true, w: 3.4 });
  p.ell(160, 428, 16, 17, { f: '#fff8e4' });
  p.dot(157, 429, 8.4);
  p.dot(160, 425, 2.8, '#fff');
  p.line([[144, 406], [160, 402], [176, 408]], { curve: true, w: 4, s: darker(WHALE, 0.4) });
  p.ell(122, 452, 13, 7, { f: '#e98a8a', s: false, d: 0 });
  for (const [x, y, r, id] of [[400, 434, 7], [416, 442, 9], [436, 432, 6], [78, 432, 7], [52, 440, 11, 'barnacle']]) {
    if (id && on(id)) continue;
    p.ell(x, y, r, r * 0.9, { f: '#e9dcc4', w: 1.4 });
    p.dot(x, y, r * 0.4, '#7a6a70');
  }
  p.blob([[236, 470], [290, 462], [330, 486], [350, 548], [300, 534], [250, 504]], { f: darker(WHALE, 0.12) });
  if (on('starfish')) {
    p.star(356, 432, 20, { f: '#f2913c', d: 2, w: 1.8 }, 5, 0.42, -1.1);
    p.dot(356, 432, 2.4, '#a8552a');
  }
}

function house(p, x, y, w, h, wall, roof, o = {}) {
  p.rect(x, y - h, w, h, { f: wall });
  const rh = o.rh || w * 0.62;
  p.poly([[x - 6, y - h + 3], [x + w / 2, y - h - rh], [x + w + 6, y - h + 3]], { f: roof });
  for (const [a, b] of [[0.1, 0.2], [0.24, 0.48]]) p.line([[x + w * a, y - h - rh * b + 4], [x + w * (1 - a), y - h - rh * b + 4]], { w: 1.2, s: darker(roof, 0.35) });
  if (o.door) {
    p.rect(x + w * 0.5 - 9, y - 29, 18, 29, { f: o.door, r: 6 });
    p.dot(x + w * 0.5 + 5, y - 14, 1.6, '#ffd65e');
  }
  for (const [wx, wy] of o.win || []) {
    p.rect(x + wx, y - wy, 13, 15, { f: '#ffe39a', w: 1.5, d: 0 });
    p.line([[x + wx + 6.5, y - wy], [x + wx + 6.5, y - wy + 15]], { w: 1.2 });
  }
}

function houses(p, on) {
  house(p, 48, 378, 56, 66, '#f2d9b0', '#6f9a6a', { door: '#8b3f57', win: [[6, 56], [37, 56]] });
  if (on('gull')) bird(p, 78, 270, { s: 1.2, c: '#f7f3ea', breast: '#ffffff' });
  p.rect(160, 214, 12, 34, { f: '#a56a4a' });
  house(p, 122, 372, 58, 100, '#e9a58a', '#4f7f9a', { door: on('frontdoor') ? '#f2c14e' : '#3f5f4a', win: [[8, 88], [37, 88], [8, 58], [37, 58]] });
  // the town hall with its bell
  house(p, 196, 362, 66, 138, '#f7ead0', on('roof') ? '#7a5aa0' : '#c8483a', { rh: 64, door: '#4f7f9a', win: [[8, 90], [45, 90], [6, 56], [47, 56]] });
  p.ell(229, 246, 15, 15, { f: '#5b4a5a', w: 1.8 });
  if (!on('bell')) {
    p.blob([[219, 252], [222, 240], [229, 235], [236, 240], [239, 252]], { f: '#e3b04f', d: 1, w: 1.5 });
    p.dot(229, 255, 2.8, '#e3b04f');
  }
  p.line([[229, 160], [229, 136]], { w: 2.6 });
  p.at(229, 132, { flip: on('vane') }, () => {
    p.blob([[-22, -6], [22, -6], [13, 5], [-13, 5]], { f: '#8b4a35', d: 1 });
    p.poly([[-2, -8], [-2, -34], [19, -10]], { f: '#fdf4dc', d: 0, w: 1.4 });
  });
  // the fish shop
  house(p, 274, 362, 76, 76, '#bfd6c4', '#8a5a6a', { rh: 42 });
  p.rect(282, 320, 34, 26, { f: '#ffe9b0', d: 0 });
  for (const [x, c] of [[289, '#6f9fb8'], [299, '#e98a7a'], [309, '#6f9fb8']]) p.ell(x, 335, 4, 8, { f: c, d: 0, w: 1.1 });
  p.rect(323, 320, 19, 42, { f: '#6b402c', r: 4 });
  const awn = on('awning') ? '#e3a83c' : '#d4513a';
  for (let i = 0; i < 6; i++) p.blob([[273 + i * 13, 298], [286 + i * 13, 298], [287 + i * 13, 313], [280 + i * 13, 318], [273 + i * 13, 313]], { f: i % 2 ? '#fdf4dc' : awn, d: 1, w: 1.4, hatch: false });
  p.line([[350, 290], [382, 290]], { w: 3 });
  p.at(370, 306, { flip: on('sign') }, () => {
    for (const x of [-8, 8]) p.line([[x, -15], [x, -7]], { w: 1.4 });
    p.poly([[10, 0], [23, -10], [21, 9]], { f: '#e3b04f', d: 0 });
    p.blob([[-20, 0], [-4, -10], [14, 0], [-4, 10]], { f: '#e3b04f', d: 1 });
    p.dot(-11, -2, 1.8);
  });
}

function green(p, on) {
  // washing strung in front of the houses
  for (const x of [34, 208]) p.rect(x - 2.5, 318, 5, 66, { f: '#8b5a3c', d: 1 });
  p.line([[34, 320], [120, 334], [208, 320]], { curve: true, w: 1.6 });
  for (const [x, y, c] of [[62, 328, '#5f8fb5'], [98, 333, on('shirt') ? '#f2c14e' : '#e98aa0'], [172, 329, '#fdf4dc']]) p.poly([[x - 11, y], [x - 4, y - 2], [x + 4, y - 2], [x + 11, y], [x + 15, y + 10], [x + 8, y + 12], [x + 8, y + 28], [x - 8, y + 28], [x - 8, y + 12], [x - 15, y + 10]], { f: c, d: 1, w: 1.5 });
  if (on('sock')) p.blob([[130, 333], [139, 333], [140, 352], [150, 358], [147, 366], [133, 361]], { f: '#c8483a', d: 1, w: 1.5 });
  if (!on('tree')) {
    p.tube([[404, 376], [404, 344]], 8, '#7a4a30', { straight: true });
    p.ell(404, 318, 28, 30, { f: '#5f9a4f' });
    for (const [x, y] of [[392, 312], [412, 326], [414, 304], [398, 332]]) p.ell(x, y, 4.4, 4.4, { f: '#e5694f', d: 0, w: 1.2 });
  }
  p.at(362, 392, { s: 0.95, flip: on('goat') }, () => {
    for (const x of [-14, -6, 8, 15]) p.line([[x, -8], [x, 8]], { w: 3.4 });
    p.blob([[-20, -22], [14, -24], [22, -12], [16, -4], [-18, -4]], { f: '#fbf4e4' });
    p.poly([[18, -20], [28, -28], [22, -12]], { f: '#fbf4e4', d: 0 });
    p.blob([[-34, -32], [-22, -36], [-15, -28], [-20, -18], [-32, -20]], { f: '#fbf4e4' });
    p.line([[-22, -36], [-16, -50], [-8, -50]], { curve: true, w: 3 });
    p.poly([[-31, -20], [-27, -8], [-23, -20]], { f: '#e0d6c0', d: 0, w: 1.2 });
    p.dot(-27, -29, 2);
  });
  folk(p, 514, 398, { sp: 'frog', s: 0.54, coat: '#e3b04f', right: 'out' });
  folk(p, 258, 400, { sp: 'otter', s: 0.56, coat: '#c8483a', left: 'up' });
  if (!on('lamp')) {
    p.rect(308, 372, 5, 30, { f: '#4b3040', d: 0 });
    lantern(p, 310.5, 350, { s: 1, c: '#4b3040', glow: 34 });
  }
}

function wave(p, y, c, k) {
  const pts = [[-30, 660]];
  for (let i = 0; i <= 16; i++) pts.push([-30 + i * 42, y + (i % 2 ? k : -k)]);
  pts.push([642, 660]);
  p.blob(pts, { f: c, d: 4, hatch: false });
}

function nearSea(p, on) {
  wave(p, 530, '#3f8fa4', 7);
  // the post boat
  folk(p, 462, 556, { sp: 'badger', s: 0.66, coat: '#33507a', hat: 'cap', hatC: '#c8483a', left: 'out', right: 'down' });
  p.line([[440, 528], [400, 576]], { w: 6.4 });
  p.line([[440, 528], [400, 576]], { w: 3.6, s: '#c98f5a' });
  p.rect(490, 518, 28, 21, { f: '#fdf4dc', d: 1 });
  p.line([[490, 518], [504, 530], [518, 518]], { w: 1.4 });
  p.blob([[410, 534], [432, 542], [506, 542], [532, 530], [516, 568], [428, 568]], { f: on('hull') ? '#6fa85a' : '#e5894f' });
  p.line([[418, 544], [468, 551], [522, 542]], { curve: true, w: 3, s: '#fdf4dc' });
  // the jetty
  for (const x of [18, 62, 106]) p.rect(x, 548, 9, 60, { f: '#6b402c' });
  p.rect(-6, 540, 136, 12, { f: '#a5673f' });
  for (const x of [20, 46, 72, 98]) p.line([[x, 541], [x, 551]], { w: 1.2 });
  p.at(64, 542, { flip: on('angler') }, () => {
    p.line([[24, -44], [62, -84]], { w: 3.2 });
    p.line([[62, -84], [66, -50], [64, -26]], { curve: true, w: 1.4 });
    p.ell(64, -22, 4, 5, { f: '#e5483a', d: 0, w: 1.2 });
    folk(p, 0, 0, { sp: 'fox', s: 0.66, coat: '#f2c14e', hat: 'straw', hatC: '#e7c86a', band: '#c8483a', left: 'down', right: 'up' });
  });
  wave(p, 586, '#2f7590', 7);
  if (!on('barrel')) {
    p.blob([[146, 602], [142, 582], [146, 562], [178, 562], [182, 582], [178, 602]], { f: '#b5703c' });
    for (const y of [570, 594]) p.line([[144, y], [180, y]], { w: 3.4, s: '#5d6a74' });
  }
  if (on('buoy')) p.at(312, 596, { r: 0.12 }, () => {
    p.poly([[-17, 6], [-9, -26], [9, -26], [17, 6]], { f: '#e5483a' });
    p.poly([[-14, -6], [-11, -16], [11, -16], [14, -6]], { f: '#fdf4dc', d: 0, w: 1.3 });
    p.ell(0, -33, 7, 7, { f: '#ffd65e' });
  });
  wave(p, 620, '#26607f', 6);
  p.at(238, 606, { r: 0.5, flip: on('squid') }, () => {
    for (const k of [-12, -4, 4, 12]) p.taper([[k, 6], [k * 1.5 + 2, 20], [k * 1.2 + 10, 32]], 6, 2, { f: '#e98aa0', w: 1.4 });
    p.blob([[-16, 8], [-17, -14], [0, -42], [17, -14], [16, 8], [0, 13]], { f: '#e98aa0' });
    for (const k of [-1, 1]) {
      p.ell(k * 7, 0, 5, 5, { f: '#fff8e4', d: 0, w: 1.2 });
      p.dot(k * 7 + 1, 0, 2.3);
    }
  });
  for (const [x, y] of [[360, 632], [70, 630], [540, 624], [420, 610]]) p.line([[x, y], [x + 16, y - 5], [x + 32, y]], { curve: true, s: '#bfe6e0', w: 2.2 });
}
