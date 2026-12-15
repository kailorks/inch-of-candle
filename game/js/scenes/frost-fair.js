// Lot: "The Frost Fair". A market on the frozen river, with skaters, stalls and a balloon.
import { hash } from '../pen.js';
import { folk } from '../folk.js';
import { lantern, bunting, bird, clockFace, jar } from '../props.js';

export default {
  id: 'frost-fair',
  title: 'The Frost Fair',
  by: 'Pieter Halewinter',
  slips: [
    { id: 'smoke', kind: 'taken', tier: 2, name: 'the smoke from the tall chimney' },
    { id: 'carrot', kind: 'taken', tier: 1, name: "the snowman's carrot" },
    { id: 'robin', kind: 'taken', tier: 2, name: 'the robin on the red stall' },
    { id: 'fishcatch', kind: 'taken', tier: 1, name: "the otter's catch" },
    { id: 'lamp', kind: 'taken', tier: 3, name: 'a lamp on the bridge' },
    { id: 'kite', kind: 'added', tier: 1, name: 'a kite in the sky' },
    { id: 'mug', kind: 'added', tier: 2, name: 'a third cider mug' },
    { id: 'button', kind: 'added', tier: 3, name: "a button on the snowman's chest" },
    { id: 'window', kind: 'added', tier: 3, name: 'a window lit in the blue house' },
    { id: 'pine', kind: 'added', tier: 2, name: 'a small pine on the bank' },
    { id: 'balloon', kind: 'dyed', tier: 1, name: "the balloon's stripes" },
    { id: 'foxscarf', kind: 'dyed', tier: 1, name: "the fox's scarf" },
    { id: 'flag', kind: 'dyed', tier: 3, name: 'one flag in the bunting' },
    { id: 'sled', kind: 'dyed', tier: 1, name: 'the sled' },
    { id: 'bearhat', kind: 'dyed', tier: 2, name: "the bear's hat" },
    { id: 'clock', kind: 'turned', tier: 2, name: 'the tower clock' },
    { id: 'weathercock', kind: 'turned', tier: 3, name: 'the weathercock' },
    { id: 'hare', kind: 'turned', tier: 1, name: 'the white hare' },
    { id: 'twig', kind: 'turned', tier: 2, name: "the snowman's right arm" },
    { id: 'gingerbread', kind: 'turned', tier: 3, name: 'the gingerbread man' },
  ],
  draw(p, on) {
    sky(p, on);
    town(p, on);
    bridge(p, on);
    ice(p, on);
    stallRed(p, on);
    stallTeal(p, on);
    bunting(p, 150, 232, 452, 232, 12, ['#c8443c', '#f2c14e', '#2f7f83', '#fdf4dc'], 30, on('flag') ? { 7: '#8a5fb0' } : {});
    snowman(p, on);
    skaters(p, on);
    snowfall(p);
  },
};

function sky(p, on) {
  p.wash(0, 0, 600, 330, [[0, '#6f7fb8'], [0.35, '#b792b8'], [0.7, '#f2b79c'], [1, '#ffe2b4']]);
  p.glow(392, 176, 150, '#fff0b8', 0.85);
  p.ell(392, 176, 34, 34, { f: '#fff1bd', s: '#e89a6a', d: 0 });
  for (const [x, y, w] of [[40, 130, 90], [196, 44, 90], [470, 66, 96], [180, 120, 70]]) {
    p.blob([[x, y], [x + w * 0.2, y - 13], [x + w * 0.45, y - 8], [x + w * 0.65, y - 18], [x + w, y], [x + w * 0.6, y + 7], [x + w * 0.2, y + 6]], { f: '#fbe3dc', s: '#c99aa8', w: 1.2, d: 4, hatch: false });
  }
  balloon(p, on('balloon') ? '#2f7f83' : '#c8443c');
  if (on('kite')) {
    p.line([[520, 124], [508, 148], [522, 168], [512, 190]], { curve: true, w: 1.3 });
    p.poly([[524, 78], [542, 100], [520, 126], [504, 98]], { f: '#f2c14e' });
    p.line([[524, 78], [520, 126]], { w: 1.2 });
    p.line([[504, 98], [542, 100]], { w: 1.2 });
    for (const [x, y] of [[510, 146], [521, 166]]) p.poly([[x - 6, y - 4], [x + 6, y + 4], [x + 6, y - 4], [x - 6, y + 4]], { f: '#c8443c', w: 1, d: 0 });
  }
}

function balloon(p, stripe) {
  p.at(112, 78, {}, () => {
    for (const k of [-16, -6, 6, 16]) p.line([[k * 1.5, 34], [k * 0.7, 66]], { w: 1.2 });
    const env = p.curvePath([[0, -56], [38, -40], [50, -4], [30, 30], [12, 46], [-12, 46], [-30, 30], [-50, -4], [-38, -40]]);
    p.clip(env, () => {
      p.rect(-60, -60, 120, 120, { f: '#fdf0d0', s: false, d: 0 });
      for (const [x, w] of [[-46, 20], [-12, 24], [28, 20]]) p.blob([[x * 0.2, -60], [x, -10], [x * 0.4, 50], [x * 0.4 + w * 0.5, 50], [x + w, -10], [(x + w) * 0.2, -60]], { f: stripe, w: 1.2, d: 0 });
    });
    p.put(env, { f: 'rgba(0,0,0,0)', d: 7, box: [-50, -56, 100, 102] }, 90);
    p.line([[-46, 12], [0, 24], [46, 12]], { s: '#f2c14e', w: 6, curve: true });
    p.ell(-4, 59, 6.5, 6.5, { f: '#a99a98', d: 1 });
    p.ell(-9, 52, 4, 4, { f: '#a99a98', d: 0 });
    p.ell(1, 52, 4, 4, { f: '#a99a98', d: 0 });
    p.dot(-6, 58, 1.2);
    p.dot(-2, 58, 1.2);
    p.rect(-13, 64, 26, 18, { f: '#a8703c', r: 3 });
    p.line([[-13, 71], [13, 71]], { w: 1 });
  });
}

function house(p, x, y, w, h, c, win = []) {
  p.rect(x, y - h, w, h + 8, { f: c });
  p.poly([[x - 6, y - h], [x + w / 2, y - h - w * 0.62], [x + w + 6, y - h]], { f: '#7a4a52' });
  p.blob([[x - 8, y - h + 2], [x + w / 2 - 2, y - h - w * 0.68], [x + w / 2 + 2, y - h - w * 0.68], [x + w + 8, y - h + 2], [x + w * 0.8, y - h - 6], [x + w / 2, y - h - w * 0.4], [x + w * 0.2, y - h - 6]], { f: '#f7f5f6', d: 2, w: 1.3 });
  for (const [a, b, lit] of win) {
    p.rect(x + a, y - b, 11, 14, { f: lit ? '#ffd772' : '#4d5a80', w: 1.3, d: 0 });
    p.line([[x + a + 5.5, y - b], [x + a + 5.5, y - b + 14]], { w: 1 });
    p.line([[x + a, y - b + 7], [x + a + 11, y - b + 7]], { w: 1 });
  }
}

function town(p, on) {
  p.rect(206, 150, 14, 80, { f: '#9a5a52' });
  p.rect(203, 144, 20, 8, { f: '#f7f5f6', d: 0 });
  if (!on('smoke')) for (const [x, y, r] of [[216, 132, 8], [224, 118, 10], [236, 102, 13], [252, 88, 15]]) p.ell(x, y, r, r * 0.8, { f: '#efe6ea', s: '#a58fa6', w: 1.2, d: 3 });
  house(p, 10, 268, 48, 62, '#d98a5c', [[8, 48, true], [28, 48, false], [8, 24, false], [28, 24, true]]);
  house(p, 60, 268, 42, 84, '#7f9ab8', [[7, 68, true], [25, 68, on('window')], [7, 42, false], [25, 42, true]]);
  house(p, 106, 268, 50, 54, '#e3b45f', [[8, 42, true], [31, 42, true]]);
  house(p, 158, 268, 40, 74, '#b86a6a', [[6, 60, false], [23, 60, true], [6, 34, true], [23, 34, true]]);
  // the clock tower and its weathercock
  p.rect(286, 130, 52, 140, { f: '#c99a78' });
  p.poly([[280, 130], [312, 62], [344, 130]], { f: '#4f6f8f' });
  p.blob([[278, 132], [309, 62], [315, 62], [346, 132], [330, 122], [312, 88], [294, 122]], { f: '#f7f5f6', d: 2, w: 1.3 });
  clockFace(p, 312, 158, 20, on('clock') ? 8 : 4, on('clock') ? 20 : 45, { rim: '#f2c14e' });
  p.line([[312, 64], [312, 34]], { w: 2.6 });
  p.line([[302, 46], [322, 46]], { w: 2 });
  p.at(312, 30, { flip: on('weathercock'), s: 1.25 }, () => {
    p.blob([[-14, -12], [-8, -4], [2, -4], [7, -12], [13, -10], [9, 0], [0, 6], [-10, 2], [-18, -2]], { f: '#e8a33a', w: 1.5, d: 1 });
    p.poly([[12, -9], [18, -7], [12, -5]], { f: '#c8443c', w: 1, d: 0 });
    p.dot(9, -8, 1.1);
  });
  house(p, 226, 268, 54, 60, '#8fae8c', [[10, 46, true], [33, 46, false]]);
  house(p, 344, 268, 46, 66, '#d6785e', [[7, 52, true], [27, 52, true]]);
  house(p, 396, 268, 52, 48, '#e0c188', [[9, 36, false], [32, 36, true]]);
  house(p, 452, 268, 44, 78, '#8a86b0', [[7, 62, true], [26, 62, false], [7, 36, true], [26, 36, true]]);
  house(p, 500, 268, 50, 58, '#c9745a', [[8, 44, true], [31, 44, true]]);
  house(p, 554, 268, 50, 72, '#7fa39a', [[8, 56, false], [31, 56, true]]);
}

function bridge(p, on) {
  p.poly([[-10, 262], [300, 244], [610, 262], [610, 300], [-10, 300]], { f: '#b79a98' });
  for (const x of [70, 190, 310, 430, 550]) p.blob([[x - 42, 320], [x - 38, 286], [x, 270], [x + 38, 286], [x + 42, 320]], { f: '#5c5a86', d: 0 });
  for (let i = 0; i < 22; i++) p.rect(6 + i * 28, 254 - Math.sin((i / 21) * Math.PI) * 15, 15, 9, { f: '#f7f5f6', d: 1, w: 1.2, hatch: false });
  for (const x of [130, 250, 370, 490]) {
    if (x === 370 && on('lamp')) continue;
    const y = 250 - Math.sin((x / 600) * Math.PI) * 12;
    p.line([[x, y], [x, y - 26]], { w: 3 });
    lantern(p, x, y - 44, { s: 0.75, c: '#3c3350', glow: 34 });
  }
}

function pine(p, x, y, s) {
  p.at(x, y, { s }, () => {
    p.rect(-4, -10, 8, 12, { f: '#7a4a3a' });
    for (const [w, yy, h] of [[26, -8, 26], [21, -24, 24], [15, -40, 24]]) {
      p.poly([[-w, yy], [0, yy - h], [w, yy]], { f: '#3f7a68' });
      p.blob([[-w * 0.62, yy - h * 0.38], [0, yy - h - 1], [w * 0.62, yy - h * 0.38], [w * 0.2, yy - h * 0.44], [-w * 0.2, yy - h * 0.36]], { f: '#f7f5f6', d: 0, w: 1.1 });
    }
  });
}

function ice(p, on) {
  p.wash(0, 300, 600, 340, [[0, '#d5e6ee'], [0.4, '#b9d9e8'], [1, '#86b9d6']]);
  p.blob([[-20, 318], [80, 300], [200, 312], [320, 302], [450, 314], [620, 300], [620, 326], [470, 330], [320, 322], [180, 332], [-20, 334]], { f: '#f9f7f8', w: 1.4, d: 4 });
  pine(p, 206, 322, 0.86);
  pine(p, 184, 328, 0.62);
  pine(p, 414, 324, 0.8);
  if (on('pine')) pine(p, 246, 324, 0.6);
  const c = p.ctx;
  c.globalAlpha = 0.75;
  const scratches = [
    [[190, 480], [260, 452], [330, 478], [300, 516], [230, 506]],
    [[60, 560], [140, 548], [210, 576], [300, 566]],
    [[330, 590], [420, 560], [520, 584], [560, 566]],
    [[390, 470], [450, 456], [500, 470]],
    [[120, 452], [170, 444], [200, 450]],
    [[250, 620], [330, 608], [400, 626]],
  ];
  for (const a of scratches) p.line(a, { curve: true, s: '#ffffff', w: 2.4 });
  c.globalAlpha = 1;
}

function awning(p, x, y, w, c) {
  const n = 6;
  const k = w / n;
  for (let i = 0; i < n; i++) {
    const f = i % 2 ? '#fdf4dc' : c;
    p.poly([[x + 10 + (i * (w - 20)) / n, y - 34], [x + 10 + ((i + 1) * (w - 20)) / n, y - 34], [x + (i + 1) * k, y], [x + i * k, y]], { f, d: 2, hatch: false });
    p.blob([[x + i * k, y - 1], [x + (i + 1) * k, y - 1], [x + (i + 0.8) * k, y + 11], [x + (i + 0.5) * k, y + 14], [x + (i + 0.2) * k, y + 11]], { f, d: 2, hatch: false });
  }
  p.blob([[x + 4, y - 32], [x + w * 0.3, y - 45], [x + w * 0.7, y - 43], [x + w - 4, y - 32], [x + w * 0.75, y - 29], [x + w * 0.5, y - 32], [x + w * 0.25, y - 27]], { f: '#f9f7f8', d: 3 });
}

function stallRed(p, on) {
  p.rect(14, 336, 10, 118, { f: '#8a5638' });
  p.rect(158, 336, 10, 118, { f: '#8a5638' });
  p.rect(22, 336, 138, 70, { f: '#6b4038', d: 0 });
  folk(p, 92, 458, { sp: 'bear', s: 1.02, coat: '#4f7a5a', apron: '#fdf0d0', hat: 'beret', hatC: on('bearhat') ? '#8a6fd0' : '#f2c14e', left: 'up', right: 'hold' });
  awning(p, 4, 330, 174, '#c8443c');
  if (!on('robin')) bird(p, 46, 283, { s: 0.95, c: '#8a6248', breast: '#d94f33' });
  p.rect(10, 414, 164, 46, { f: '#b9744a' });
  for (const x of [50, 92, 134]) p.line([[x, 416], [x, 459]], { w: 1.3 });
  p.rect(6, 406, 172, 12, { f: '#d39a64' });
  p.blob([[18, 406], [24, 386], [44, 380], [62, 386], [68, 406]], { f: '#7a4632' });
  for (const [x, y] of [[30, 396], [40, 388], [50, 394], [58, 399], [38, 400]]) p.ell(x, y, 5, 4.4, { f: '#b5703c', w: 1.1, d: 1 });
  p.at(142, 391, { r: on('gingerbread') ? Math.PI : 0, s: 1.1 }, () => {
    p.blob([[-5, -6], [-15, -8], [-15, 0], [-6, 2], [-10, 13], [-2, 13], [0, 7], [2, 13], [10, 13], [6, 2], [15, 0], [15, -8], [5, -6]], { f: '#d08a45', d: 1.5 });
    p.ell(0, -12, 7.5, 7.5, { f: '#d08a45', d: 1.5 });
    p.dot(-2.6, -13, 1.2);
    p.dot(2.6, -13, 1.2);
    p.dot(0, -2, 1.5, '#fdf4dc');
    p.dot(0, 3, 1.5, '#fdf4dc');
  });
  p.rect(46, 424, 92, 24, { f: '#fdf0d0', r: 3 });
  p.text('CHESTNUTS', 92, 437, 14, { f: '#8a2f2a' });
}

function stallTeal(p, on) {
  p.rect(430, 342, 10, 116, { f: '#8a5638' });
  p.rect(578, 342, 10, 116, { f: '#8a5638' });
  p.rect(438, 342, 142, 70, { f: '#3f4a66', d: 0 });
  folk(p, 512, 462, { sp: 'badger', s: 1.02, coat: '#b5473c', apron: '#fdf0d0', scarf: '#f2c14e', left: 'hold', right: 'up', holdL: (q, x, y) => jar(q, x - 4, y + 2, 14, 18, '#d98a3c') });
  awning(p, 422, 336, 174, '#2f7f83');
  p.rect(426, 418, 164, 46, { f: '#a5633f' });
  for (const x of [466, 508, 550]) p.line([[x, 420], [x, 463]], { w: 1.3 });
  p.rect(422, 410, 172, 12, { f: '#d39a64' });
  p.blob([[552, 410], [546, 388], [554, 372], [576, 372], [584, 388], [578, 410]], { f: '#d07f45' });
  p.ell(565, 371, 13, 4, { f: '#e8a968', d: 0 });
  p.line([[546, 400], [536, 400], [536, 405]], { w: 3 });
  const mug = (x) => {
    p.ell(x + 8, 401, 5, 5, { s: '#2a1a22', w: 2.4 });
    p.rect(x - 8, 392, 15, 18, { f: '#f0dfb8', r: 2 });
    p.ell(x - 0.5, 392, 7.5, 2.6, { f: '#b5703c', d: 0, w: 1.1 });
  };
  mug(440);
  mug(460);
  if (on('mug')) mug(480);
  p.rect(462, 428, 92, 24, { f: '#fdf0d0', r: 3 });
  p.text('HOT CIDER', 508, 441, 14, { f: '#1f5a60' });
}

function snowman(p, on) {
  p.at(300, 452, {}, () => {
    p.ell(0, 4, 62, 10, { f: 'rgba(70,100,140,.3)', s: false, d: 0 });
    p.ell(0, -28, 46, 38, { f: '#fbfafc' });
    p.ell(0, -82, 33, 29, { f: '#fbfafc' });
    const twig = (k, up) => {
      const tip = up ? -22 : 34;
      const mid = up ? -10 : 14;
      p.line([[k * 28, -88], [k * 48, -96 + mid], [k * 62, -100 + tip]], { w: 4, s: '#5b3a2c' });
      p.line([[k * 48, -96 + mid], [k * 62, -94 + (up ? -4 : 18)]], { w: 3, s: '#5b3a2c' });
    };
    twig(-1, true);
    twig(1, !on('twig'));
    p.ell(0, -126, 25, 23, { f: '#fbfafc' });
    p.blob([[-27, -110], [0, -102], [27, -110], [28, -101], [0, -92], [-28, -101]], { f: '#2f7f83' });
    p.poly([[10, -100], [21, -102], [24, -72], [12, -70]], { f: '#2f7f83' });
    p.line([[12, -78], [23, -80]], { s: '#f2c14e', w: 3 });
    for (const y of on('button') ? [-82, -66, -38, -16] : [-82, -66, -38]) p.dot(0, y, 4.8);
    p.dot(-9, -130, 3.4);
    p.dot(9, -130, 3.4);
    if (!on('carrot')) p.poly([[-2, -127], [26, -120], [-1, -117]], { f: '#ee7d2e' });
    for (const [x, y] of [[-10, -115], [-4, -112], [3, -112], [9, -114]]) p.dot(x, y, 1.8);
    p.rect(-18, -180, 36, 34, { f: '#3c3350' });
    p.rect(-18, -156, 36, 8, { f: '#c8443c', d: 0 });
    p.ell(0, -146, 30, 6, { f: '#3c3350' });
    p.blob([[8, -152], [16, -168], [24, -152], [16, -147]], { f: '#4f8a5a', d: 1 });
  });
}

function skates(p, x, y, s = 1) {
  for (const k of [-1, 1]) p.line([[x + k * 10 * s - 9 * s, y + 3 * s], [x + k * 10 * s + 8 * s, y + 3 * s], [x + k * 10 * s + 11 * s, y - s]], { w: 2.4, s: '#4a5a78' });
}

function skaters(p, on) {
  // the fox, mid-glide
  p.ell(206, 588, 40, 7, { f: 'rgba(70,100,140,.28)', s: false, d: 0 });
  folk(p, 204, 584, { sp: 'fox', s: 1.18, r: -0.1, coat: '#e0a13c', scarf: on('foxscarf') ? '#4f9a5a' : '#385a9a', left: 'out', right: 'up', buttons: '#fdf4dc' });
  skates(p, 204, 586, 1.18);
  // the white hare in a red cape
  p.ell(404, 560, 34, 6, { f: 'rgba(70,100,140,.28)', s: false, d: 0 });
  folk(p, 404, 556, { sp: 'snowhare', s: 1.04, r: on('hare') ? -0.12 : 0.12, flip: on('hare'), coat: '#c8443c', skirt: true, cape: '#8a2f3c', left: 'up', right: 'out', look: 2 });
  skates(p, 404, 558);
  // the otter at the ice hole
  p.ell(92, 606, 46, 13, { f: '#f9f7f8', d: 3 });
  p.ell(92, 606, 33, 8, { f: '#2f5f86', d: 0 });
  folk(p, 36, 602, { sp: 'otter', s: 1.02, coat: '#2f7f83', hat: 'cap', hatC: '#7a4a3a', left: 'down', right: 'hold' });
  p.tube([[44, 570], [72, 530], [100, 512]], 2.6, '#b98646', { ow: 2.2 });
  p.line([[100, 512], [97, 560], [96, 604]], { w: 1.2, curve: true });
  if (!on('fishcatch')) {
    p.at(97, 566, { r: 1.5, s: 1.15 }, () => {
      p.poly([[10, 0], [22, -8], [19, 0], [22, 8]], { f: '#d98a6a', d: 0 });
      p.blob([[-14, 0], [-4, -8], [8, -5], [13, 0], [8, 5], [-4, 8]], { f: '#e9a56a', d: 1.5 });
      p.dot(-8, -2, 1.7);
    });
  }
  // two mice on a sled
  const paint = on('sled') ? '#3f8a6a' : '#c8443c';
  p.line([[436, 612], [460, 604], [484, 606]], { w: 2, curve: true, s: '#7a4a3a' });
  folk(p, 516, 612, { sp: 'mouse', s: 0.74, coat: '#f2c14e', hat: 'bobble', hatC: '#385a9a', band: '#fdf4dc', left: 'up', right: 'down' });
  folk(p, 562, 614, { sp: 'mouse', s: 0.68, fur: '#c9ab8a', coat: '#8a5fb0', scarf: '#fdf4dc', left: 'down', right: 'up' });
  p.rect(484, 598, 106, 16, { f: paint, r: 5 });
  p.line([[478, 606], [488, 628], [582, 628], [594, 622]], { curve: true, w: 4, s: '#5b3a2c' });
  for (const x of [506, 566]) p.line([[x, 614], [x, 627]], { w: 3.4, s: '#5b3a2c' });
  p.star(538, 606, 6, { f: '#f2c14e', w: 1 });
}

function snowfall(p) {
  for (let i = 0; i < 90; i++) p.dot(hash(i, 11) * 600, hash(i, 23) * 600, 1.2 + hash(i, 37) * 2, 'rgba(255,255,255,.92)');
}
