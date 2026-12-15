// Lot: "Stargazers on Tansy Row". An owl, a telescope and a street of night-time roofs.
import { lighter, darker, hash } from '../pen.js';
import { folk } from '../folk.js';
import { lantern, moon, pot, flower } from '../props.js';

export default {
  id: 'star-roof',
  title: 'Stargazers on Tansy Row',
  by: 'Cosima Vell',
  slips: [
    { id: 'comet', kind: 'taken', tier: 1, name: 'the comet' },
    { id: 'sock', kind: 'taken', tier: 2, name: 'a sock from the washing line' },
    { id: 'bat', kind: 'taken', tier: 2, name: 'a bat by the moon' },
    { id: 'mousewindow', kind: 'taken', tier: 1, name: 'the mouse at the window' },
    { id: 'star', kind: 'taken', tier: 3, name: 'a star in the Ladle' },
    { id: 'ring', kind: 'added', tier: 2, name: 'a ring around the planet' },
    { id: 'chimneypot', kind: 'added', tier: 2, name: 'a third chimney pot' },
    { id: 'kitten', kind: 'added', tier: 1, name: 'a kitten on the ridge' },
    { id: 'bun', kind: 'added', tier: 3, name: 'a second bun on the plate' },
    { id: 'patchroof', kind: 'added', tier: 2, name: 'a patch on the red roof' },
    { id: 'shirt', kind: 'dyed', tier: 1, name: 'the shirt on the line' },
    { id: 'owlhat', kind: 'dyed', tier: 1, name: "the owl's hat" },
    { id: 'door', kind: 'dyed', tier: 2, name: 'the attic door' },
    { id: 'pane', kind: 'dyed', tier: 3, name: 'one stained window pane' },
    { id: 'geranium', kind: 'dyed', tier: 2, name: 'the geranium' },
    { id: 'moon', kind: 'turned', tier: 1, name: 'the moon' },
    { id: 'catroof', kind: 'turned', tier: 1, name: 'the black cat' },
    { id: 'vane', kind: 'turned', tier: 2, name: 'the fish on the weathervane' },
    { id: 'chart', kind: 'turned', tier: 3, name: 'the arrow on the star chart' },
    { id: 'ladder', kind: 'turned', tier: 2, name: 'the ladder' },
  ],
  draw(p, on) {
    heavens(p, on);
    farRoofs(p);
    chimneyStack(p, on);
    leftHouse(p, on);
    rightHouse(p, on);
    washing(p, on);
    terrace(p, on);
    gazers(p, on);
  },
};

function heavens(p, on) {
  p.wash(0, 0, 600, 460, [[0, '#1c2352'], [0.45, '#3a3f86'], [0.8, '#8a62a0'], [1, '#e79a8c']]);
  p.ctx.save();
  p.ctx.globalAlpha = 0.2;
  p.blob([[-40, 190], [140, 100], [330, 60], [640, -50], [640, 40], [360, 130], [170, 170], [-40, 270]], { f: '#d9c8ff', s: false, d: 0 });
  p.ctx.restore();
  for (let i = 0; i < 110; i++) {
    const r = hash(i, 14);
    p.dot(hash(i, 5) * 600, hash(i, 9) * 330, 0.7 + r * 1.3, r > 0.6 ? '#fff3c4' : '#cfd3ff');
  }
  ladleStars(p, on('star'));
  moon(p, 106, 92, 48, { crescent: true, flip: on('moon') });
  bat(p, 186, 126, 0.9);
  if (!on('bat')) bat(p, 206, 172, 0.75);
  if (!on('comet')) {
    p.ctx.globalAlpha = 0.85;
    p.poly([[444, 92], [560, 26], [572, 44], [458, 106]], { f: '#ffd98a', s: false, d: 0 });
    p.poly([[444, 92], [548, 14], [556, 24], [452, 100]], { f: '#fff3c4', s: false, d: 0 });
    p.ctx.globalAlpha = 1;
    p.star(446, 102, 18, { f: '#fff0b0' }, 6, 0.55);
  }
  if (on('ring')) p.ell(536, 152, 32, 7, { rot: -0.3, s: '#f5dfae', w: 4 });
  p.ell(536, 152, 18, 18, { f: '#e98a6a' });
  p.line([[520, 147], [536, 151], [553, 147]], { s: '#f7bf8a', w: 3.4, curve: true });
  p.line([[522, 159], [536, 162], [550, 159]], { s: '#b85f50', w: 2.6, curve: true });
}

/** The Ladle: a constellation with its joining lines. */
function ladleStars(p, oneMissing) {
  const L = [[214, 52], [246, 40], [280, 50], [310, 64], [318, 98], [358, 104], [364, 68]];
  p.ctx.globalAlpha = 0.65;
  p.line([...L, L[3]], { s: '#fff3c4', w: 1.3 });
  p.ctx.globalAlpha = 1;
  L.forEach(([x, y], i) => {
    if (i === 1 && oneMissing) return;
    p.glow(x, y, 15, '#ffe9a8', 0.8);
    p.star(x, y, 8, { f: '#fff0b0', w: 1.1 }, 5, 0.48);
  });
}

function bat(p, x, y, s) {
  p.at(x, y, { s }, () => {
    p.blob([[0, -6], [8, -12], [24, -14], [32, -2], [22, -4], [16, 4], [9, 0], [0, 8], [-9, 0], [-16, 4], [-22, -4], [-32, -2], [-24, -14], [-8, -12]], { f: '#2e2447', d: 0 });
    p.dot(-2.4, -3, 1.2, '#ffe9a8');
    p.dot(2.4, -3, 1.2, '#ffe9a8');
  });
}

function win(p, x, y, w, h, o = {}) {
  if (o.lit !== false) p.glow(x + w / 2, y + h / 2, w * 1.4, '#ffc765', 0.4);
  p.rect(x - 4, y - 4, w + 8, h + 8, { f: '#f0dfc0', d: 2 });
  p.rect(x, y, w, h, { f: o.lit === false ? '#3c4378' : '#ffcf6a', d: 0 });
  if (o.inside) p.clip(p.polyPath([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]), o.inside);
  p.line([[x + w / 2, y], [x + w / 2, y + h]], { w: 2 });
  p.line([[x, y + h / 2], [x + w, y + h / 2]], { w: 2 });
  p.rect(x - 8, y + h + 3, w + 16, 7, { f: '#f0dfc0', d: 2 });
}

function farRoofs(p) {
  const far = [[0, 330, 90], [78, 350, 70], [140, 322, 84], [214, 346, 76], [282, 318, 88], [360, 342, 78], [430, 326, 84], [506, 348, 100]];
  far.forEach(([x, y, w], i) => {
    p.poly([[x - 6, y + 40], [x + w / 2, y - 22], [x + w + 6, y + 40], [x + w + 6, 560], [x - 6, 560]], { f: ['#5d4f8a', '#6b568f', '#524a84'][i % 3], d: 5 });
    for (const [a, b] of [[0.4, 24], [0.2, 66], [0.62, 72], [0.36, 112]]) p.rect(x + w * a, y + b, 13, 16, { f: hash(x, b) > 0.45 ? '#ffd06a' : '#3c3a6e', d: 0, w: 1.3 });
    if (i % 2) p.rect(x + w * 0.66, y - 22, 11, 30, { f: '#4a3f72', d: 2 });
  });
}

function tiles(p, pts, c, rows) {
  const path = p.polyPath(pts);
  p.put(path, { f: c, d: 0 });
  const ys = pts.map((q) => q[1]);
  const xs = pts.map((q) => q[0]);
  const [y0, y1, x0, x1] = [Math.min(...ys), Math.max(...ys), Math.min(...xs), Math.max(...xs)];
  p.clip(path, () => {
    const h = (y1 - y0) / rows;
    for (let r = rows - 1; r >= 0; r--) {
      for (let x = x0 - 20; x < x1 + 20; x += 20) {
        const xx = x + (r % 2) * 10;
        const t = hash(xx, r, 3);
        p.blob([[xx, y0 + r * h - 2], [xx + 20, y0 + r * h - 2], [xx + 19, y0 + (r + 0.85) * h], [xx + 10, y0 + (r + 1.1) * h], [xx + 1, y0 + (r + 0.85) * h]], { f: t > 0.72 ? lighter(c, 0.16) : t < 0.22 ? darker(c, 0.14) : c, w: 1.1, d: 1.6, hatch: false });
      }
    }
  });
  p.put(path, { w: 2.2 });
}

function chimneyStack(p, on) {
  p.rect(474, 226, 80, 96, { f: '#b0614e' });
  for (let r = 0; r < 6; r++) for (let k = 0; k < 4; k++) p.line([[478 + k * 20 + (r % 2) * 6, 240 + r * 14], [490 + k * 20 + (r % 2) * 6, 240 + r * 14]], { w: 1.2, s: '#7a3a38' });
  p.rect(466, 216, 96, 14, { f: '#d98a6a' });
  for (const x of on('chimneypot') ? [482, 514, 546] : [482, 546]) p.poly([[x - 9, 217], [x - 7, 194], [x + 7, 194], [x + 9, 217]], { f: '#c9744a' });
}

function leftHouse(p, on) {
  p.rect(-4, 356, 180, 294, { f: '#c98a6a' });
  for (let i = 0; i < 26; i++) p.rect(hash(i, 41) * 160, 376 + hash(i, 43) * 250, 16, 8, { f: hash(i, 44) > 0.5 ? '#d99c7a' : '#b5755a', w: 1, d: 1, hatch: false });
  tiles(p, [[-14, 366], [44, 252], [150, 252], [196, 366]], '#a8453f', 7);
  if (on('patchroof')) {
    p.poly([[136, 300], [162, 298], [165, 322], [138, 324]], { f: '#d9a441', d: 2 });
    for (const [a, b] of [[136, 306], [136, 317], [164, 304], [165, 315]]) p.line([[a - 3, b], [a + 3, b]], { w: 1.4 });
  }
  // weathervane with a fish
  p.line([[58, 252], [58, 206]], { w: 3 });
  p.line([[44, 226], [72, 226]], { w: 2 });
  p.text('W', 38, 227, 11, { f: '#ffe9b8' });
  p.text('E', 79, 227, 11, { f: '#ffe9b8' });
  p.at(58, 198, { flip: on('vane'), s: 1.1 }, () => {
    p.poly([[14, 0], [27, -9], [24, 0], [27, 9]], { f: '#d9a441', d: 0 });
    p.blob([[-22, 0], [-8, -10], [8, -7], [17, 0], [8, 7], [-8, 9]], { f: '#e8b54f', d: 2 });
    p.dot(-13, -2, 1.8);
  });
  if (on('kitten')) folk(p, 118, 254, { sp: 'tabby', s: 0.4, coat: '#d9a04c', trousers: '#d9a04c', boots: '#fbeccb' });
  // dormer with a mouse behind the glass
  p.rect(66, 312, 60, 48, { f: '#e0b088' });
  p.poly([[56, 316], [96, 280], [136, 316]], { f: '#7d3038' });
  win(p, 80, 318, 32, 32, {
    inside: () => {
      if (on('mousewindow')) return;
      p.ell(89, 331, 6, 6, { f: '#a99a98', d: 0 });
      p.ell(103, 331, 6, 6, { f: '#a99a98', d: 0 });
      p.ell(96, 342, 10, 9, { f: '#a99a98', d: 1 });
      p.dot(92, 340, 1.5);
      p.dot(100, 340, 1.5);
      p.ell(96, 346, 2.2, 1.7, { f: '#d4716a', d: 0, w: 0.8 });
    },
  });
  // stained round-topped window
  const cols = ['#4f9ab0', '#e5694f', '#f2c14e', '#6fb08b', '#8a6fc0', '#e98aa8'];
  if (on('pane')) cols[4] = '#f7f0dc';
  p.rect(20, 396, 66, 88, { f: '#f0dfc0', r: [30, 30, 2, 2] });
  cols.forEach((c, i) => p.rect(28 + (i % 2) * 26, 409 + ((i / 2) | 0) * 23, 24, 21, { f: c, d: 1, w: 1.6, hatch: false }));
  // ivy
  for (let i = 0; i < 40; i++) p.ell(96 + hash(i, 3) * 24, 640 - i * 6.4, 8, 6.5, { f: i % 3 ? '#4c8558' : '#6ea763', w: 1.1, d: 1.6, hatch: false, rot: hash(i, 8) * 2 });
  pot(p, 50, 634, 46, 34, '#5b7fa8');
  for (const [x, y] of [[34, 590], [50, 576], [66, 590]]) p.tube([[50, 600], [x, y]], 3.4, '#6ea763', { ow: 2 });
  for (const [x, y] of [[33, 586], [50, 570], [67, 586]]) flower(p, x, y, 12, '#f2c14e', { eye: '#a8552a' });
}

function rightHouse(p, on) {
  p.rect(432, 400, 176, 250, { f: '#7f8fb5' });
  tiles(p, [[412, 412], [458, 306], [574, 306], [622, 412]], '#41618f', 7);
  blackCat(p, on('catroof'));
  win(p, 452, 432, 36, 44, {
    inside: () => {
      p.poly([[452, 432], [464, 432], [458, 476], [452, 476]], { f: '#e5694f', d: 0, w: 1 });
      p.poly([[488, 432], [476, 432], [482, 476], [488, 476]], { f: '#e5694f', d: 0, w: 1 });
    },
  });
  win(p, 544, 432, 36, 44, { lit: false });
  const d = on('door') ? '#4f8a5a' : '#b5473c';
  p.rect(504, 504, 62, 146, { f: '#f0dfc0' });
  p.rect(511, 511, 48, 140, { f: d });
  for (const y of [520, 566]) p.rect(518, y, 34, 36, { f: lighter(d, 0.12), d: 3, w: 1.2 });
  p.ell(552, 612, 4, 4, { f: '#f2c14e', d: 0 });
  lantern(p, 484, 506, { s: 0.95, c: '#3c3350' });
  // ladder between terrace and roof
  p.at(414, 524, { r: on('ladder') ? -0.15 : 0.13 }, () => {
    for (let y = -96; y < 10; y += 17) p.tube([[-12, y], [12, y]], 3.4, '#c9944f', { ow: 2.4 });
    for (const x of [-12, 12]) p.tube([[x, -108], [x, 14]], 4.6, '#d9a863', { straight: true });
  });
}

function blackCat(p, turned) {
  const fur = '#2f2a3c';
  p.at(514, 308, { flip: turned, s: 1.12 }, () => {
    p.tube([[16, -8], [32, -4], [36, -22], [46, -30]], 5, fur);
    p.blob([[-12, 0], [-14, -22], [-6, -38], [10, -32], [20, -12], [18, 0]], { f: fur });
    p.poly([[-20, -46], [-20, -62], [-10, -54]], { f: fur, d: 0 });
    p.poly([[4, -50], [6, -63], [-4, -54]], { f: fur, d: 0 });
    p.ell(-8, -44, 14, 12, { f: fur, d: 2 });
    for (const x of [-14, -4]) {
      p.ell(x, -45, 3.4, 3.8, { f: '#f2d24e', d: 0, w: 0.8 });
      p.dot(x - 0.4, -45, 1.4);
    }
    p.line([[-12, -31], [-2, -32]], { s: '#e5694f', w: 4 });
  });
}

function washing(p, on) {
  p.line([[150, 262], [240, 292], [340, 296], [470, 254]], { curve: true, w: 1.8, s: '#fff0cf' });
  const peg = (x, y) => p.rect(x - 2, y - 5, 4, 9, { f: '#d9a863', d: 0, w: 1 });
  p.poly([[232, 290], [252, 296], [272, 293], [290, 308], [280, 320], [270, 314], [270, 350], [236, 348], [236, 313], [225, 317], [217, 305]], { f: on('shirt') ? '#f2c14e' : '#e5694f' });
  p.line([[253, 298], [253, 347]], { w: 1.2 });
  peg(240, 292);
  peg(264, 294);
  const sock = (x, y) => {
    p.blob([[x - 6, y], [x + 6, y], [x + 6, y + 22], [x + 16, y + 30], [x + 8, y + 36], [x - 6, y + 28]], { f: '#6fb08b' });
    p.line([[x - 5, y + 7], [x + 5, y + 7]], { s: '#fdf4dc', w: 3 });
    peg(x, y);
  };
  sock(306, 298);
  if (!on('sock')) sock(331, 297);
  p.poly([[358, 293], [404, 280], [410, 322], [364, 334]], { f: '#f5ead0' });
  for (const k of [0, 1, 2]) p.line([[362 + k * 1.5, 304 + k * 10], [406 + k * 1.5, 291 + k * 10]], { s: '#5fa0b8', w: 3 });
  peg(364, 292);
  peg(400, 282);
}

function terrace(p, on) {
  p.rect(118, 548, 342, 100, { f: '#8a5a6a' });
  for (let i = 0; i < 9; i++) p.line([[120 + i * 40, 552], [112 + i * 41, 640]], { w: 1.4, s: '#5f3a4c' });
  p.rect(112, 538, 354, 14, { f: '#d9a07a' });
  starChart(p, on('chart'));
  // table with cocoa and buns
  p.tube([[378, 588], [378, 620]], 6, '#7a4a3a', { straight: true });
  p.ell(378, 588, 42, 10, { f: '#c98a52' });
  p.rect(350, 568, 18, 18, { f: '#6fb0b8', r: 3 });
  p.line([[368, 572], [374, 576], [368, 582]], { curve: true, w: 2.4 });
  p.ctx.globalAlpha = 0.6;
  p.line([[356, 564], [360, 555], [355, 547]], { curve: true, s: '#fff', w: 2.6 });
  p.ctx.globalAlpha = 1;
  p.ell(394, 586, 20, 5, { f: '#f5ead0', d: 1 });
  const bun = (x) => {
    p.blob([[x - 9, 584], [x - 7, 575], [x, 571], [x + 7, 575], [x + 9, 584]], { f: '#d98f45', d: 2 });
    p.line([[x - 4, 576], [x + 4, 581]], { w: 1.2, s: '#fdf4dc' });
    p.line([[x + 4, 575], [x - 4, 581]], { w: 1.2, s: '#fdf4dc' });
  };
  bun(385);
  if (on('bun')) bun(404);
  pot(p, 146, 634, 40, 32, '#c9744a');
  for (const [x, y] of [[132, 604], [146, 594], [160, 604]]) p.tube([[146, 606], [x, y]], 3, '#4c8558', { ow: 2 });
  for (const [x, y] of [[130, 596], [147, 582], [164, 596]]) flower(p, x, y, 13, on('geranium') ? '#f7f0dc' : '#e5507a');
  for (const [k, c] of [[0, '#2f6f73'], [1, '#d9a441'], [2, '#8b3f57']]) p.rect(406 - k * 3, 624 - k * 12, 52, 12, { f: c, w: 1.4, d: 2, hatch: false });
}

function starChart(p, turned) {
  p.tube([[146, 540], [164, 430]], 4, '#a5703f', { straight: true });
  p.tube([[216, 540], [198, 430]], 4, '#a5703f', { straight: true });
  p.rect(138, 436, 86, 68, { f: '#2c3a72' });
  p.ell(181, 470, 27, 27, { s: '#ffe9a8', w: 1.4 });
  p.ell(181, 470, 15, 15, { s: '#ffe9a8', w: 1.2 });
  for (const [x, y] of [[160, 456], [194, 450], [202, 480], [168, 490], [181, 470]]) p.dot(x, y, 2, '#fff3c4');
  p.at(181, 470, { r: turned ? 2.4 : -0.5 }, () => {
    p.line([[0, 0], [0, -22]], { s: '#ff9a6a', w: 3 });
    p.poly([[-6, -18], [0, -29], [6, -18]], { f: '#ff9a6a', w: 1, d: 0 });
  });
}

function gazers(p, on) {
  // telescope on its tripod, aimed at the sky
  for (const x of [-24, 4, 30]) p.tube([[318, 500], [318 + x, 606]], 5, '#8b4a35', { straight: true });
  p.at(318, 494, { r: -0.62 }, () => {
    p.rect(-60, -10, 40, 20, { f: '#b98646' });
    p.rect(-24, -14, 60, 28, { f: '#d9a441' });
    p.rect(34, -19, 52, 38, { f: '#b5473c' });
    p.rect(82, -23, 12, 46, { f: '#d9a441' });
    for (const x of [-20, 28]) p.rect(x, -16, 7, 32, { f: '#8a5a2a', d: 1 });
    p.rect(-70, -6, 12, 12, { f: '#3c3350' });
  });
  p.ell(318, 496, 10, 10, { f: '#8a5a2a' });
  folk(p, 240, 626, { sp: 'owl', s: 1.42, coat: '#3f7f8a', buttons: '#f2c14e', hat: 'witch', hatC: on('owlhat') ? '#c8443c' : '#6a4fb0', band: '#f2c14e', scarf: '#e98a5a', left: 'hip', right: 'out', look: 2 });
  folk(p, 318, 634, { sp: 'hedgehog', s: 0.84, coat: '#e0a13c', left: 'up', right: 'down', specs: '#fdf4dc' });
}
