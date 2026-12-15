// Lot: "Morning in the Glasshouse". Iron ribs, tropical leaves, a pond and its gardeners.
import { lighter, hash } from '../pen.js';
import { folk } from '../folk.js';
import { pot, leaf, flower, butterfly, bird, mushroom } from '../props.js';

const IRON = '#3f7f78';

export default {
  id: 'glasshouse',
  title: 'Morning in the Glasshouse',
  by: 'Bruno Applegarth',
  slips: [
    { id: 'parrot', kind: 'taken', tier: 1, name: 'the parrot on its ring' },
    { id: 'cactusflower', kind: 'taken', tier: 2, name: 'the flower on the round cactus' },
    { id: 'ladybird', kind: 'taken', tier: 3, name: 'the ladybird on the big leaf' },
    { id: 'drops', kind: 'taken', tier: 2, name: 'the water from the can' },
    { id: 'waterlily', kind: 'taken', tier: 2, name: 'a water lily' },
    { id: 'dragonfly', kind: 'added', tier: 2, name: 'a dragonfly over the pond' },
    { id: 'toadstool', kind: 'added', tier: 1, name: 'a toadstool on the path' },
    { id: 'pear', kind: 'added', tier: 3, name: 'a third pear on the tree' },
    { id: 'crown', kind: 'added', tier: 1, name: 'a crown for the frog' },
    { id: 'trowel', kind: 'added', tier: 2, name: 'a trowel in the blue pot' },
    { id: 'butterfly', kind: 'dyed', tier: 2, name: 'the orange butterfly' },
    { id: 'can', kind: 'dyed', tier: 1, name: 'the watering can' },
    { id: 'koi', kind: 'dyed', tier: 2, name: 'the smaller koi' },
    { id: 'ribbon', kind: 'dyed', tier: 3, name: "the ribbon on the hare's hat" },
    { id: 'orchid', kind: 'dyed', tier: 1, name: 'the hanging orchid' },
    { id: 'dial', kind: 'turned', tier: 3, name: 'the needle of the heat dial' },
    { id: 'snail', kind: 'turned', tier: 2, name: 'the snail on the bench' },
    { id: 'carrots', kind: 'turned', tier: 2, name: "the carrots in the mole's barrow" },
    { id: 'lilypad', kind: 'turned', tier: 3, name: 'the notch in a lily pad' },
    { id: 'bluebird', kind: 'turned', tier: 1, name: 'the bluebird on the rafter' },
  ],
  draw(p, on) {
    garden(p);
    ironwork(p, on);
    hanging(p, on);
    benchLeft(p, on);
    benchRight(p, on);
    pathTiles(p);
    pond(p, on);
    gardeners(p, on);
    flutter(p, on);
  },
};

function garden(p) {
  p.wash(0, 0, 600, 460, [[0, '#bfe3d8'], [0.5, '#e9f0c9'], [1, '#f8e7ae']]);
  p.glow(300, 168, 220, '#fff7c9', 0.95);
  for (let i = 0; i < 12; i++) {
    const r = 34 + hash(i, 3) * 22;
    p.ell(i * 55 - 10, 372 - hash(i, 7) * 44, r, r * 1.2, { f: i % 2 ? '#a9cf9c' : '#93c191', s: '#6f9f7c', w: 1.1, d: 6, hatch: false });
  }
}

function lowWall(p) {
  p.rect(-10, 440, 620, 80, { f: '#c98a6a', d: 0 });
  for (let r = 0; r < 4; r++) for (let k = 0; k < 18; k++) p.rect(k * 36 - 14 + (r % 2) * 18, 444 + r * 18, 33, 15, { f: hash(k, r) > 0.6 ? '#d99c7a' : hash(k, r) < 0.2 ? '#b5755a' : '#c98a6a', w: 1, s: '#9a6048', d: 1.5, hatch: false });
}

function ironwork(p, on) {
  const arch = (r, w) => {
    const pts = [];
    for (let i = 0; i <= 16; i++) pts.push([300 - Math.cos((i / 16) * Math.PI) * r * 1.02, 300 - Math.sin((i / 16) * Math.PI) * r * 0.92]);
    p.tube(pts, w, IRON);
  };
  arch(318, 9);
  arch(206, 6);
  arch(94, 6);
  for (let i = 1; i < 8; i++) {
    const t = (i / 8) * Math.PI;
    p.tube([[300 - Math.cos(t) * 96, 300 - Math.sin(t) * 86], [300 - Math.cos(t) * 322, 300 - Math.sin(t) * 292]], 4.4, IRON, { straight: true });
  }
  for (const x of [110, 206, 394, 490]) p.tube([[x, 300], [x, 440]], 5, IRON, { straight: true });
  lowWall(p);
  p.tube([[-10, 440], [610, 440]], 7, IRON, { straight: true });
  p.tube([[-10, 372], [610, 372]], 4, IRON, { straight: true });
  p.tube([[-10, 300], [610, 300]], 9, IRON, { straight: true });
  // the heat dial
  p.star(300, 262, 34, { f: '#f2c14e', d: 3 }, 12, 0.72);
  p.ell(300, 262, 21, 21, { f: '#d9a441' });
  p.ell(300, 262, 16, 16, { f: '#fdf6df', d: 1, w: 1.2 });
  p.line([[289, 266], [300, 251], [311, 266]], { curve: true, s: '#e5694f', w: 2.4 });
  p.at(300, 264, { r: on('dial') ? 0.95 : -0.75 }, () => p.line([[0, 2], [0, -13]], { w: 2.6 }));
  bird(p, 206, 288, { s: 1.2, c: '#4f7fc0', breast: '#f4d9a0', flip: on('bluebird'), sing: true });
}

function basket(p, x, y, draw) {
  for (const k of [-20, 0, 20]) p.line([[x, y - 74], [x + k, y]], { w: 1.3 });
  draw();
  p.blob([[x - 25, y - 2], [x + 25, y - 2], [x + 16, y + 20], [x, y + 25], [x - 16, y + 20]], { f: '#b9824f' });
  for (const k of [-10, 0, 10]) p.line([[x + k * 1.7, y], [x + k, y + 22]], { w: 1 });
}

function hanging(p, on) {
  basket(p, 92, 136, () => {
    for (let i = -3; i <= 3; i++) leaf(p, 92, 138, 40, 13, -Math.PI / 2 + i * 0.5, i % 2 ? '#5d9a54' : '#7fb861');
  });
  for (let i = 0; i < 5; i++) {
    const x = 72 + i * 10;
    p.line([[x, 152], [x + (i - 2) * 3, 178 + (i % 2) * 14]], { curve: true, w: 2.4, s: '#4c8558' });
    p.ell(x + (i - 2) * 3, 180 + (i % 2) * 14, 4.4, 4.4, { f: '#e98aa8', w: 1, d: 1 });
  }
  const petals = on('orchid') ? '#f2a23c' : '#b565c0';
  basket(p, 508, 136, () => {
    for (let i = -2; i <= 2; i++) leaf(p, 508, 138, 36, 11, -Math.PI / 2 + i * 0.72, '#4c8558');
    for (const [a, b] of [[488, 98], [508, 84], [530, 100]]) {
      p.line([[508, 136], [a, b]], { w: 2, s: '#4c8558' });
      flower(p, a, b, 17, petals, { n: 5, eye: '#fdf6df' });
    }
  });
  p.line([[396, 50], [396, 108]], { w: 1.6 });
  p.ell(396, 142, 32, 35, { s: '#2a1a22', w: 6 });
  p.ell(396, 142, 32, 35, { s: '#d9a441', w: 3 });
  if (!on('parrot')) parrot(p, 396, 176);
}

function parrot(p, x, y) {
  p.at(x, y, {}, () => {
    p.poly([[-5, -6], [9, -6], [8, 36], [0, 46], [-5, 34]], { f: '#3f7fb5' });
    p.blob([[-13, -8], [-15, -32], [-6, -54], [10, -54], [16, -38], [14, -12], [2, 2]], { f: '#e0503f' });
    p.blob([[2, -34], [15, -30], [13, -8], [4, -4]], { f: '#f2c14e', d: 2 });
    p.blob([[5, -20], [14, -18], [12, -2], [5, 0]], { f: '#3f7fb5', d: 1 });
    p.ell(-4, -46, 7, 7, { f: '#fdf6df', d: 0, w: 1.1 });
    p.dot(-5, -46, 2.2);
    p.blob([[-11, -50], [-21, -44], [-17, -35], [-10, -41]], { f: '#3c3350', d: 1 });
    p.line([[-5, 0], [-5, 5]], { w: 3 });
    p.line([[5, 0], [5, 5]], { w: 3 });
  });
}

function bench(p, x, w) {
  for (const k of [x + 10, x + w - 18]) p.rect(k, 440, 9, 76, { f: '#8a5638' });
  p.rect(x, 474, w, 8, { f: '#a5703f' });
  p.rect(x - 4, 430, w + 8, 14, { f: '#c98f5a' });
}

function benchLeft(p, on) {
  for (const [r, l] of [[-2.6, 120], [-2.1, 136], [-1.62, 144], [-1.15, 132], [-0.65, 108]]) leaf(p, 62, 372, l, 38, r, r > -1.7 ? '#5d9a54' : '#74b05c');
  p.tube([[62, 430], [60, 376]], 12, '#8fae5a');
  if (!on('ladybird')) {
    p.ell(104, 290, 8, 7, { f: '#e0503f', d: 1, w: 1.3 });
    p.line([[104, 283], [104, 297]], { w: 1.2 });
    for (const [a, b] of [[100, 288], [108, 291], [101, 293]]) p.dot(a, b, 1.5);
    p.dot(96, 290, 2.8);
  }
  bench(p, -8, 200);
  pot(p, 62, 430, 56, 34, '#c9744a');
  // a round cactus with a flower on top
  pot(p, 130, 430, 44, 24, '#e0b088');
  p.ell(130, 384, 25, 25, { f: '#6aa870' });
  for (const k of [-0.6, 0, 0.6]) p.ell(130, 384, Math.max(1, 25 * Math.abs(k)), 25, { w: 1, s: '#3a6f4c' });
  for (let i = 0; i < 12; i++) {
    const t = i * 0.5236;
    p.line([[130 + Math.cos(t) * 25, 384 + Math.sin(t) * 25], [130 + Math.cos(t) * 30, 384 + Math.sin(t) * 30]], { w: 1.2 });
  }
  if (!on('cactusflower')) flower(p, 130, 356, 14, '#f08aa8', { n: 6 });
  p.at(176, 430, { flip: on('snail'), s: 0.95 }, () => {
    p.blob([[-20, 0], [-12, -6], [8, -5], [14, -16], [20, -14], [18, 0]], { f: '#ecd09a' });
    p.ell(-3, -12, 12, 11, { f: '#b5507a' });
    p.line([[-3, -12], [2, -14], [-1, -19], [-9, -15], [-7, -5], [3, -4]], { curve: true, w: 1.4 });
    p.line([[15, -15], [13, -24]], { w: 1.5 });
    p.line([[19, -14], [22, -23]], { w: 1.5 });
  });
  for (const [x, c, h] of [[24, '#5b7fa8', 22], [58, '#c9744a', 26], [92, '#d9a441', 20], [126, '#8b3f57', 24], [158, '#6fb08b', 20]]) pot(p, x, 474, 24, h, c);
}

function benchRight(p, on) {
  // a pear tree in a tub
  p.tube([[536, 400], [538, 340], [534, 300]], 10, '#9a6a48');
  for (const [x, y, r] of [[500, 292, 34], [566, 288, 36], [532, 254, 38], [512, 318, 24], [560, 326, 26]]) p.ell(x, y, r, r * 0.86, { f: '#6ea763', d: 6 });
  for (let i = 0; i < 22; i++) leaf(p, 482 + hash(i, 4) * 100, 236 + hash(i, 6) * 98, 15, 8, hash(i, 9) * 6.2, i % 3 ? '#83bd6c' : '#4f8f55', { w: 1 });
  const pear = (x, y) => {
    p.blob([[x - 3, y - 13], [x + 4, y - 13], [x + 10, y + 3], [x, y + 11], [x - 10, y + 3]], { f: '#f0c94a', d: 2.4 });
    p.line([[x, y - 13], [x + 3, y - 20]], { w: 2 });
  };
  pear(506, 284);
  pear(566, 312);
  if (on('pear')) pear(542, 262);
  bench(p, 420, 190);
  pot(p, 536, 430, 62, 36, '#5b7fa8');
  // a column cactus with arms
  pot(p, 452, 430, 38, 24, '#c9744a');
  p.tube([[452, 406], [452, 338]], 17, '#5c9c74', { straight: true });
  p.tube([[452, 384], [434, 380], [434, 362]], 9, '#5c9c74');
  p.tube([[452, 372], [470, 368], [470, 348]], 9, '#5c9c74');
  for (let y = 338; y < 402; y += 9) for (const k of [-5, 4]) p.line([[450 + k, y], [454 + k, y + 3]], { w: 1.1 });
  for (const [x, c, h] of [[444, '#e0b088', 22], [478, '#6fb08b', 24], [548, '#8b3f57', 22], [582, '#d9a441', 24]]) pot(p, x, 474, 26, h, c);
  if (on('trowel')) {
    p.tube([[513, 452], [502, 434]], 5, '#d9a441', { straight: true });
  }
  pot(p, 513, 474, 28, 22, '#5b7fa8');
  if (on('trowel')) {
    p.tube([[496, 424], [490, 412]], 6, '#c8443c', { straight: true });
    p.blob([[494, 426], [504, 422], [512, 440], [506, 448], [498, 440]], { f: '#cfd8da', d: 1 });
  }
  p.rect(580, 396, 22, 34, { f: '#f0dfb8', r: 3 });
  flower(p, 591, 413, 8, '#e98aa8');
}

function pathTiles(p) {
  p.rect(-6, 512, 612, 140, { f: '#b5a58e', d: 0 });
  const cols = ['#e7d3a8', '#cf8f6a', '#e7d3a8', '#9db89a'];
  for (let r = 0; r < 4; r++) {
    const y0 = 514 + [0, 24, 54, 92][r];
    const y1 = 514 + [24, 54, 92, 140][r];
    const sx = (k, y) => 300 + (k - 6) * (46 + (y - 514) * 0.28);
    for (let k = -1; k < 13; k++) p.poly([[sx(k, y0), y0], [sx(k + 1, y0), y0], [sx(k + 1, y1), y1], [sx(k, y1), y1]], { f: cols[(k + r * 2 + 8) % 4], d: 2, w: 1.3, hatch: false });
  }
}

function koi(p, x, y, s, c, r) {
  p.at(x, y, { s, r }, () => {
    p.blob([[-18, 0], [-34, -10], [-30, 0], [-34, 10]], { f: lighter(c, 0.3), d: 0 });
    p.blob([[-22, 0], [-6, -9], [12, -8], [22, 0], [12, 8], [-6, 9]], { f: c });
    p.blob([[-4, -6], [8, -7], [6, 2], [-6, 3]], { f: '#fdf6df', s: false, d: 0 });
    p.dot(15, -2, 1.9);
  });
}

function lilyPad(p, x, y, r, notch) {
  const pts = [[x, y]];
  for (let i = 0; i <= 12; i++) {
    const t = notch + 0.35 + (i / 12) * (Math.PI * 2 - 0.7);
    pts.push([x + Math.cos(t) * r, y + Math.sin(t) * r * 0.42]);
  }
  p.poly(pts, { f: '#6ea763', d: 3 });
  for (let i = 1; i < 6; i++) {
    const t = notch + (i / 6) * Math.PI * 2;
    p.line([[x, y], [x + Math.cos(t) * r * 0.8, y + Math.sin(t) * r * 0.34]], { w: 1, s: '#3f7a4c' });
  }
}

function pond(p, on) {
  p.ell(302, 536, 166, 62, { f: '#cdbba0', d: 8 });
  for (let i = 0; i < 20; i++) {
    const t = (i / 20) * Math.PI * 2;
    p.ell(302 + Math.cos(t) * 155, 536 + Math.sin(t) * 54, 22, 12, { f: i % 2 ? '#ddcdb2' : '#bfae98', d: 3, hatch: false });
  }
  p.ell(302, 536, 136, 44, { f: '#4fa3a8', d: 0 });
  p.ell(302, 541, 122, 35, { f: '#6dbcb8', s: false, d: 0 });
  p.ctx.globalAlpha = 0.7;
  for (const [x, y, w] of [[214, 520, 34], [330, 508, 30], [300, 570, 44], [396, 540, 24]]) p.line([[x, y], [x + w / 2, y - 3], [x + w, y]], { curve: true, s: '#e8fbf2', w: 2 });
  p.ctx.globalAlpha = 1;
  koi(p, 250, 560, 0.95, '#ee7d4a', 0.12);
  koi(p, 370, 558, 0.8, on('koi') ? '#8a6fd0' : '#f2c14e', Math.PI - 0.2);
  lilyPad(p, 302, 532, 54, 0.6);
  lilyPad(p, 208, 538, 30, on('lilypad') ? -0.2 : 2.5);
  lilyPad(p, 398, 526, 26, 2);
  const lily = (x, y, s) => p.at(x, y, { s }, () => {
    for (const t of [-2.7, -0.44, -2.2, -0.94, -1.57]) leaf(p, 0, 0, 22, 11, t, '#fbe3ea', { d: 1 });
    p.ell(0, -3, 5, 3.4, { f: '#f2c14e', d: 0, w: 1 });
  });
  lily(398, 524, 0.95);
  if (!on('waterlily')) lily(248, 516, 0.95);
}

function gardeners(p, on) {
  folk(p, 304, 532, {
    sp: 'frog', s: 1.06, coat: '#e0a13c', left: 'hold', right: 'hold', hat: on('crown') ? 'crown' : null, hatC: '#f2c14e', boots: '#7fae4e', trousers: '#7fae4e', hold: picnicBook,
  });
  // the hare with the watering can
  const tin = on('can') ? '#c8443c' : '#5b8fc0';
  folk(p, 88, 624, { sp: 'rabbit', s: 1.36, coat: '#7a9a52', apron: '#f5e6c4', hat: 'straw', hatC: '#ecc56a', band: on('ribbon') ? '#5b7fa8' : '#c8443c', left: 'hip', right: 'out', look: 2 });
  p.at(156, 580, { r: 0.22, s: 1.05 }, () => {
    p.line([[-14, -14], [-4, -32], [14, -30], [16, -14]], { curve: true, w: 7 });
    p.line([[-14, -14], [-4, -32], [14, -30], [16, -14]], { curve: true, w: 3.6, s: tin });
    p.poly([[16, -2], [42, -24], [47, -18], [18, 10]], { f: tin });
    p.poly([[38, -30], [52, -17], [48, -12], [35, -25]], { f: '#d9a441', d: 1 });
    p.rect(-18, -15, 36, 32, { f: tin, r: 3 });
    p.line([[-18, 4], [18, 4]], { w: 2.4, s: '#f5e6c4' });
  });
  if (!on('drops')) for (const [x, y] of [[211, 580], [220, 588], [209, 595], [221, 602], [212, 609]]) p.blob([[x, y - 7], [x + 4, y + 1], [x, y + 5], [x - 4, y + 1]], { f: '#a9dcf0', w: 1.2, d: 0 });
  for (const [x, y, c] of [[206, 628, '#e98aa8'], [232, 630, '#f2c14e']]) {
    p.line([[x, y + 14], [x, y]], { w: 3, s: '#4c8558' });
    flower(p, x, y - 4, 11, c, { eye: '#fdf6df' });
  }
  // the mole with a barrow of carrots
  folk(p, 456, 626, { sp: 'mole', s: 1.22, coat: '#c9744a', specs: '#f2c14e', hat: 'cap', hatC: '#5b7fa8', left: 'down', right: 'out', scarf: '#f2c14e' });
  p.tube([[506, 586], [532, 598]], 5, '#a5703f', { straight: true });
  const up = on('carrots');
  for (let i = 0; i < 4; i++) {
    p.at(538 + i * 14, 584 - (i % 2) * 4, { r: (i - 1.5) * 0.16, s: 1.1 }, () => {
      const k = up ? 1 : -1;
      for (const t of [-0.45, 0, 0.45]) leaf(p, 0, k * -10, 15, 5, (k * -Math.PI) / 2 + t, '#5d9a54', { w: 1 });
      p.poly([[-6, k * -11], [6, k * -11], [0, k * 17]], { f: '#ee7d2e', d: 1 });
    });
  }
  p.poly([[522, 590], [598, 588], [586, 620], [536, 620]], { f: '#4f8f78' });
  p.ell(564, 626, 12, 12, { f: '#5b3a2c' });
  p.ell(564, 626, 5, 5, { f: '#d9a441', d: 0 });
  if (on('toadstool')) mushroom(p, 366, 630, 0.95, '#d4513a');
}

function picnicBook(p) {
  p.poly([[-22, -44], [0, -38], [22, -44], [22, -24], [0, -18], [-22, -24]], { f: '#b5473c' });
  p.line([[0, -38], [0, -18]], { w: 1.6 });
  leaf(p, -16, -31, 13, 6, 0, '#f2c14e', { w: 1 });
}

function flutter(p, on) {
  butterfly(p, 176, 200, 1.05, on('butterfly') ? '#5fa8d0' : '#ee8a3c', { r: 0.3 });
  butterfly(p, 452, 214, 0.8, '#b565c0', { r: -0.4 });
  butterfly(p, 318, 106, 0.75, '#f2c14e', { r: 0.2 });
  if (on('dragonfly')) {
    p.at(404, 474, { r: -0.35, s: 1.1 }, () => {
      for (const [a, b] of [[-0.5, 1], [0.5, 1], [-0.5, -1], [0.5, -1]]) p.ell(a * 8, b * 11, 5, 12, { f: '#d8f2ee', rot: a * -0.7 * b, d: 0, w: 1.1 });
      p.tube([[-24, 0], [8, 0]], 4, '#3f7fb5');
      p.ell(12, 0, 5.5, 5, { f: '#3f7fb5', d: 1 });
    });
  }
}
