// Lot: "The Clockmender's Attic". A mole who mends time for a living, one minute before all of it strikes.
import { lighter, darker, hash } from '../pen.js';
import { folk } from '../folk.js';
import { clockFace, lantern, jar } from '../props.js';

const WALL = '#3f6a66';
const WOOD = '#8f5a38';
const BRASS = '#dba648';

export default {
  id: 'clockmender',
  title: "The Clockmender's Attic",
  by: 'Tobias Pendle',
  slips: [
    { id: 'weight', kind: 'taken', tier: 2, name: 'a weight off the cuckoo clock' },
    { id: 'oilcan', kind: 'taken', tier: 1, name: 'the oil can' },
    { id: 'finial', kind: 'taken', tier: 2, name: 'the knob on the tall clock' },
    { id: 'screwdriver', kind: 'taken', tier: 3, name: 'a screwdriver from the rack' },
    { id: 'cogwheel', kind: 'taken', tier: 1, name: 'the great cog on the beam' },
    { id: 'cuckoo', kind: 'added', tier: 1, name: 'the cuckoo, out early' },
    { id: 'cobweb', kind: 'added', tier: 2, name: 'a cobweb under the rafter' },
    { id: 'mousehole', kind: 'added', tier: 2, name: 'a mouse at the skirting' },
    { id: 'stamp', kind: 'added', tier: 3, name: 'a seal on the letter' },
    { id: 'flower', kind: 'added', tier: 1, name: "a flower in the mender's cap" },
    { id: 'apron', kind: 'dyed', tier: 1, name: "the mender's apron" },
    { id: 'bob', kind: 'dyed', tier: 2, name: 'the pendulum bob' },
    { id: 'alarm', kind: 'dyed', tier: 1, name: 'the alarm clock' },
    { id: 'pane', kind: 'dyed', tier: 3, name: 'a pane in the round window' },
    { id: 'book', kind: 'dyed', tier: 3, name: 'a book under the lamp' },
    { id: 'bigclock', kind: 'turned', tier: 2, name: 'the hands of the tall clock' },
    { id: 'shelfclock', kind: 'turned', tier: 3, name: 'the hands of the mantel clock' },
    { id: 'train', kind: 'turned', tier: 1, name: 'the clockwork train' },
    { id: 'hourglass', kind: 'turned', tier: 2, name: 'the run of the hourglass' },
    { id: 'owl', kind: 'turned', tier: 2, name: 'the wind-up owl' },
  ],
  draw(p, on) {
    attic(p, on);
    roundWindow(p, on);
    beam(p, on);
    tallClock(p, on);
    cuckooClock(p, on);
    wallOfClocks(p, on);
    shelf(p, on);
    bench(p, on);
    mender(p, on);
    benchTop(p, on);
    floorToys(p, on);
  },
};

function attic(p, on) {
  p.wash(0, 0, 600, 640, [[0, '#2f5554'], [0.6, WALL], [1, '#57776a']]);
  for (let x = 14; x < 600; x += 34) p.line([[x, 90], [x, 540]], { s: '#33595a', w: 1.6 });
  p.dabs(0, 110, 600, 400, 46, (x, y) => p.star(x, y, 5, { f: '#5a8a7d', s: false }, 4, 0.4), 12);
  p.poly([[-5, -5], [170, -5], [-5, 168]], { f: '#6e4530' });
  p.poly([[605, -5], [430, -5], [605, 168]], { f: '#6e4530' });
  for (const k of [0, 1, 2, 3]) {
    p.line([[-5, 34 + k * 36], [36 + k * 36, -5]], { w: 2, s: '#4c2d24' });
    p.line([[605, 34 + k * 36], [564 - k * 36, -5]], { w: 2, s: '#4c2d24' });
  }
  p.poly([[-5, 154], [160, -5], [184, -5], [-5, 180]], { f: WOOD });
  p.poly([[605, 154], [440, -5], [416, -5], [605, 180]], { f: WOOD });
  p.rect(-5, 536, 610, 110, { f: '#9a6240' });
  for (const [y, o] of [[558, 0], [584, 60], [612, 20]]) {
    p.line([[-5, y], [605, y]], { w: 1.7, s: '#6b402c' });
    for (let x = 40 + o; x < 600; x += 130) p.line([[x, y], [x, y + 26]], { w: 1.5, s: '#6b402c' });
  }
  p.rect(-5, 524, 610, 15, { f: '#74482f' });
  if (on('cobweb')) p.at(500, 100, {}, () => {
    for (const t of [0.25, 0.6, 0.95, 1.3, 1.65]) p.line([[60, -30], [60 - Math.sin(t) * 62, -30 + Math.cos(t) * 62]], { s: '#e8efe6', w: 1.3 });
    for (const r of [20, 36, 52]) p.line([0.25, 0.6, 0.95, 1.3, 1.65].map((t, i) => [60 - Math.sin(t) * (r - (i % 2) * 3), -30 + Math.cos(t) * (r - (i % 2) * 3)]), { s: '#e8efe6', w: 1.2, curve: true });
  });
}

function roundWindow(p, on) {
  p.glow(300, 116, 190, '#ffd98a', 0.5);
  p.ell(300, 116, 78, 76, { f: WOOD });
  const cols = ['#f7c65a', '#f2a25a', '#8fc4c0', '#f7dd92', '#e98a6a', '#a9cfa0', '#f5c06a', '#7fb3c9'];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const b = ((i + 1) / 8) * Math.PI * 2;
    const c = (a + b) / 2;
    p.poly([[300 + Math.cos(a) * 26, 116 + Math.sin(a) * 26], [300 + Math.cos(a) * 64, 116 + Math.sin(a) * 62], [300 + Math.cos(c) * 67, 116 + Math.sin(c) * 65], [300 + Math.cos(b) * 64, 116 + Math.sin(b) * 62], [300 + Math.cos(b) * 26, 116 + Math.sin(b) * 26]], { f: i === 5 && on('pane') ? '#b06ac0' : cols[i], d: 2, hatch: false, w: 2.4 });
  }
  p.ell(300, 116, 26, 26, { f: '#fff0bd', d: 2, w: 2.6 });
  p.star(300, 116, 16, { f: '#f2a25a', w: 1.2 }, 8, 0.5);
}

function gear(p, x, y, r, c, n = 10, o = {}) {
  p.star(x, y, r, { f: c, d: Math.min(5, r * 0.16) }, n, 0.82, o.rot || 0);
  p.ell(x, y, r * 0.64, r * 0.64, { f: darker(c, 0.16), w: 1.4, d: 0 });
  for (let i = 0; i < 4; i++) p.line([[x, y], [x + Math.cos(i * 1.571 + 0.4) * r * 0.62, y + Math.sin(i * 1.571 + 0.4) * r * 0.62]], { w: r * 0.16, s: lighter(c, 0.15) });
  p.ell(x, y, r * 0.2, r * 0.2, { f: lighter(c, 0.4), w: 1.3, d: 0 });
}

function beam(p, on) {
  p.rect(-5, 206, 610, 16, { f: WOOD });
  gear(p, 196, 196, 26, '#b98646', 12);
  if (!on('cogwheel')) gear(p, 414, 190, 35, BRASS, 14);
  gear(p, 374, 212, 15, '#a56a4a', 9);
  gear(p, 228, 214, 14, '#d9c08a', 9);
  for (const [x, y] of [[252, 226], [348, 226]]) lantern(p, x, y, { s: 0.94, c: '#a6473f' });
}

function tallClock(p, on) {
  // the long-case clock on the left
  p.rect(22, 258, 94, 268, { f: '#7a4630' });
  p.rect(14, 516, 110, 20, { f: '#643826' });
  p.blob([[12, 260], [14, 190], [40, 176], [68, 158], [96, 176], [122, 190], [124, 260]], { f: '#8f5638' });
  if (!on('finial')) {
    p.ell(68, 152, 9, 10, { f: BRASS });
    p.poly([[63, 145], [68, 126], [73, 145]], { f: BRASS, d: 1 });
  }
  clockFace(p, 68, 220, 35, on('bigclock') ? 1 : 11, on('bigclock') ? 40 : 59, { rim: BRASS });
  p.rect(40, 280, 56, 196, { f: '#3a2430', r: 4 });
  p.line([[68, 280], [78, 420]], { w: 4.4 });
  p.line([[68, 280], [78, 420]], { w: 2, s: BRASS });
  p.ell(79, 430, 17, 17, { f: on('bob') ? '#7fb5c9' : '#f2c14e' });
  p.ell(79, 430, 8, 8, { s: '#fff3d0', w: 1.8 });
  for (const [x, l] of [[52, 90], [60, 60]]) {
    p.line([[x, 282], [x, 282 + l]], { w: 1.2, s: '#d9c08a' });
    p.rect(x - 5, 282 + l, 10, 28, { f: BRASS, r: 3 });
  }
  p.rect(40, 280, 56, 196, { r: 4, w: 2.4 });
  p.line([[86, 290], [60, 330]], { s: '#ffffff55', w: 4 });
}

function cuckooClock(p, on) {
  p.at(172, 296, {}, () => {
    p.poly([[-44, -18], [0, -58], [44, -18], [36, -10], [0, -42], [-36, -10]], { f: '#74482f' });
    p.poly([[-31, -14], [0, -42], [31, -14], [31, 44], [-31, 44]], { f: '#a9683f' });
    for (const [x, y, r] of [[-38, 12, 2.7], [38, 12, 0.4], [-34, 36, 2.4], [34, 36, 0.7]]) p.at(x, y, { r }, () => p.blob([[0, 0], [8, -6], [20, 0], [8, 6]], { f: '#6a9a54' }));
    p.rect(-10, -26, 20, 20, { f: '#3a2430', r: 8 });
    if (on('cuckoo')) {
      p.tube([[0, -14], [-18, -18]], 4, '#d9c08a', { straight: true });
      p.blob([[-10, -22], [-22, -30], [-34, -24], [-30, -12], [-14, -10]], { f: '#4f90c0' });
      p.poly([[-33, -24], [-43, -20], [-32, -17]], { f: '#f2a23c', d: 0 });
      p.dot(-27, -22, 2);
    } else {
      p.rect(-10, -26, 10, 20, { f: '#c98a5a', d: 1 });
      p.rect(0, -26, 10, 20, { f: '#c98a5a', d: 1 });
    }
    clockFace(p, 0, 18, 21, 11, 58, { rim: '#6b402c' });
    for (const [x, l, id] of [[-16, 70, ''], [14, 52, 'weight']]) {
      if (id && on(id)) continue;
      p.line([[x, 44], [x, 44 + l]], { w: 1.4 });
      p.blob([[x - 6, 44 + l], [x + 6, 44 + l], [x + 5, 72 + l], [x, 80 + l], [x - 5, 72 + l]], { f: '#b98646' });
    }
  });
}

function wallOfClocks(p, on) {
  clockFace(p, 262, 290, 23, 11, 59, { rim: '#a6473f' });
  clockFace(p, 342, 284, 27, 12, 1, { rim: '#4f7f9a', f: '#f5ead0' });
  clockFace(p, 298, 336, 18, 11, 58, { rim: BRASS });
  p.rect(246, 340, 24, 34, { f: '#d9c08a', r: 4 });
  clockFace(p, 258, 354, 10, 12, 0, { rim: '#8f5638' });
}

function shelf(p, on) {
  p.rect(404, 246, 190, 10, { f: WOOD });
  p.rect(404, 336, 190, 10, { f: WOOD });
  p.rect(404, 426, 190, 10, { f: WOOD });
  // top: the mantel clock, jars of hands and springs
  p.blob([[416, 246], [418, 216], [440, 198], [472, 198], [494, 216], [496, 246]], { f: '#6b3a3a' });
  clockFace(p, 456, 222, 20, on('shelfclock') ? 4 : 11, on('shelfclock') ? 20 : 57, { rim: BRASS });
  jar(p, 518, 246, 24, 40, '#d9a441', { label: true });
  jar(p, 546, 246, 20, 32, '#8fa4b0');
  jar(p, 574, 246, 24, 44, '#b5703c', { label: true });
  // middle: a wind-up owl and an hourglass
  p.at(440, 336, { flip: on('owl') }, () => {
    p.blob([[-20, -2], [-24, -32], [-14, -52], [14, -52], [24, -32], [20, -2], [0, 2]], { f: '#c98f3c' });
    for (const k of [-1, 1]) {
      p.poly([[k * 8, -50], [k * 20, -62], [k * 19, -44]], { f: '#c98f3c', d: 1 });
      p.ell(k * 9, -38, 9, 9, { f: '#fff3d0', d: 1 });
      p.dot(k * 9 - 2, -37, 4);
    }
    p.poly([[-4, -30], [4, -30], [0, -22]], { f: '#e5694f', d: 0 });
    for (const [x, y] of [[-8, -14], [0, -12], [8, -14]]) p.line([[x - 4, y], [x, y + 4], [x + 4, y]], { curve: true, w: 1.5 });
    p.line([[21, -22], [34, -22]], { w: 4, s: '#6b402c' });
    p.ell(38, -28, 6, 6, { s: BRASS, w: 4 });
    p.ell(38, -16, 6, 6, { s: BRASS, w: 4 });
  });
  p.at(508, 308, {}, () => {
    for (const y of [-27, 21]) p.rect(-20, y, 40, 7, { f: '#8b4a35' });
    p.blob([[-14, -20], [14, -20], [11, -8], [2, 0], [11, 9], [14, 21], [-14, 21], [-11, 9], [-2, 0], [-11, -8]], { f: '#e4f1ea' });
    if (on('hourglass')) {
      p.poly([[-11, -15], [11, -15], [8, -7], [1, -1], [-1, -1], [-8, -7]], { f: '#f2a23c', s: false, d: 0 });
      p.poly([[-7, 20], [7, 20], [0, 15]], { f: '#f2a23c', s: false, d: 0 });
    } else {
      p.poly([[-12, 20], [12, 20], [9, 10], [0, 3], [-9, 10]], { f: '#f2a23c', s: false, d: 0 });
      p.poly([[-4, -6], [4, -6], [0, -1]], { f: '#f2a23c', s: false, d: 0 });
    }
    for (const x of [-17, 17]) p.line([[x, -20], [x, 21]], { w: 2.6, s: '#8b4a35' });
  });
  gear(p, 556, 312, 23, '#9aa7a4', 11);
  gear(p, 580, 326, 11, BRASS, 8);
  // bottom: books and a lamp
  const cols = ['#b5473c', '#e7d3a2', '#385a84', '#7a9a52', '#c9744a', '#5b4a7a'];
  for (let i = 0; i < 6; i++) p.rect(412 + i * 13, 382 - hash(i, 5) * 10, 13, 44 + hash(i, 5) * 10, { f: i === 3 && on('book') ? '#e0527a' : cols[i], w: 1.3, d: 2, hatch: false });
  p.glow(540, 372, 50, '#ffe08a', 0.8);
  p.rect(532, 396, 16, 28, { f: BRASS });
  p.ell(540, 425, 22, 5, { f: BRASS });
  p.poly([[518, 398], [528, 366], [552, 366], [562, 398]], { f: '#f7dd92' });
}

function bench(p, on) {
  p.rect(150, 466, 300, 20, { f: '#b3754a' });
  p.rect(162, 486, 276, 54, { f: '#8a5336' });
  for (const x of [176, 268, 360]) {
    p.rect(x, 494, 74, 36, { f: '#a5673f' });
    p.ell(x + 37, 512, 6, 6, { f: BRASS });
  }
  // a rack of screwdrivers over the bench
  p.rect(206, 396, 72, 8, { f: WOOD });
  ['#c8483a', '#e7b04a', '#3f7f8a', '#7a9a52'].forEach((c, i) => {
    if (i === 2 && on('screwdriver')) return;
    p.rect(212 + i * 16, 384, 9, 17, { f: c, r: 3, w: 1.4 });
    p.line([[216.5 + i * 16, 404], [216.5 + i * 16, 424]], { w: 2.8, s: '#9fb0b5' });
  });
}

function mender(p, on) {
  folk(p, 330, 502, { sp: 'mole', s: 1.4, coat: '#b5653f', apron: on('apron') ? '#5f8fb5' : '#e7cf9a', specs: BRASS, left: 'hold', right: 'out', hat: 'cap', hatC: '#3c4f6a' });
  p.at(330, 502, { s: 1.4 }, () => {
    if (on('flower')) {
      for (let i = 0; i < 5; i++) p.ell(-15 + Math.cos(i * 1.257) * 6, -100 + Math.sin(i * 1.257) * 6, 4.6, 4.6, { f: '#f49ab5', w: 1, d: 0 });
      p.ell(-15, -100, 3.6, 3.6, { f: '#f7dd5a', w: 1, d: 0 });
    }
    // a jeweller's glass pushed up, and the watch in hand
    p.ell(-13, -32, 11, 11, { f: BRASS });
    p.ell(-13, -32, 8, 8, { f: '#fff6dc', d: 0, w: 1.1 });
    p.line([[-13, -32], [-13, -37]], { w: 1.4 });
    p.line([[-13, -32], [-10, -30]], { w: 1.4 });
    p.ell(-13, -45, 3, 3, { s: BRASS, w: 2 });
  });
}

function benchTop(p, on) {
  // redraw the bench edge over the mender's feet
  p.rect(150, 474, 300, 14, { f: '#b3754a' });
  p.rect(162, 488, 276, 52, { f: '#8a5336' });
  for (const x of [176, 268, 360]) {
    p.rect(x, 495, 74, 36, { f: '#a5673f' });
    p.ell(x + 37, 513, 6, 6, { f: BRASS });
  }
  if (!on('oilcan')) p.at(192, 474, {}, () => {
    p.blob([[-20, 0], [-18, -18], [0, -26], [18, -18], [20, 0]], { f: '#c8483a' });
    p.tube([[10, -22], [24, -36], [34, -40]], 3.4, '#9fb0b5', { straight: true });
    p.line([[-18, -14], [-30, -18], [-27, -2], [-19, -3]], { curve: true, w: 4 });
  });
  const body = on('alarm') ? '#8a6fc0' : '#3f9a8a';
  p.at(414, 446, {}, () => {
    for (const k of [-1, 1]) {
      p.line([[k * 12, 18], [k * 18, 28]], { w: 5 });
      p.blob([[k * 4, -24], [k * 12, -36], [k * 25, -28], [k * 23, -16]], { f: BRASS });
    }
    p.line([[-6, -32], [0, -42], [6, -32]], { w: 3.4, curve: true });
    clockFace(p, 0, 0, 25, 11, 59, { rim: body });
  });
  // a letter on the bench
  p.poly([[232, 468], [270, 464], [276, 478], [236, 483]], { f: '#fdf4dc', d: 1 });
  p.line([[233, 468], [256, 475], [270, 464]], { w: 1.2 });
  if (on('stamp')) p.ell(255, 474, 7, 6, { f: '#c8232c', d: 1 });
  for (const [x, r] of [[286, 8], [304, 6]]) gear(p, x, 474, r, x > 290 ? '#9aa7a4' : BRASS, 8);
}

function floorToys(p, on) {
  // the clockwork train on its own small loop of track
  p.ell(150, 602, 118, 28, { s: '#4c2d24', w: 5 });
  p.ell(150, 602, 104, 21, { s: '#4c2d24', w: 3 });
  p.at(150, 596, { flip: on('train') }, () => {
    p.rect(-66, -30, 34, 30, { f: '#c8483a' });
    p.rect(-70, -38, 42, 9, { f: '#8b2f2a' });
    p.rect(-58, -24, 18, 12, { f: '#ffe9a8', d: 0, w: 1.3 });
    p.rect(-32, -22, 48, 22, { f: '#3f7f8a', r: 6 });
    p.rect(2, -38, 10, 17, { f: '#2c2438' });
    p.rect(-2, -42, 18, 6, { f: BRASS });
    p.ell(-12, -25, 7, 6, { f: BRASS });
    p.poly([[16, 0], [30, 2], [16, -12]], { f: '#c8483a', d: 1 });
    for (const x of [-56, -38, -18, 4]) {
      p.ell(x, 2, 9, 9, { f: BRASS });
      p.dot(x, 2, 2.6);
    }
    for (const [x, y, r] of [[10, -54, 7], [0, -66, 9], [-14, -76, 11]]) p.ell(x, y, r, r * 0.8, { f: '#f3efe2', w: 1.2, d: 2, hatch: false });
  });
  // a jack-in-the-box and a heap of cogs
  p.rect(452, 572, 60, 52, { f: '#5b4a7a' });
  p.star(482, 598, 15, { f: '#f2c14e', w: 1.3 });
  p.line([[482, 572], [474, 564], [490, 556], [474, 548], [488, 540]], { w: 3, s: BRASS, curve: true });
  p.ell(482, 526, 17, 16, { f: '#f1dcb4' });
  p.dot(476, 524, 2.4);
  p.dot(488, 524, 2.4);
  p.line([[475, 531], [482, 535], [489, 531]], { curve: true, w: 1.8 });
  p.poly([[466, 518], [474, 496], [482, 510], [491, 495], [498, 518]], { f: '#c8483a' });
  gear(p, 554, 606, 25, '#b98646', 12);
  gear(p, 582, 582, 16, '#9aa7a4', 10);
  gear(p, 530, 622, 13, BRASS, 9);
  if (on('mousehole')) p.at(218, 0, {}, () => {
    p.blob([[326, 538], [328, 516], [342, 508], [356, 516], [358, 538]], { f: '#2c1c22', d: 0 });
    p.ell(342, 530, 10, 9, { f: '#b9aaa6', d: 1 });
    for (const k of [-1, 1]) p.ell(342 + k * 9, 521, 6, 6, { f: '#b9aaa6', d: 0 });
    p.dot(338.5, 529, 1.8);
    p.dot(345.5, 529, 1.8);
    p.dot(342, 533, 1.8, '#e0707a');
  });
}
