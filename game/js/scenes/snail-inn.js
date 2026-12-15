// Lot: "The Travelling Snail". A desert inn with four rooms to let; it reaches the next oasis in spring.
import { lighter, darker } from '../pen.js';
import { folk } from '../folk.js';
import { lantern, bird, pot, bunting } from '../props.js';

const SHELL = '#c9744a';
const SKIN = '#e8cf9a';

export default {
  id: 'snail-inn',
  title: 'The Travelling Snail',
  by: 'Zephyrine Dunes',
  slips: [
    { id: 'cactus', kind: 'taken', tier: 1, name: 'the tall cactus' },
    { id: 'lantern', kind: 'taken', tier: 2, name: "the lantern on the snail's eye" },
    { id: 'kettle', kind: 'taken', tier: 2, name: 'the water jar on the steps' },
    { id: 'weather', kind: 'taken', tier: 2, name: 'the flag on the tower' },
    { id: 'pebble', kind: 'taken', tier: 3, name: 'a stone on the sand' },
    { id: 'lizard', kind: 'added', tier: 2, name: 'a lizard on the rock' },
    { id: 'kite', kind: 'added', tier: 1, name: 'a bird over the dunes' },
    { id: 'window', kind: 'added', tier: 2, name: 'another window in the shell' },
    { id: 'bud', kind: 'added', tier: 3, name: 'a flower on the cactus' },
    { id: 'parcel', kind: 'added', tier: 2, name: "a parcel on the camel's back" },
    { id: 'swirl', kind: 'dyed', tier: 1, name: 'the heart of the shell' },
    { id: 'door', kind: 'dyed', tier: 2, name: 'the inn door' },
    { id: 'tent', kind: 'dyed', tier: 1, name: 'the awning' },
    { id: 'robe', kind: 'dyed', tier: 2, name: "the traveller's robe" },
    { id: 'dome', kind: 'dyed', tier: 3, name: 'the little dome' },
    { id: 'camel', kind: 'turned', tier: 1, name: 'the camel' },
    { id: 'sign', kind: 'turned', tier: 2, name: 'the signpost' },
    { id: 'cook', kind: 'turned', tier: 2, name: 'the guest at the balcony' },
    { id: 'crescent', kind: 'turned', tier: 3, name: 'the crescent on the dome' },
    { id: 'ladder', kind: 'turned', tier: 3, name: 'the lean of the ladder' },
  ],
  draw(p, on) {
    desert(p, on);
    snail(p, on);
    inn(p, on);
    travellers(p, on);
  },
};

function desert(p, on) {
  p.wash(0, 0, 600, 440, [[0, '#3f7fa8'], [0.45, '#9fd0c8'], [1, '#fbe0a8']]);
  p.glow(520, 110, 150, '#fff3c0', 0.9);
  p.ell(520, 110, 38, 38, { f: '#fff0b0', hatch: false });
  p.blob([[-30, 400], [70, 340], [180, 376], [300, 330], [430, 372], [540, 326], [640, 360], [640, 480], [-30, 480]], { f: '#eab86a' });
  // a far-off oasis
  for (const [x, h, k] of [[42, 44, 0.2], [66, 56, -0.1]]) {
    p.tube([[x, 362], [x + k * 30, 362 - h * 0.6], [x + k * 50, 362 - h]], 4, '#8a5a3c', { ow: 2 });
    for (const a of [-2.8, -2.2, -1.2, -0.5, 0.2, 2.9]) p.at(x + k * 50, 362 - h, { r: a }, () => p.blob([[0, 0], [12, -4], [24, 2], [12, 3]], { f: '#4f9a5f', d: 0, w: 1.2 }));
  }
  p.ell(58, 368, 34, 6, { f: '#5fb0c4', w: 1.3, d: 0 });
  p.blob([[-30, 470], [120, 436], [320, 452], [470, 428], [640, 452], [640, 660], [-30, 660]], { f: '#f2cd84' });
  for (const pts of [[[20, 500], [80, 490], [140, 502]], [[470, 486], [530, 476], [590, 488]], [[40, 560], [110, 548], [170, 560]], [[430, 620], [500, 608], [570, 622]]]) p.line(pts, { curve: true, w: 2, s: '#cf9a4e' });
  if (on('kite')) p.at(96, 150, { s: 1.15 }, () => {
    p.blob([[0, 4], [-18, -16], [-46, -14], [-24, -4], [-8, 10], [0, 20], [8, 10], [24, -4], [46, -14], [18, -16]], { f: '#8a5a3c' });
    p.blob([[-5, -6], [0, -14], [6, -6], [4, 8], [-4, 8]], { f: '#fdf1d6', w: 1.4 });
    p.poly([[-3, -10], [3, -10], [0, -2]], { f: '#f2a23c', d: 0, w: 1 });
  });
  for (const [x, y, s] of [[220, 60, 0.7], [400, 46, 0.6]]) p.at(x, y, { s }, () => p.blob([[-56, 10], [-40, -6], [-10, -12], [20, -10], [46, -4], [60, 10], [0, 14]], { f: '#fdf6e4', w: 1.4, hatch: false }));
}

function snail(p, on) {
  // the long foot and the neck
  p.taper([[150, 580], [118, 540], [102, 484], [106, 430]], 66, 60, { f: SKIN });
  p.blob([[88, 566], [112, 538], [160, 526], [300, 522], [470, 530], [572, 566], [592, 586], [480, 592], [240, 594], [110, 590], [74, 582]], { f: SKIN });
  p.ell(104, 424, 44, 38, { f: SKIN });
  for (const [x, tx, ty] of [[84, 58, 334], [124, 142, 326]]) {
    p.taper([[x, 400], [(x + tx) / 2 - 4, 366], [tx, ty]], 14, 9, { f: SKIN });
    p.ell(tx, ty - 8, 15, 15, { f: '#fff8e4' });
    p.dot(tx - 4, ty - 7, 7);
    p.dot(tx - 1, ty - 11, 2.4, '#fff');
  }
  p.line([[72, 436], [92, 448], [118, 442]], { curve: true, w: 3 });
  p.ell(124, 430, 9, 6, { f: '#e98a6a', s: false, d: 0 });
  if (!on('lantern')) {
    p.line([[44, 322], [30, 328], [28, 338]], { curve: true, w: 2 });
    lantern(p, 28, 350, { s: 1, c: '#8b3f57', glow: 34 });
  }
  for (const x of [280, 330, 380, 430, 480]) p.line([[x, 566], [x + 10, 588]], { w: 1.5, s: '#b99a62' });
  // the shell
  p.ell(346, 392, 172, 164, { f: SHELL });
  const turns = [];
  for (let i = 2; i <= 46; i++) {
    const a = 1.2 - i * 0.31;
    const r = 164 - i * 3.4;
    turns.push([350 + Math.cos(a) * r * 1.02, 394 + Math.sin(a) * r * 0.97]);
  }
  p.line(turns, { curve: true, w: 11, s: darker(SHELL, 0.35) });
  p.line(turns, { curve: true, w: 6, s: lighter(SHELL, 0.35) });
  p.ell(352, 396, 24, 23, { f: on('swirl') ? '#5f9ac0' : '#f2b25a' });
  p.ell(352, 396, 10, 9, { f: '#fdf1d6', d: 0, w: 1.6 });
}

function pane(p, x, y, r) {
  p.ell(x, y, r, r, { f: '#7a4630' });
  p.glow(x, y, r * 2.2, '#ffe08a', 0.5);
  p.ell(x, y, r * 0.74, r * 0.74, { f: '#ffe39a', d: 0, w: 1.6 });
  p.line([[x - r * 0.74, y], [x + r * 0.74, y]], { w: 1.8 });
  p.line([[x, y - r * 0.74], [x, y + r * 0.74]], { w: 1.8 });
}

function inn(p, on) {
  // towers growing out of the top of the shell
  p.rect(296, 172, 84, 70, { f: '#f5e0b8' });
  p.blob([[288, 176], [296, 138], [338, 106], [380, 138], [388, 176], [338, 182]], { f: '#4f8f9a' });
  p.rect(324, 196, 28, 46, { f: '#5b3a52', r: 14 });
  p.at(338, 232, { flip: on('cook') }, () => {
    p.clip(p.roundPath(-14, -36, 28, 46, 14), () => folk(p, 2, 30, { sp: 'rabbit', s: 0.56, coat: '#e5894f' }));
    p.line([[-8, -6], [-22, -18]], { w: 4 });
    p.ell(-24, -22, 7, 6, { f: '#fdf4dc', d: 0 });
  });
  p.rect(304, 236, 68, 8, { f: '#8a5336' });
  for (const x of [310, 322, 338, 354, 366]) p.line([[x, 222], [x, 237]], { w: 2.4 });
  p.line([[306, 222], [370, 222]], { w: 3 });
  p.line([[338, 108], [338, 86]], { w: 2.6 });
  if (!on('weather')) p.poly([[339, 86], [378, 95], [339, 106]], { f: '#e5573c' });
  p.rect(414, 206, 56, 58, { f: '#f5e0b8' });
  p.blob([[408, 210], [414, 182], [442, 160], [470, 182], [476, 210], [442, 214]], { f: on('dome') ? '#8a6fc0' : '#e3a23c' });
  p.at(442, 144, { flip: on('crescent') }, () => p.blob([[5, -15], [-8, -11], [-14, 0], [-8, 11], [5, 15], [-3, 8], [-6, 0], [-3, -8]], { f: '#ffe39a', d: 1 }));
  p.line([[442, 160], [442, 154]], { w: 2.6 });
  p.ell(442, 234, 10, 12, { f: '#ffe39a', d: 0, w: 2.2 });
  // round windows, the door and its awning
  pane(p, 262, 344, 19);
  pane(p, 440, 340, 19);
  pane(p, 462, 430, 17);
  if (on('window')) pane(p, 244, 424, 18);
  p.rect(322, 470, 60, 84, { f: '#7a4630', r: 28 });
  p.rect(329, 478, 46, 76, { f: on('door') ? '#8a5ab0' : '#3f7f6a', r: 22 });
  p.ell(364, 518, 3.6, 3.6, { f: '#ffd65e', d: 0 });
  p.ell(352, 496, 9, 9, { f: '#ffe39a', d: 0, w: 1.6 });
  const cloth = on('tent') ? '#4f7fb5' : '#c8423a';
  for (let i = 0; i < 6; i++) p.poly([[306 + i * 15.4, 458], [321.4 + i * 15.4, 458], [324 + i * 18 - 18 + 2, 482], [304 + i * 18 - 12, 482]], { f: i % 2 ? '#fdf4dc' : cloth, d: 2, hatch: false, w: 1.5 });
  p.poly([[312, 554], [392, 554], [404, 574], [300, 574]], { f: '#d9b07a' });
  if (!on('kettle')) p.blob([[402, 570], [394, 546], [403, 530], [405, 520], [421, 520], [423, 530], [432, 546], [424, 570]], { f: '#4f8fa8' });
  p.rect(272, 504, 34, 17, { f: '#fdf4dc', r: 3 });
  p.text('INN', 289, 513, 13);
  // a ladder up the shell
  p.at(498, 566, { r: on('ladder') ? 0.16 : -0.22 }, () => {
    for (const k of [-9, 9]) {
      p.line([[k, 0], [k, -128]], { w: 5.4 });
      p.line([[k, 0], [k, -128]], { w: 3, s: '#b9804a' });
    }
    for (let y = -14; y > -124; y -= 17) p.line([[-9, y], [9, y]], { w: 3.2 });
  });
  bunting(p, 386, 214, 416, 222, 2, ['#f2c14e', '#5fa8a0'], 4);
}

function cactus(p, x, y, s) {
  p.at(x, y, { s }, () => {
    p.tube([[-2, -44], [-26, -48], [-28, -74]], 15, '#5f9a5a');
    p.tube([[2, -30], [26, -34], [28, -58]], 14, '#5f9a5a');
    p.tube([[0, 0], [0, -108]], 24, '#5f9a5a', { straight: true });
    for (const k of [-5, 4]) p.line([[k, -6], [k, -106]], { w: 1.3, s: '#3f6f42' });
  });
}

function travellers(p, on) {
  // stones, and a rock for the lizard
  p.blob([[12, 640], [20, 604], [60, 590], [104, 604], [118, 640]], { f: '#b5855a' });
  if (on('lizard')) p.at(64, 588, { s: 1.15 }, () => {
    p.tube([[14, -2], [34, -4], [46, 6], [40, 14]], 4, '#5fa88a');
    for (const x of [-10, 8]) p.line([[x, 0], [x - 5, 8]], { w: 3 });
    p.blob([[-32, -8], [-22, -15], [-10, -9], [14, -8], [18, -1], [-12, 2], [-26, 0]], { f: '#5fa88a' });
    p.dot(-24, -9, 2);
  });
  for (const [x, y, r, id] of [[156, 622, 10], [574, 612, 12], [190, 634, 7], [376, 618, 13, 'pebble']]) {
    if (id && on(id)) continue;
    p.ell(x, y, r * 1.3, r * 0.85, { f: '#b5855a' });
  }
  if (!on('cactus')) cactus(p, 560, 560, 1.05);
  cactus(p, 22, 548, 0.62);
  if (on('bud')) for (const a of [0, 1, 2, 3, 4]) p.ell(22 + Math.cos(a * 1.257) * 6, 472 + Math.sin(a * 1.257) * 6, 5.4, 5.4, { f: '#f07aa8', w: 1.1, d: 0 });
  // the camel and its owner
  p.at(252, 628, { flip: on('camel'), s: 1.04 }, () => {
    for (const x of [-26, -14, 18, 30]) p.line([[x, -28], [x, 2]], { w: 9 });
    for (const x of [-26, -14, 18, 30]) p.line([[x, -28], [x, 2]], { w: 6, s: '#d9a45a' });
    p.line([[38, -46], [48, -36], [46, -24]], { curve: true, w: 3 });
    p.blob([[-36, -34], [-32, -52], [-16, -74], [-4, -58], [8, -58], [20, -76], [36, -52], [38, -32], [4, -24]], { f: '#d9a45a' });
    p.taper([[-30, -42], [-50, -40], [-58, -66], [-56, -84]], 18, 12, { f: '#d9a45a' });
    p.blob([[-48, -80], [-56, -94], [-74, -88], [-84, -78], [-76, -72], [-56, -74]], { f: '#d9a45a' });
    p.poly([[-61, -91], [-56, -104], [-50, -90]], { f: '#d9a45a', d: 0 });
    p.line([[-82, -77], [-70, -77]], { w: 1.6 });
    p.line([[-68, -85], [-63, -83], [-59, -86]], { curve: true, w: 1.8 });
    p.blob([[-14, -62], [2, -54], [18, -62], [22, -38], [2, -32], [-16, -38]], { f: '#c8483a' });
    p.line([[-14, -42], [2, -37], [20, -42]], { curve: true, s: '#ffd65e', w: 3 });
  });
  if (on('parcel')) {
    const k = on('camel') ? -1 : 1;
    p.rect(252 + k * 2 - 15, 546, 30, 24, { f: '#b5703c' });
    p.line([[252 + k * 2, 546], [252 + k * 2, 570]], { w: 2.4, s: '#fdf4dc' });
  }
  folk(p, 466, 636, { sp: 'fox', s: 0.96, coat: on('robe') ? '#e3a83c' : '#5b6fb0', skirt: true, scarf: '#fdf4dc', left: 'up', right: 'out', hat: 'straw', hatC: '#f2d89a', band: '#c8483a' });
  // a signpost
  p.rect(524, 560, 8, 78, { f: '#8a5336' });
  p.at(528, 578, { flip: on('sign') }, () => p.poly([[-32, -13], [32, -13], [48, 0], [32, 13], [-32, 13]], { f: '#e7c88a' }));
  p.text('SPRING', 528, 579, 14);
  pot(p, 336, 640, 26, 24, '#c9744a');
  bird(p, 540, 558, { s: 0.9, c: '#e5694f', sing: true });
}
