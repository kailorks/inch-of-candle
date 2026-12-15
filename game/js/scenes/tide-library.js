// Lot: "The Tide Library". An octopus lends out books under the sea.
import { lighter, darker } from '../pen.js';
import { lantern, jar, books, clockFace, bunting } from '../props.js';

const CORAL = '#e5694f';

export default {
  id: 'tide-library',
  title: 'The Tide Library',
  by: 'Ondine Marrow',
  slips: [
    { id: 'starfish', kind: 'taken', tier: 1, name: 'the starfish on the arch' },
    { id: 'snail', kind: 'taken', tier: 1, name: 'the snail on the ledger' },
    { id: 'bell', kind: 'taken', tier: 2, name: 'the desk bell' },
    { id: 'whalespout', kind: 'taken', tier: 2, name: "the whale's spout" },
    { id: 'shelfshell', kind: 'taken', tier: 3, name: 'the shell on the top shelf' },
    { id: 'minnow', kind: 'added', tier: 2, name: 'a fourth fish in the queue' },
    { id: 'crabhat', kind: 'added', tier: 1, name: 'a hat for the crab' },
    { id: 'extrajar', kind: 'added', tier: 2, name: 'a jar on the right-hand shelf' },
    { id: 'patch', kind: 'added', tier: 2, name: "a patch on the seahorse's scarf" },
    { id: 'anemone', kind: 'added', tier: 3, name: 'an anemone by the left shelf' },
    { id: 'jelly', kind: 'dyed', tier: 1, name: 'the jellyfish lamp' },
    { id: 'bowtie', kind: 'dyed', tier: 1, name: "the librarian's bow tie" },
    { id: 'loan', kind: 'dyed', tier: 2, name: 'the book held highest' },
    { id: 'spine', kind: 'dyed', tier: 3, name: 'one spine on the second shelf' },
    { id: 'inkwell', kind: 'dyed', tier: 3, name: 'the inkwell' },
    { id: 'clock', kind: 'turned', tier: 2, name: 'the hands of the clock' },
    { id: 'whale', kind: 'turned', tier: 1, name: 'the whale at the porthole' },
    { id: 'key', kind: 'turned', tier: 2, name: 'the key' },
    { id: 'cup', kind: 'turned', tier: 2, name: 'the teacup' },
    { id: 'angelfish', kind: 'turned', tier: 3, name: 'the striped angelfish' },
  ],
  draw(p, on) {
    hall(p, on);
    porthole(p, on);
    shelfLeft(p, on);
    shelfRight(p, on);
    jellyLamps(p, on);
    librarian(p, on);
    desk(p, on);
    readers(p, on);
    bubbles(p);
  },
};

function hall(p, on) {
  p.wash(0, 0, 600, 640, [[0, '#2f8f95'], [0.45, '#1f6f80'], [1, '#174a66']]);
  p.ctx.save();
  p.ctx.globalAlpha = 0.16;
  for (const [a, b] of [[60, 70], [190, 60], [330, 90], [480, 60]]) p.poly([[a, -5], [a + b, -5], [a + b - 70, 640], [a - 150, 640]], { f: '#d7fff0', s: false, d: 0 });
  p.ctx.restore();
  for (const [x, y, w] of [[188, 300, 40], [372, 290, 44], [196, 420, 36], [380, 415, 40], [232, 235, 34], [346, 236, 30]]) p.rect(x, y, w, 18, { f: '#2a7c88', r: 5, s: '#1d5868', w: 1.2, d: 2 });
  // a stone arch with coral on it
  p.ctx.save();
  p.poly([[0, 0], [600, 0], [600, 130], [560, 92], [470, 52], [300, 34], [130, 52], [40, 92], [0, 130]], { f: '#c9a27c' });
  for (let i = 0; i < 11; i++) {
    const t = -Math.PI * (0.06 + i * 0.088);
    p.line([[300 + Math.cos(t) * 330, 250 + Math.sin(t) * 214], [300 + Math.cos(t) * 420, 250 + Math.sin(t) * 300]], { s: '#8a6450', w: 2 });
  }
  p.ctx.restore();
  coral(p, 38, 112, 1, '#e98a7a');
  coral(p, 566, 116, 0.9, '#f0b35a');
  if (!on('starfish')) {
    p.star(196, 34, 22, { f: '#f2a23c', d: 3 }, 5, 0.42, -1.2);
    for (const [a, b] of [[196, 34], [190, 25], [204, 31], [192, 43], [202, 43]]) p.dot(a, b, 1.7, '#a8552a');
  }
  p.rect(246, 8, 108, 34, { f: '#f5e3b8', r: 4 });
  p.text('LENDING', 300, 25, 18, { f: '#5a2f35' });
  bunting(p, 350, 50, 566, 88, 9, ['#e5694f', '#f2c14e', '#e9e0c4', '#6fb08b'], 14);
}

function coral(p, x, y, s, c) {
  p.at(x, y, { s }, () => {
    p.tube([[0, 10], [0, -14], [-14, -34]], 7, c);
    p.tube([[0, -8], [12, -22], [10, -42]], 7, c);
    p.tube([[-6, -22], [-2, -34], [-4, -48]], 6, c);
    p.tube([[11, -24], [24, -32]], 6, c);
  });
}

function porthole(p, on) {
  p.ell(300, 124, 82, 76, { f: '#d09a45' });
  for (let i = 0; i < 12; i++) p.ell(300 + Math.cos(i * 0.5236) * 73, 124 + Math.sin(i * 0.5236) * 67.5, 4, 4, { f: '#8e5f2d', d: 0, w: 1.1 });
  const glass = p.ellPath(300, 124, 64, 59);
  p.clip(glass, () => {
    p.wash(230, 60, 140, 130, [[0, '#8fe0d6'], [0.6, '#4bb0bb'], [1, '#2c7f9a']]);
    p.at(302, 132, { flip: on('whale') }, () => {
      p.blob([[-44, 2], [-36, -16], [-10, -24], [16, -18], [34, -4], [42, -20], [54, -26], [50, -10], [54, 2], [40, 4], [20, 16], [-20, 18]], { f: '#3d5f8f' });
      p.blob([[-43, 5], [-20, 8], [10, 8], [18, 14], [-18, 18], [-38, 14]], { f: '#d9e6e2', s: false, d: 0 });
      p.dot(-28, -3, 2.6);
      p.line([[-42, 5], [-30, 5], [-25, 2]], { curve: true, w: 1.4 });
      p.blob([[-8, 8], [4, 8], [10, 26], [-2, 20]], { f: '#32507c' });
      if (!on('whalespout')) {
        p.tube([[-14, -24], [-15, -38], [-25, -42]], 3.4, '#e9fbf4', { ow: 2 });
        p.tube([[-14, -24], [-13, -40], [-3, -44]], 3.4, '#e9fbf4', { ow: 2 });
      }
    });
    p.tube([[246, 190], [252, 168], [244, 150]], 4, '#4f9a5e');
    p.tube([[352, 190], [346, 170], [354, 156]], 4, '#4f9a5e');
  });
  p.put(glass, { w: 2.4 });
  p.ctx.globalAlpha = 0.5;
  p.line([[252, 108], [262, 90], [280, 78]], { curve: true, s: '#ffffff', w: 4 });
  p.ctx.globalAlpha = 1;
}

const WOOD = '#a0623c';
function shelves(p, x, w, top, rows, gap) {
  p.rect(x, top, w, rows * gap + 12, { f: darker(WOOD, 0.45), d: 0 });
  p.rect(x - 4, top - 12, w + 8, 14, { f: lighter(WOOD, 0.1) });
  for (let i = 0; i < rows; i++) p.rect(x, top + (i + 1) * gap, w, 9, { f: WOOD, d: 3 });
  p.rect(x - 5, top, 9, rows * gap + 12, { f: WOOD, d: 3 });
  p.rect(x + w - 4, top, 9, rows * gap + 12, { f: WOOD, d: 3 });
}

function shelfLeft(p, on) {
  shelves(p, 14, 152, 148, 4, 78);
  books(p, 22, 226, 70, 62, 3);
  if (!on('shelfshell')) {
    p.blob([[102, 226], [98, 206], [110, 192], [128, 194], [134, 210], [128, 226]], { f: '#f4d3bd' });
    for (const k of [0, 1, 2]) p.line([[116, 225], [106 + k * 10, 197]], { w: 1.2, s: '#b07a68' });
  }
  jar(p, 149, 226, 18, 40, '#e8b14d');
  jar(p, 34, 304, 22, 46, '#7fc7a0', { label: true });
  books(p, 52, 304, 106, 60, 12, on('spine') ? { 4: '#f0c73f' } : {});
  books(p, 22, 382, 78, 60, 7);
  p.ell(132, 360, 24, 22, { f: '#d9a441' });
  p.ell(132, 357, 18, 17, { f: '#5fa8b8' });
  p.blob([[122, 350], [132, 346], [138, 354], [130, 362], [122, 360]], { f: '#8fbf63', d: 0, w: 1 });
  books(p, 22, 460, 46, 56, 21);
  for (const [k, c] of [[0, '#b5473c'], [1, '#e7d3a2'], [2, '#385a84'], [3, '#7a9a52']]) p.rect(76 + (k % 2) * 4, 448 - k * 12, 58, 12, { f: c, w: 1.3, d: 2, hatch: false });
  jar(p, 150, 460, 18, 34, '#d98aa0');
  if (on('anemone')) {
    for (let i = -3; i <= 3; i++) p.tube([[184 + i * 3, 500], [184 + i * 5, 480], [184 + i * 7, 470 - (3 - Math.abs(i)) * 4]], 4, '#e889a8', { ow: 2.4 });
    p.rect(172, 496, 24, 14, { f: '#a64a6e', r: 5 });
  }
}

function shelfRight(p, on) {
  shelves(p, 436, 150, 148, 4, 78);
  books(p, 444, 226, 92, 60, 31);
  clockFace(p, 560, 198, 22, on('clock') ? 4 : 9, on('clock') ? 35 : 10);
  jar(p, 458, 304, 24, 50, '#e07a5f', { label: true });
  jar(p, 486, 304, 22, 38, '#f0c65a');
  if (on('extrajar')) jar(p, 514, 304, 22, 46, '#8a6fc0', { lid: '#e7d3a2' });
  books(p, 532, 304, 48, 60, 44);
  books(p, 444, 382, 60, 60, 52);
  // a ship in a bottle
  p.rect(512, 352, 58, 28, { f: '#cfe8e2', r: 12 });
  p.rect(568, 360, 10, 12, { f: '#b98646', r: 2 });
  p.blob([[524, 369], [556, 369], [550, 377], [530, 377]], { f: '#8b4a35', d: 1 });
  p.poly([[539, 368], [539, 355], [552, 366]], { f: '#fdf3da', d: 0, w: 1.1 });
  p.poly([[537, 368], [537, 357], [528, 366]], { f: '#e5694f', d: 0, w: 1.1 });
  books(p, 500, 460, 80, 58, 63);
  p.rect(448, 430, 44, 30, { f: '#e7c889' });
  for (let i = 0; i < 6; i++) p.line([[453 + i * 7, 430], [453 + i * 7, 424 + (i % 2) * 2]], { w: 3.4, s: ['#fbf2d8', '#e98a7a'][i % 2] });
}

function jellyLamps(p, on) {
  const jelly = (x, y, s, c) => p.at(x, y, { s }, () => {
    p.line([[0, -22], [0, -90]], { w: 1.5 });
    p.glow(0, 0, 58, lighter(c, 0.5), 0.75);
    for (const k of [-14, -5, 5, 14]) p.tube([[k, 4], [k + 5, 18], [k - 4, 30], [k + 2, 42]], 3, lighter(c, 0.35), { ow: 2.2 });
    p.blob([[-24, 4], [-20, -14], [0, -24], [20, -14], [24, 4], [12, 8], [0, 4], [-12, 8]], { f: c });
    p.dot(-7, -4, 2);
    p.dot(7, -4, 2);
    p.line([[-3, 0], [0, 2], [3, 0]], { w: 1.2, curve: true });
  });
  jelly(206, 168, 1, on('jelly') ? '#7fc65a' : '#f19ac0');
  jelly(398, 172, 1, '#f6c65a');
}

function librarian(p, on) {
  const back = [[[258, 400], [206, 420], [196, 366], [184, 330]], [[342, 400], [396, 420], [408, 366], [414, 322]]];
  // two spare arms: one with a reading glass, one with a candle
  arm(p, [[262, 380], [222, 372], [222, 310], [212, 278]], 13);
  arm(p, [[338, 380], [378, 372], [378, 310], [390, 278]], 13);
  p.tube([[212, 280], [208, 262]], 4, '#8b4a35', { straight: true });
  p.ell(204, 246, 15, 15, { f: '#cfeee6' });
  p.ell(204, 246, 15, 15, { s: '#d9a441', w: 3.4 });
  p.rect(384, 250, 11, 28, { f: '#fdf4dc', r: 2 });
  p.glow(389, 240, 22, '#ffd772', 0.8);
  p.blob([[385, 248], [389, 230], [394, 248], [389, 251]], { f: '#ffcf5a', d: 0, w: 1.2 });
  for (const a of back) arm(p, a, 20);
  // held high on the left: a book on loan
  p.at(182, 318, { r: -0.2 }, () => {
    p.rect(-22, -36, 42, 48, { f: on('loan') ? '#3f7fb5' : '#8b3f87' });
    p.rect(-14, -26, 26, 14, { f: '#fbf2d8', d: 0, w: 1.1 });
    p.line([[-16, -30], [-16, 8]], { w: 1.1 });
  });
  // held high on the right: a lantern
  lantern(p, 418, 296, { s: 1.15, c: '#2f6f73' });
  // mantle
  p.blob([[234, 396], [222, 330], [232, 262], [300, 222], [368, 262], [378, 330], [366, 396], [300, 420]], { f: CORAL });
  for (const [x, y, r] of [[262, 262, 9], [282, 244, 6], [338, 252, 8], [352, 276, 5], [250, 284, 5], [318, 238, 4]]) p.ell(x, y, r, r * 0.8, { f: lighter(CORAL, 0.4), s: false, d: 0 });
  for (const k of [-1, 1]) {
    p.ell(300 + k * 28, 320, 22, 23, { f: '#fff6dc', d: 2 });
    p.dot(300 + k * 26, 323, 9);
    p.dot(304 + k * 26, 318, 3.2, '#fff');
    p.ell(300 + k * 28, 320, 26, 26, { s: '#d9a441', w: 4 });
    p.line([[300 + k * 14, 287], [300 + k * 40, 293]], { w: 4, s: darker(CORAL, 0.4) });
    p.ell(300 + k * 54, 352, 10, 6, { f: '#f7a08a', s: false, d: 0 });
  }
  p.line([[292, 316], [308, 316]], { s: '#d9a441', w: 4 });
  p.line([[286, 360], [300, 368], [314, 360]], { curve: true, w: 2.6 });
  const tie = on('bowtie') ? '#3f9a6a' : '#3b4f9a';
  for (const k of [-1, 1]) p.blob([[300, 394], [300 + k * 28, 380], [300 + k * 30, 408]], { f: tie });
  p.ell(300, 394, 7, 8, { f: lighter(tie, 0.2) });
}

function arm(p, pts, w) {
  p.tube(pts, w, CORAL);
  const c = p.ctx;
  for (let i = 1; i < pts.length; i++) for (const t of [0.25, 0.75]) {
    const x = pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * t;
    const y = pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t;
    c.globalAlpha = 0.8;
    p.ell(x, y, w * 0.17, w * 0.17, { f: '#ffd9c4', s: false, d: 0 });
    c.globalAlpha = 1;
  }
}

function desk(p, on) {
  p.rect(-6, 512, 612, 140, { f: '#8a4f35' });
  for (const x of [40, 180, 320, 460]) {
    p.rect(x, 546, 108, 82, { f: '#a5633f' });
    p.ell(x + 54, 588, 18, 15, { f: '#c98f3c', d: 2 });
    p.ell(x + 54, 588, 9, 7, { f: '#8a4f35', d: 0, w: 1.2 });
  }
  p.rect(-6, 498, 612, 24, { f: '#b9744a' });
  // front arms over the desk
  arm(p, [[262, 404], [220, 470], [176, 486], [150, 470]], 19);
  arm(p, [[338, 404], [378, 466], [420, 484], [452, 466]], 19);
  // key in the left arm
  p.at(142, 462, { r: on('key') ? 2.5 : -0.5 }, () => {
    p.ell(0, -16, 10, 10, { s: '#2a1a22', w: 8 });
    p.ell(0, -16, 10, 10, { s: '#f2c14e', w: 4.6 });
    p.tube([[0, -5], [0, 26]], 4.4, '#f2c14e', { straight: true });
    p.poly([[2, 14], [13, 14], [13, 19], [2, 19]], { f: '#f2c14e', d: 0, w: 1.3 });
    p.poly([[2, 22], [10, 22], [10, 27], [2, 27]], { f: '#f2c14e', d: 0, w: 1.3 });
  });
  // teacup in the right arm
  p.at(458, 462, { flip: on('cup') }, () => {
    p.ell(0, 3, 24, 6, { f: '#f5ead0' });
    p.line([[17, -16], [28, -18], [28, -6], [15, -4]], { curve: true, w: 6 });
    p.line([[17, -16], [28, -18], [28, -6], [15, -4]], { curve: true, w: 3, s: '#f5ead0' });
    p.blob([[-18, -22], [18, -22], [13, -3], [0, 1], [-13, -3]], { f: '#f5ead0' });
    p.line([[-16, -13], [0, -10], [16, -13]], { s: '#3f7fb5', w: 4, curve: true });
    p.ctx.globalAlpha = 0.6;
    p.line([[-6, -30], [-2, -38], [-7, -46]], { curve: true, s: '#fff', w: 3 });
    p.line([[6, -30], [10, -38], [5, -46]], { curve: true, s: '#fff', w: 3 });
    p.ctx.globalAlpha = 1;
  });
  // open ledger
  p.poly([[244, 506], [300, 496], [356, 506], [352, 474], [300, 468], [248, 474]], { f: '#5b3a52' });
  p.blob([[250, 500], [276, 492], [300, 498], [299, 468], [276, 463], [252, 470]], { f: '#fdf4dc', d: 2 });
  p.blob([[350, 500], [324, 492], [300, 498], [301, 468], [324, 463], [348, 470]], { f: '#fdf4dc', d: 2 });
  for (const k of [0, 1, 2]) {
    p.line([[260, 476 + k * 6], [290, 473 + k * 6]], { w: 1.1 });
    p.line([[311, 473 + k * 6], [340, 476 + k * 6]], { w: 1.1 });
  }
  if (!on('snail')) {
    p.blob([[322, 466], [336, 458], [362, 462], [370, 448], [377, 452], [372, 468]], { f: '#e8c48a' });
    p.ell(344, 450, 15, 14, { f: '#b5703c' });
    p.line([[344, 450], [350, 447], [346, 441], [336, 446], [339, 457], [351, 458]], { curve: true, w: 1.6 });
    p.line([[372, 449], [371, 438]], { w: 1.6 });
    p.line([[376, 451], [381, 440]], { w: 1.6 });
    p.dot(371, 437, 2.2);
    p.dot(381, 439, 2.2);
  }
  const ink = on('inkwell') ? '#b5473c' : '#385a84';
  p.rect(216, 478, 22, 20, { f: ink, r: 4 });
  p.rect(221, 471, 12, 8, { f: '#d9a441', d: 1 });
  p.tube([[228, 472], [236, 448], [250, 430]], 3, '#fdf4dc', { ow: 2.4 });
  if (!on('bell')) {
    p.rect(382, 490, 36, 7, { f: '#6b3a2a', r: 2 });
    p.blob([[385, 490], [388, 474], [400, 467], [412, 474], [415, 490]], { f: '#f2c14e' });
    p.ell(400, 465, 4, 4, { f: '#b98646', d: 0 });
  }
}

function fish(p, x, y, s, c, o = {}) {
  p.at(x, y, { s, flip: o.flip }, () => {
    p.poly([[-16, 0], [-32, -12], [-28, 0], [-32, 12]], { f: darker(c, 0.1) });
    p.blob([[-20, 0], [-6, -14], [12, -13], [24, 0], [12, 12], [-6, 13]], { f: c });
    if (o.bands) for (const b of [-6, 3]) p.line([[b, -12], [b + 3, 0], [b, 12]], { s: o.bands, w: 4, curve: true });
    p.poly([[-4, -13], [6, -24], [10, -12]], { f: darker(c, 0.1) });
    p.ell(14, -3, 4.6, 4.6, { f: '#fff8e0', d: 0, w: 1.1 });
    p.dot(15, -3, 2.3);
    p.line([[22, 4], [17, 6]], { w: 1.4 });
  });
}

function readers(p, on) {
  // the queue at the left end of the desk
  fish(p, 56, 566, 1.35, '#f2c14e');
  fish(p, 122, 606, 1.15, '#7fc7a0', { bands: '#2f6f73' });
  fish(p, 40, 618, 0.95, '#e98a7a');
  if (on('minnow')) fish(p, 124, 548, 0.8, '#c7b6e8');
  // angelfish overhead
  p.at(176, 106, { s: 0.92, flip: on('angelfish') }, () => {
    p.poly([[-4, -8], [6, -32], [14, -8]], { f: '#e9e0c4' });
    p.poly([[-4, 8], [6, 32], [14, 8]], { f: '#e9e0c4' });
    p.poly([[-14, 0], [-28, -10], [-25, 0], [-28, 10]], { f: '#f2a23c' });
    p.blob([[-18, 0], [0, -16], [22, 0], [0, 16]], { f: '#fdf4dc' });
    for (const b of [-6, 4]) p.line([[b, -12], [b + 2, 0], [b, 12]], { s: '#2a1a22', w: 4, curve: true });
    p.dot(13, -2, 2.4);
  });
  // seahorse at the right end
  p.at(534, 588, { s: 1.18 }, () => {
    p.tube([[0, -6], [10, 14], [2, 32], [-12, 28], [-10, 18]], 8, '#f0b35a');
    p.blob([[-12, -36], [6, -50], [18, -34], [16, -10], [4, 6], [-8, -2], [-14, -18]], { f: '#f0b35a' });
    for (const k of [0, 1, 2]) p.line([[-11, -26 + k * 8], [2, -24 + k * 8]], { w: 1.3 });
    p.blob([[14, -40], [30, -34], [26, -24], [32, -16], [16, -18]], { f: '#e5894f' });
    p.blob([[-30, -58], [-10, -64], [-4, -78], [14, -78], [20, -62], [8, -48], [-10, -50], [-29, -50]], { f: '#f0b35a' });
    p.poly([[2, -78], [6, -92], [11, -80], [19, -88], [18, -72]], { f: '#e5894f' });
    p.dot(0, -64, 3.2);
    p.dot(1, -65.2, 1.1, '#fff');
    p.blob([[-14, -48], [4, -44], [18, -50], [19, -40], [2, -34], [-14, -38]], { f: '#b5473c' });
    p.poly([[-8, -38], [2, -37], [0, -12], [-12, -14]], { f: '#b5473c' });
    if (on('patch')) p.rect(-9, -30, 8, 8, { f: '#f2d27a', d: 0, w: 1.2 });
  });
  // crab with a picture book
  p.at(304, 610, { s: 1.12 }, () => {
    for (const k of [-1, 1]) {
      for (const j of [0, 1, 2]) p.line([[k * 24, 6 + j * 4], [k * (38 + j * 2), 2 + j * 8], [k * (42 + j), 14 + j * 7]], { w: 4.4, s: '#a63a2c' });
      p.tube([[k * 26, -4], [k * 44, -12], [k * 41, -26]], 6, '#d4513a');
      p.blob([[k * 34, -26], [k * 30, -42], [k * 40, -36], [k * 50, -44], [k * 50, -26]], { f: '#d4513a' });
      p.line([[k * 17, -12], [k * 21, -26]], { w: 2.4 });
      p.ell(k * 21, -28, 5, 5, { f: '#fff8e0', d: 0 });
      p.dot(k * 21, -27, 2.4);
    }
    p.blob([[-32, 2], [-20, -16], [20, -16], [32, 2], [18, 18], [-18, 18]], { f: '#d4513a' });
    if (on('crabhat')) {
      p.rect(-11, -42, 22, 22, { f: '#3c3350' });
      p.rect(-11, -28, 22, 6, { f: '#f2c14e', d: 0 });
      p.ell(0, -19, 18, 4.4, { f: '#3c3350' });
    }
    p.poly([[-22, -2], [0, 4], [22, -2], [22, 18], [0, 24], [-22, 18]], { f: '#3f7fb5' });
    p.line([[0, 4], [0, 24]], { w: 1.6 });
    p.star(-11, 9, 6, { f: '#f2c14e', w: 1 });
  });
}

function bubbles(p) {
  const c = p.ctx;
  for (const [x, y, r] of [[214, 232, 6], [222, 214, 4], [390, 236, 7], [402, 222, 4], [180, 528, 5], [428, 536, 6], [440, 520, 4], [84, 530, 6], [92, 516, 4], [494, 530, 5], [270, 560, 4], [12, 590, 6], [584, 500, 6], [576, 484, 4], [188, 250, 4], [112, 116, 5], [121, 104, 3.5]]) {
    c.globalAlpha = 0.85;
    p.ell(x, y, r, r, { s: '#d8fff4', w: 1.6 });
    p.dot(x - r * 0.35, y - r * 0.35, r * 0.24, '#fff');
    c.globalAlpha = 1;
  }
}
