// Lot: "Tea with the Dragon". A very small knight has come to the mountain, and has been asked to stay for cake.
import { lighter, darker, hash } from '../pen.js';
import { folk } from '../folk.js';
import { teapot, moon } from '../props.js';

const SCALE = '#3f9a86';
const BELLY = '#f0d9a0';
const GOLD = '#f2bf45';

export default {
  id: 'dragon-tea',
  title: 'Tea with the Dragon',
  by: 'Isolde Ember',
  slips: [
    { id: 'flag', kind: 'taken', tier: 2, name: 'the flag on the far castle' },
    { id: 'goblet', kind: 'taken', tier: 1, name: 'the goblet on the hoard' },
    { id: 'sword', kind: 'taken', tier: 1, name: 'the sword in the gold' },
    { id: 'candle', kind: 'taken', tier: 2, name: 'a candle from the iron ring' },
    { id: 'steam', kind: 'taken', tier: 3, name: "the steam off the dragon's cup" },
    { id: 'bat', kind: 'added', tier: 1, name: 'a bat asleep on the ceiling' },
    { id: 'bow', kind: 'added', tier: 1, name: "a bow on the dragon's tail" },
    { id: 'pot', kind: 'added', tier: 2, name: 'a third teapot on the ledge' },
    { id: 'cherry', kind: 'added', tier: 3, name: 'a cherry on the bun' },
    { id: 'spider', kind: 'added', tier: 2, name: 'a spider on a thread' },
    { id: 'gem', kind: 'dyed', tier: 1, name: 'the great gem' },
    { id: 'plume', kind: 'dyed', tier: 2, name: "the knight's plume" },
    { id: 'cushion', kind: 'dyed', tier: 1, name: 'the tasselled cushion' },
    { id: 'banner', kind: 'dyed', tier: 2, name: 'the stripe on the banner' },
    { id: 'egg', kind: 'dyed', tier: 3, name: 'the spots on the egg' },
    { id: 'shield', kind: 'turned', tier: 1, name: 'the sun shield' },
    { id: 'harp', kind: 'turned', tier: 2, name: 'the little harp' },
    { id: 'moon', kind: 'turned', tier: 2, name: 'the new moon' },
    { id: 'crown', kind: 'turned', tier: 3, name: 'the lean of the crown' },
    { id: 'sitter', kind: 'turned', tier: 3, name: "the portrait's sitter" },
  ],
  draw(p, on) {
    cave(p);
    mouth(p, on);
    ceiling(p, on);
    ledge(p, on);
    wing(p);
    hoard(p);
    dragon(p, on);
    treasure(p, on);
    guest(p, on);
  },
};

function cave(p) {
  p.wash(0, 0, 600, 640, [[0, '#3a2a56'], [0.5, '#5a3f6e'], [1, '#6e4560']]);
  for (const [x, y, rx, ry, c] of [[70, 210, 110, 80, '#4c3766'], [210, 150, 100, 90, '#453160'], [560, 330, 110, 120, '#4c3766'], [60, 400, 120, 90, '#553c6a'], [330, 330, 150, 90, '#644873']]) p.ell(x, y, rx, ry, { f: c, s: '#33244c', w: 1.4, d: 8, hatch: false });
  p.dabs(0, 60, 600, 380, 60, (x, y, k) => p.line([[x, y], [x + 8 + k * 10, y + 2]], { s: '#33244c', w: 1.2 }), 4);
  p.glow(250, 470, 330, '#ffb84d', 0.42);
}

function mouth(p, on) {
  const hole = p.curvePath([[352, 214], [346, 130], [388, 62], [470, 40], [550, 70], [584, 150], [572, 226], [470, 246]]);
  p.clip(hole, () => {
    p.wash(340, 30, 250, 230, [[0, '#2f3f86'], [0.45, '#c0648c'], [0.8, '#ffc27a'], [1, '#ffe0a0']]);
    for (const [x, y] of [[380, 98], [420, 62], [470, 70], [546, 96], [500, 110], [440, 108]]) p.star(x, y, 3.4, { f: '#fff3c9', s: false }, 4, 0.35);
    p.at(532, 108, { flip: on('moon') }, () => moon(p, 0, 0, 24, { crescent: true }));
    p.poly([[330, 250], [372, 168], [402, 200], [440, 150], [500, 214], [540, 176], [600, 250]], { f: '#7b5a94', s: '#503a6a', d: 5 });
    p.poly([[428, 166], [440, 150], [454, 167], [444, 172], [437, 166]], { f: '#fbeedd', s: false, d: 0 });
    p.blob([[330, 250], [380, 214], [450, 222], [520, 206], [600, 232], [600, 260], [330, 260]], { f: '#4a6a5c', d: 4 });
    // the far castle
    for (const [x, y, w, h] of [[462, 176, 16, 40], [480, 162, 20, 54], [502, 180, 15, 36]]) {
      p.rect(x, y, w, h, { f: '#e9cfa8', w: 1.3, d: 3, hatch: false });
      p.poly([[x - 3, y], [x + w + 3, y], [x + w / 2, y - 19]], { f: '#a6473f', w: 1.3, d: 2 });
      p.rect(x + w / 2 - 2, y + 11, 4, 7, { f: '#ffd772', w: 0.8, d: 0 });
    }
    if (!on('flag')) {
      p.line([[490, 143], [490, 122]], { w: 1.8 });
      p.poly([[490, 122], [512, 127], [490, 134]], { f: '#f2bf45', w: 1.2, d: 0 });
    }
  });
  p.put(hole, { w: 3 });
  for (let i = 0; i < 12; i++) {
    const t = -2.75 + i * 0.47;
    const [x, y] = [464 + Math.cos(t) * 122, 144 + Math.sin(t) * 108];
    p.ell(x, y, 17 + hash(i, 2) * 8, 13 + hash(i, 3) * 6, { f: ['#6a4d7c', '#5f4472', '#765787'][i % 3], d: 4, hatch: false });
  }
}

function ceiling(p, on) {
  for (const [x, w, h] of [[14, 40, 66], [62, 30, 40], [112, 36, 58], [176, 26, 34], [316, 40, 74], [356, 24, 36], [588, 34, 60]]) p.poly([[x - w / 2, -6], [x + w / 2, -6], [x + 3, h], [x - 2, h + 4]], { f: '#584070', d: 5 });
  // iron ring of candles
  for (const k of [-1, 1]) p.line([[238, -6], [238 + k * 50, 72]], { w: 2.4 });
  p.ell(238, 76, 58, 13, { s: '#2a1a22', w: 8 });
  p.ell(238, 76, 58, 13, { s: '#7d6a86', w: 4 });
  [[184, 70], [212, 82], [240, 85], [268, 82], [294, 70]].forEach(([x, y], i) => {
    if (i === 3 && on('candle')) return;
    p.glow(x, y - 28, 26, '#ffd772', 0.75);
    p.rect(x - 5, y - 18, 10, 20, { f: '#fdf1d4', w: 1.4, d: 2, hatch: false });
    p.blob([[x - 4, y - 20], [x, y - 33], [x + 4, y - 20], [x, y - 18]], { f: '#ffb84d', w: 1.1, d: 0 });
  });
  if (on('bat')) p.at(146, 2, { s: 1.15 }, () => {
    p.blob([[-13, 8], [-17, 34], [0, 48], [17, 34], [13, 8], [0, 4]], { f: '#6a5a8e' });
    p.blob([[-13, 10], [-3, 14], [-4, 42], [-16, 33]], { f: '#51436f' });
    p.blob([[13, 10], [3, 14], [4, 42], [16, 33]], { f: '#51436f' });
    p.ell(0, 46, 10, 9, { f: '#8171a8' });
    for (const k of [-1, 1]) {
      p.poly([[k * 3, 53], [k * 11, 50], [k * 9, 63]], { f: '#8171a8', d: 0 });
      p.line([[k * 5 - 2, 46], [k * 5, 44], [k * 5 + 2, 46]], { curve: true, w: 1.3 });
    }
  });
  if (on('spider')) {
    p.line([[330, 76], [330, 138]], { s: '#e9dff2', w: 1.2 });
    for (const k of [-1, 1]) for (const j of [0, 1, 2, 3]) p.line([[330, 146], [330 + k * 10, 138 + j * 5], [330 + k * 14, 146 + j * 5]], { w: 1.5 });
    p.ell(330, 147, 7, 8, { f: '#3a2a3e', d: 1 });
    p.dot(327, 149, 1.5, '#fff');
    p.dot(333, 149, 1.5, '#fff');
  }
}

function ledge(p, on) {
  // a banner, a portrait, and the dragon's other teapots
  p.rect(22, 84, 58, 5, { f: '#b98646', d: 0 });
  p.poly([[27, 89], [75, 89], [75, 168], [51, 152], [27, 168]], { f: '#a6473f' });
  p.poly([[44, 89], [58, 89], [58, 156], [51, 152], [44, 156]], { f: on('banner') ? '#5aa0c9' : '#f2d27a', d: 0, w: 1.2 });
  p.star(51, 112, 11, { f: '#fbf2d8', w: 1.2 });
  p.rect(98, 96, 56, 64, { f: '#c98f3c' });
  p.rect(105, 103, 42, 50, { f: '#d8c8a2', d: 0, w: 1.2 });
  p.clip(p.roundPath(105, 103, 42, 50, 0), () => p.at(126, 103, { flip: on('sitter') }, () => {
    p.blob([[-18, 52], [-12, 34], [8, 34], [16, 52]], { f: '#3b6f8f', d: 2 });
    p.blob([[-12, 12], [2, 8], [10, 14], [20, 22], [10, 28], [-2, 34], [-12, 26]], { f: '#8fbf63', d: 2 });
    p.dot(4, 17, 2);
    p.line([[-6, 10], [-12, 4]], { w: 2.4 });
    p.line([[2, 8], [-2, 1]], { w: 2.4 });
  }));
  p.poly([[0, 232], [176, 226], [190, 238], [170, 254], [0, 262]], { f: '#7d5c8e' });
  teapot(p, 36, 231, 0.86, '#5f8fb5', { band: '#f5e7c8' });
  teapot(p, 104, 229, 0.74, '#d98aa0', { knob: '#fff3d0' });
  if (on('pot')) teapot(p, 158, 227, 0.6, '#e2b04a', { knob: '#a6473f' });
}

function wing(p) {
  p.blob([[372, 330], [402, 246], [470, 224], [566, 262], [592, 342], [560, 330], [540, 372], [502, 344], [476, 388], [438, 352], [404, 392]], { f: '#2f7a72' });
  for (const pts of [[[398, 262], [470, 290], [540, 372]], [[398, 262], [444, 300], [476, 388]], [[398, 262], [500, 268], [592, 342]]]) p.line(pts, { curve: true, w: 2.6, s: '#1d4f52' });
}

function hoard(p) {
  p.blob([[-20, 660], [-20, 520], [60, 470], [170, 452], [300, 440], [420, 446], [530, 468], [620, 500], [620, 660]], { f: '#e0a437', d: 12, hatch: false });
  p.ctx.save();
  p.ctx.clip(p.curvePath([[-20, 660], [-20, 520], [60, 470], [170, 452], [300, 440], [420, 446], [530, 468], [620, 500], [620, 660]]));
  p.dabs(-10, 452, 620, 196, 250, (x, y, k, i) => {
    p.ell(x, y, 11, 6.5, { f: [GOLD, '#ffd873', '#e8ad3a', '#f7cb58'][i % 4], w: 1.1, d: 1.6, hatch: false, rot: (k - 0.5) * 0.7 });
    if (k > 0.45) p.line([[x - 4, y - 1], [x + 4, y - 1]], { s: '#b97f2a', w: 1.2 });
  }, 8);
  p.ctx.restore();
  p.glow(300, 500, 260, '#fff0b0', 0.22);
}

function dragon(p, on) {
  // tail, sweeping round the hoard to the right and back to the front
  p.taper([[462, 476], [552, 450], [580, 512], [524, 562], [424, 560], [362, 540], [318, 552]], 44, 13, { f: SCALE, d: 5 });
  p.poly([[326, 542], [292, 528], [300, 552], [290, 574], [326, 558]], { f: '#e5894f' });
  for (const [x, y] of [[536, 448], [570, 474], [584, 508], [560, 546]]) p.poly([[x - 8, y - 4], [x + 9, y - 16], [x + 10, y + 5]], { f: '#e5894f', w: 1.4, d: 2 });
  if (on('bow')) {
    for (const k of [-1, 1]) p.blob([[398, 552], [398 + k * 26, 534], [398 + k * 27, 566]], { f: '#e0527a' });
    p.ell(398, 552, 7, 8, { f: '#f28aa6' });
  }
  // back spines and body
  for (const [x, y, r] of [[368, 232, 14], [398, 262, 16], [428, 300, 17], [456, 344, 18], [476, 392, 17]]) p.poly([[x - r, y + 8], [x + r * 0.9, y - r], [x + r * 0.8, y + r]], { f: '#e5894f' });
  p.blob([[250, 306], [300, 234], [366, 250], [432, 316], [480, 400], [484, 478], [400, 502], [280, 500], [226, 462], [232, 384]], { f: SCALE });
  p.blob([[252, 340], [290, 312], [330, 360], [352, 430], [330, 494], [270, 494], [236, 456], [238, 390]], { f: BELLY });
  for (const k of [0, 1, 2, 3, 4]) p.line([[242 - (k === 4 ? -14 : 0), 372 + k * 26], [290, 380 + k * 26], [338 + (k < 2 ? -8 + k * 8 : 6), 374 + k * 26]], { curve: true, s: '#c9a566', w: 2 });
  p.dabs(370, 320, 90, 130, 16, (x, y) => p.line([[x - 6, y], [x, y + 5], [x + 6, y]], { curve: true, s: '#2a7166', w: 2 }), 3);
  // haunch and foot
  p.blob([[370, 440], [430, 400], [486, 440], [480, 500], [410, 516], [366, 496]], { f: lighter(SCALE, 0.08) });
  p.blob([[344, 494], [392, 482], [430, 500], [424, 520], [346, 518]], { f: SCALE });
  for (const k of [0, 1, 2]) p.poly([[348 + k * 18, 508], [344 + k * 18, 524], [358 + k * 18, 518]], { f: '#fbeedd', w: 1.3, d: 0 });
  // head
  for (const k of [0, 1]) p.blob([[292 + k * 34, 190 - k * 4], [300 + k * 40, 154], [324 + k * 46, 132], [320 + k * 40, 166], [314 + k * 32, 194]], { f: '#f0d9a0' });
  p.blob([[344, 206], [384, 196], [396, 216], [362, 232]], { f: '#e5894f' });
  p.blob([[172, 250], [196, 222], [244, 208], [280, 182], [330, 184], [358, 214], [350, 258], [316, 290], [262, 300], [206, 294], [176, 276]], { f: SCALE });
  p.blob([[176, 276], [210, 272], [262, 280], [316, 290], [262, 302], [206, 295]], { f: BELLY, d: 0, w: 1.4 });
  p.line([[182, 268], [214, 266], [252, 274], [280, 266]], { curve: true, w: 2.4 });
  p.ell(190, 244, 5, 4, { f: '#2a5a56', d: 0, w: 1.2 });
  p.ell(206, 238, 4, 3.4, { f: '#2a5a56', d: 0, w: 1.2 });
  p.ell(318, 260, 14, 9, { f: '#f0957a', s: false, d: 0 });
  for (const [x, y, r] of [[268, 218, 19], [314, 218, 20]]) {
    p.ell(x, y, r - 4, r - 3, { f: '#fffbe6', d: 2 });
    p.dot(x - 5, y + 2, 7);
    p.dot(x - 2.5, y - 1.5, 2.4, '#fff');
    p.ell(x, y, r, r, { s: '#c8483a', w: 3.6 });
  }
  p.line([[286, 216], [295, 216]], { s: '#c8483a', w: 3.6 });
  p.line([[254, 194], [280, 190]], { w: 3.6, s: '#22574f' });
  p.line([[304, 190], [332, 194]], { w: 3.6, s: '#22574f' });
  // the arm, and a very small cup held very carefully
  p.tube([[300, 350], [250, 372], [206, 350]], 24, lighter(SCALE, 0.06));
  p.at(180, 344, {}, () => {
    p.blob([[-17, -20], [17, -20], [12, 0], [0, 4], [-12, 0]], { f: '#fdf4dc' });
    p.line([[-16, -12], [0, -8], [16, -12]], { s: '#c8483a', w: 3, curve: true });
    p.line([[-16, -16], [-26, -17], [-25, -5], [-13, -3]], { curve: true, w: 5.4 });
    p.line([[-16, -16], [-26, -17], [-25, -5], [-13, -3]], { curve: true, w: 2.6, s: '#fdf4dc' });
  });
  if (!on('steam')) for (const k of [-1, 1]) p.line([[180 + k * 7, 316], [184 + k * 7, 306], [177 + k * 7, 296]], { curve: true, s: '#fff6e4', w: 3 });
  for (const k of [0, 1, 2]) p.tube([[204, 344 + k * 7], [192, 342 + k * 7]], 7, lighter(SCALE, 0.14));
}

function treasure(p, on) {
  // the sun shield
  p.at(556, 590, { r: on('shield') ? Math.PI + 0.12 : 0.12 }, () => {
    p.blob([[-32, -36], [0, -42], [32, -36], [30, 4], [0, 40], [-30, 4]], { f: '#3b6f8f' });
    p.blob([[-24, -29], [0, -34], [24, -29], [23, 2], [0, 30], [-23, 2]], { f: '#f5e3b8', d: 2 });
    p.star(0, -10, 15, { f: '#e5894f', w: 1.3 }, 9, 0.62);
    p.line([[-18, 10], [0, 16], [18, 10]], { s: '#3b6f8f', w: 4, curve: true });
  });
  if (!on('sword')) p.at(506, 474, { r: 0.22 }, () => {
    p.poly([[-5, -52], [5, -52], [4, 18], [-4, 18]], { f: '#dfe6ea', d: 2 });
    p.rect(-19, -60, 38, 8, { f: '#c98f3c', r: 3 });
    p.rect(-4.5, -82, 9, 23, { f: '#8b3f57', d: 2 });
    p.ell(0, -86, 7, 7, { f: GOLD });
  });
  // a crown, leaning one way or the other
  p.at(216, 588, { r: on('crown') ? 0.34 : -0.28 }, () => {
    p.poly([[-25, 8], [-29, -24], [-14, -8], [0, -30], [14, -8], [29, -24], [25, 8]], { f: '#ffd45c' });
    p.rect(-26, 4, 52, 10, { f: '#f0b53a' });
    for (const [a, c] of [[-14, '#c8483a'], [0, '#3b6f8f'], [14, '#c8483a']]) p.ell(a, 9, 3.6, 3.2, { f: c, d: 0, w: 1 });
  });
  const gem = on('gem') ? '#4a90d0' : '#d8405a';
  p.at(302, 606, {}, () => {
    p.poly([[-30, -10], [-16, -28], [16, -28], [30, -10], [0, 26]], { f: gem });
    p.poly([[-30, -10], [-10, -10], [0, 26]], { f: lighter(gem, 0.3), d: 0, w: 1.2 });
    p.poly([[-10, -10], [0, -28], [10, -10]], { f: lighter(gem, 0.5), d: 0, w: 1.2 });
    p.poly([[10, -10], [30, -10], [0, 26]], { f: darker(gem, 0.12), d: 0, w: 1.2 });
  });
  if (!on('goblet')) p.at(454, 606, { r: -0.12 }, () => {
    p.blob([[-16, -36], [16, -36], [12, -12], [0, -6], [-12, -12]], { f: '#f7cb58' });
    p.rect(-3.5, -8, 7, 14, { f: '#f0b53a', d: 1 });
    p.ell(0, 8, 14, 5, { f: '#f7cb58' });
    p.ell(0, -24, 5, 5, { f: '#3f9a6a', d: 0 });
  });
  p.at(392, 606, { flip: on('harp') }, () => {
    p.tube([[-18, 18], [-20, -20], [-4, -34], [20, -26]], 6, '#c98f3c');
    p.tube([[20, -26], [14, 0], [-18, 18]], 7, '#b5703c');
    for (const k of [0, 1, 2, 3]) p.line([[-14 + k * 8, -25 - (k < 2 ? k * 4 : 4 - k)], [-12 + k * 7.6, 14 - k * 5]], { w: 1.2, s: '#fff3d0' });
  });
  // the egg on its cushion
  const pad = on('cushion') ? '#4f8f6a' : '#8b3f87';
  p.blob([[92, 616], [100, 600], [134, 596], [170, 600], [178, 616], [168, 630], [134, 634], [102, 630]], { f: pad });
  for (const x of [93, 177]) p.ell(x, 618, 5, 5, { f: GOLD });
  p.blob([[116, 598], [118, 572], [134, 554], [150, 572], [152, 598], [134, 608]], { f: '#f3ead2' });
  for (const [x, y, r] of [[126, 582, 4], [140, 574, 3.4], [143, 592, 4.4], [129, 597, 3]]) p.dot(x, y, r, on('egg') ? '#e0782f' : '#5fa8a0');
}

function guest(p, on) {
  // a stool, a small round table, and the knight, who is trying to remember how one holds a saucer
  p.rect(46, 530, 54, 12, { f: '#8b5a3c' });
  for (const x of [52, 86]) p.rect(x, 540, 8, 28, { f: '#74482f', d: 2 });
  folk(p, 72, 542, { sp: 'mouse', coat: '#9fb0bd', right: 'hold', belt: '#8b3f57', boots: '#7f8f9c', trousers: '#8696a4', hold: (q, x, y) => {
    q.ell(x - 8, y + 2, 15, 4.5, { f: '#fdf4dc' });
    q.blob([[x - 17, y - 11], [x + 1, y - 11], [x - 2, y], [x - 14, y]], { f: '#fdf4dc' });
  } });
  p.at(72, 542, {}, () => {
    p.blob([[-25, -80], [-21, -102], [0, -110], [21, -102], [25, -80], [12, -86], [0, -84], [-12, -86]], { f: '#b9c6cf' });
    p.line([[0, -109], [0, -85]], { w: 1.6 });
    const feather = on('plume') ? '#5b8fd0' : '#e0527a';
    p.blob([[-2, -108], [-10, -130], [-34, -138], [-48, -122], [-30, -122], [-14, -112]], { f: feather });
  });
  p.ell(150, 516, 40, 10, { f: '#b5703c' });
  p.rect(146, 522, 8, 40, { f: '#8b5a3c' });
  p.ell(150, 562, 18, 5, { f: '#8b5a3c' });
  p.ell(138, 509, 17, 5, { f: '#fdf4dc' });
  p.blob([[124, 507], [126, 495], [138, 489], [150, 495], [152, 507]], { f: '#d99a55' });
  p.line([[128, 500], [138, 496], [148, 500]], { curve: true, s: '#fff3d0', w: 3 });
  if (on('cherry')) {
    p.ell(138, 484, 6.5, 6.5, { f: '#d8304a', d: 1 });
    p.line([[138, 478], [143, 469]], { w: 1.8 });
  }
  p.rect(168, 494, 14, 16, { f: '#f5ead0', r: 3 });
  p.line([[170, 501], [180, 501]], { s: '#c8483a', w: 2.6 });
}
