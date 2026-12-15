// Lot: "The Moon Dairy". The night shift digs the cheese; the day shift, so far, has not been needed.
import { lighter, darker, hash } from '../pen.js';
import { folk } from '../folk.js';

const CHEESE = '#f2c75a';
const DEEP = '#c98a34';

export default {
  id: 'moon-dairy',
  title: 'The Moon Dairy',
  by: 'Cuthbert Rind',
  slips: [
    { id: 'planet', kind: 'taken', tier: 1, name: 'the ringed planet' },
    { id: 'pail', kind: 'taken', tier: 2, name: 'the pail by the churn' },
    { id: 'pickaxe', kind: 'taken', tier: 2, name: "the miner's pickaxe" },
    { id: 'hole', kind: 'taken', tier: 3, name: 'a hole in the cheese' },
    { id: 'rocketfin', kind: 'taken', tier: 2, name: "the rocket's left fin" },
    { id: 'comet', kind: 'added', tier: 1, name: 'a comet' },
    { id: 'wedge', kind: 'added', tier: 2, name: 'another wedge in the truck' },
    { id: 'mousehole', kind: 'added', tier: 2, name: 'a face in the crater' },
    { id: 'aerial', kind: 'added', tier: 2, name: 'an aerial on the dairy roof' },
    { id: 'star', kind: 'added', tier: 3, name: 'one more star' },
    { id: 'suit', kind: 'dyed', tier: 2, name: "the dairymaid's frock" },
    { id: 'nose', kind: 'dyed', tier: 1, name: "the rocket's nose" },
    { id: 'truck', kind: 'dyed', tier: 1, name: 'the cheese truck' },
    { id: 'dome', kind: 'dyed', tier: 2, name: 'the dairy door' },
    { id: 'flag', kind: 'dyed', tier: 3, name: 'the flag on the ridge' },
    { id: 'earth', kind: 'turned', tier: 2, name: 'the round blue world' },
    { id: 'cow', kind: 'turned', tier: 1, name: 'the cow with the bell' },
    { id: 'crane', kind: 'turned', tier: 2, name: 'the hook on the crane' },
    { id: 'sleeper', kind: 'turned', tier: 2, name: 'the mouse asleep in a crater' },
    { id: 'telescope', kind: 'turned', tier: 2, name: 'the telescope' },
  ],
  draw(p, on) {
    space(p, on);
    ridge(p, on);
    dairy(p, on);
    rocket(p, on);
    quarry(p, on);
    crew(p, on);
  },
};

function space(p, on) {
  p.wash(0, 0, 600, 420, [[0, '#1d1a45'], [0.6, '#3f2f6f'], [1, '#6a4a86']]);
  for (let i = 0; i < 60; i++) p.dot(hash(i, 3) * 600, hash(i, 8) * 330, 0.8 + hash(i, 5) * 1.5, '#fdf0c8');
  for (const [x, y, r, id] of [[190, 44, 9], [396, 62, 8], [300, 104, 7], [44, 206, 8], [566, 236, 8], [452, 30, 9, 'star'], [214, 190, 7]]) {
    if (id && !on(id)) continue;
    p.star(x, y, r * (id ? 1.5 : 1), { f: '#ffe9a0', w: 1.3 }, 5, 0.48);
  }
  // home, seen from a long way up
  p.glow(96, 100, 120, '#8fd0e6', 0.5);
  p.at(96, 100, { flip: on('earth') }, () => {
    p.ell(0, 0, 52, 52, { f: '#5fa8d0' });
    p.blob([[-40, -22], [-18, -38], [2, -30], [-2, -10], [-18, -2], [-20, 16], [-34, 6]], { f: '#8fbf6a', d: 0, w: 1.6 });
    p.blob([[14, 4], [34, -4], [40, 12], [26, 32], [12, 24]], { f: '#8fbf6a', d: 0, w: 1.6 });
    p.blob([[-8, 36], [8, 30], [16, 44], [0, 48]], { f: '#fdf6e8', d: 0, w: 1.4 });
    p.line([[8, -40], [24, -36], [38, -26]], { curve: true, s: '#fdf6e8', w: 4 });
  });
  if (!on('planet')) {
    p.ell(512, 118, 30, 30, { f: '#e98a6a' });
    p.line([[486, 110], [512, 116], [540, 112]], { curve: true, s: '#f7b58a', w: 4 });
    p.line([[470, 134], [500, 136], [556, 112], [560, 98]], { curve: true, w: 9 });
    p.line([[470, 134], [500, 136], [556, 112], [560, 98]], { curve: true, w: 5.4, s: '#f7dc94' });
  }
  if (on('comet')) {
    p.ctx.globalAlpha = 0.75;
    p.taper([[262, 46], [306, 34], [356, 12]], 18, 3, { f: '#bfe0f2', w: 1.2 });
    p.ctx.globalAlpha = 1;
    p.star(258, 47, 15, { f: '#fff3c0', w: 1.6 }, 6, 0.55);
  }
}

function crater(p, x, y, rx, ry = rx * 0.5) {
  p.ell(x, y, rx, ry, { f: lighter(CHEESE, 0.35), hatch: false });
  p.ell(x, y + ry * 0.14, rx * 0.8, ry * 0.72, { f: DEEP, d: 0 });
}

function ridge(p, on) {
  p.blob([[-30, 330], [60, 286], [150, 300], [250, 268], [380, 292], [470, 262], [640, 300], [640, 480], [-30, 480]], { f: '#d9a64a' });
  p.line([[244, 270], [244, 208]], { w: 3 });
  p.poly([[246, 209], [294, 216], [286, 226], [294, 238], [246, 236]], { f: on('flag') ? '#7fc7a0' : '#e5694f' });
  crater(p, 34, 334, 24);
  crater(p, 276, 330, 20);
  p.blob([[-30, 400], [80, 366], [200, 376], [330, 356], [470, 380], [640, 350], [640, 660], [-30, 660]], { f: CHEESE });
}

function dairy(p, on) {
  // a dome with a chimney pipe, a window and a door
  if (on('aerial')) {
    p.line([[150, 246], [150, 198]], { w: 3 });
    for (const [y, k] of [[204, 15], [214, 11], [224, 8]]) p.line([[150 - k, y], [150 + k, y]], { w: 2.4 });
  }
  p.tube([[98, 292], [86, 250], [74, 248]], 10, '#8fa4b0', { straight: true });
  p.blob([[58, 386], [62, 318], [92, 264], [150, 244], [208, 264], [238, 318], [242, 386], [150, 394]], { f: '#f3ead8' });
  for (const pts of [[[150, 246], [112, 300], [104, 388]], [[150, 246], [188, 300], [196, 388]]]) p.line(pts, { curve: true, w: 1.5, s: '#b9a68c' });
  p.line([[64, 320], [150, 332], [236, 320]], { curve: true, w: 1.5, s: '#b9a68c' });
  p.rect(126, 336, 48, 54, { f: on('dome') ? '#7a5aa0' : '#c8483a', r: 22 });
  p.ell(150, 358, 10, 10, { f: '#ffe39a', d: 0 });
  p.dot(166, 372, 2.6, '#ffd65e');
  for (const x of [86, 214]) p.ell(x, 318, 14, 14, { f: '#ffe39a', d: 0, w: 2.2 });
  p.rect(112, 290, 76, 26, { f: '#4f5f8a', r: 4 });
  p.text('DAIRY', 150, 304, 18, { f: '#fdf0c8' });
}

function rocket(p, on) {
  p.at(418, 378, {}, () => {
    if (!on('rocketfin')) p.poly([[-30, -56], [-62, -10], [-60, 18], [-28, -8]], { f: '#e5694f' });
    p.poly([[30, -56], [62, -10], [60, 18], [28, -8]], { f: '#e5694f' });
    p.rect(-18, -6, 36, 13, { f: '#4b5a68', r: 4 });
    p.blob([[-30, -4], [-38, -70], [-24, -136], [0, -182], [24, -136], [38, -70], [30, -4], [0, 2]], { f: '#e6ecee' });
    const tip = p.curvePath([[-30, -4], [-38, -70], [-24, -136], [0, -182], [24, -136], [38, -70], [30, -4], [0, 2]]);
    p.clip(tip, () => p.blob([[-50, -126], [0, -116], [50, -126], [40, -200], [-40, -200]], { f: on('nose') ? '#5fa86a' : '#e5694f' }));
    p.put(tip, { w: 2.2 });
    p.ell(0, -84, 18, 18, { f: '#8b6a3a' });
    const glass = p.ellPath(0, -84, 13.5, 13.5);
    p.put(glass, { f: '#bfe6ee', d: 0 });
    p.clip(glass, () => folk(p, 0, -54, { sp: 'tabby', s: 0.4, coat: '#c8483a' }));
    p.put(glass, { w: 1.6 });
    p.ell(0, -42, 8, 8, { f: '#bfe6ee', w: 1.8 });
    p.poly([[-7, -30], [7, -30], [9, 16], [-9, 16]], { f: '#e5894f' });
    for (const x of [-22, 22]) for (const y of [-20, -60]) p.dot(x, y, 1.8, '#7a868c');
  });
  // a crane reaching over the quarry
  p.poly([[548, 396], [558, 250], [570, 250], [580, 396]], { f: '#5f7fa8' });
  for (let i = 0; i < 5; i++) p.line([[552 + i, 380 - i * 28], [576 - i, 354 - i * 28]], { w: 2 });
  p.rect(484, 240, 108, 13, { f: '#5f7fa8' });
  p.line([[500, 253], [500, 296]], { w: 2 });
  p.at(500, 296, { flip: on('crane') }, () => {
    p.ell(0, 2, 6, 6, { f: '#e3b04f' });
    p.line([[0, 8], [0, 20], [12, 26], [20, 18], [18, 10]], { curve: true, w: 9 });
    p.line([[0, 8], [0, 20], [12, 26], [20, 18], [18, 10]], { curve: true, w: 5.4, s: '#e3b04f' });
  });
}

function wedge(p, x, y, s) {
  p.at(x, y, { s }, () => {
    p.poly([[-26, 0], [26, 0], [26, -18], [-26, -6]], { f: '#ffdd7a' });
    p.poly([[-26, -6], [26, -18], [14, -28]], { f: '#e8a94a', d: 0 });
    p.ell(-2, -5, 4, 3, { f: DEEP, d: 0, w: 1 });
    p.ell(14, -9, 5, 4, { f: DEEP, d: 0, w: 1 });
  });
}

function quarry(p, on) {
  // the open cut, with its shored-up mouth
  p.blob([[250, 500], [266, 432], [330, 412], [400, 430], [424, 500], [400, 532], [280, 532]], { f: DEEP });
  for (const [x, y, r] of [[300, 450, 11], [346, 438, 8], [384, 462, 10]]) p.ell(x, y, r, r * 0.9, { f: darker(DEEP, 0.3), d: 0 });
  for (const [x, y, rx, id] of [[52, 440, 36], [526, 440, 32, 'hole'], [574, 552, 22], [340, 604, 32]]) {
    if (id && on(id)) continue;
    crater(p, x, y, rx);
  }
  // a mouse asleep in the big crater
  crater(p, 104, 590, 78, 34);
  p.at(104, 590, { flip: on('sleeper') }, () => {
    p.blob([[-40, 8], [-34, -14], [-6, -24], [28, -14], [38, 6], [20, 14], [-24, 14]], { f: '#5f8fb5' });
    for (const x of [-16, 4, 22]) p.line([[x, -20], [x - 4, 12]], { w: 1.4, s: '#3f6f95' });
    for (const [x, y] of [[-46, -14], [-26, -22]]) p.ell(x, y, 10, 10, { f: '#b9aaa6' });
    p.blob([[-58, 4], [-48, -10], [-30, -12], [-20, 0], [-28, 12], [-48, 12]], { f: '#b9aaa6' });
    p.dot(-58, 4, 2.8, '#e0707a');
    p.line([[-47, 0], [-43, 3], [-39, 0]], { curve: true, w: 1.6 });
    p.text('z', -40, -36, 17, { f: '#7a4a2a' });
    p.text('z', -26, -50, 22, { f: '#7a4a2a' });
  });
  if (on('mousehole')) {
    for (const k of [-1, 1]) {
      p.ell(52 + k * 10, 438, 6, 6, { f: '#fff8dc', d: 0, w: 1.2 });
      p.dot(53 + k * 10, 438, 2.8);
    }
    p.line([[43, 449], [52, 453], [61, 449]], { curve: true, w: 2.4, s: '#fff8dc' });
  }
  // the truck on its rails
  p.line([[236, 562], [500, 562]], { w: 6, s: '#6b4a3a' });
  for (let x = 246; x < 500; x += 22) p.line([[x, 562], [x - 5, 572]], { w: 4, s: '#8a5f45' });
  wedge(p, 412, 506, 1);
  wedge(p, 454, 508, 0.9);
  if (on('wedge')) wedge(p, 432, 482, 0.95);
  p.poly([[370, 506], [496, 506], [482, 548], [386, 548]], { f: on('truck') ? '#5b7fc0' : '#4f9a7a' });
  p.rect(364, 500, 138, 10, { f: '#e3b04f' });
  for (const x of [402, 466]) {
    p.ell(x, 550, 13, 13, { f: '#4b3a48' });
    p.ell(x, 550, 5, 5, { f: '#e3b04f', d: 0 });
  }
}

function crew(p, on) {
  folk(p, 318, 524, { sp: 'mouse', s: 0.9, coat: '#e5894f', trousers: '#4f5f8a', hat: 'cap', hatC: '#e3b04f', left: 'up', right: 'down' });
  if (!on('pickaxe')) {
    p.line([[270, 488], [300, 426]], { w: 7.4 });
    p.line([[270, 488], [300, 426]], { w: 4.4, s: '#b9804a' });
    p.blob([[270, 414], [294, 418], [322, 440], [300, 434], [286, 424]], { f: '#cfd8dc' });
    p.ell(283, 462, 5.5, 5.2, { f: '#a99a98', d: 1 });
  }
  folk(p, 216, 520, { sp: 'rabbit', s: 0.9, coat: on('suit') ? '#e3a83c' : '#6f9fc8', skirt: true, apron: '#fdf4dc', left: 'out', right: 'down' });
  // churn and pail
  p.poly([[134, 524], [140, 462], [170, 462], [176, 524]], { f: '#cfd8dc' });
  p.ell(155, 462, 17, 5, { f: '#e6ecee' });
  p.rect(146, 448, 18, 12, { f: '#cfd8dc' });
  for (const y of [482, 508]) p.line([[137, y], [173, y]], { w: 3, s: '#8fa4b0' });
  if (!on('pail')) {
    p.line([[194, 574], [212, 548], [230, 574]], { curve: true, w: 2.6 });
    p.poly([[192, 572], [232, 572], [226, 606], [198, 606]], { f: '#b5703c' });
    p.ell(212, 572, 20, 5.5, { f: '#fdf6e8' });
  }
  // the cow
  p.at(490, 622, { s: 1.05, flip: on('cow') }, () => {
    for (const x of [-26, -12, 18, 30]) p.rect(x - 4, -8, 8, 22, { f: '#f5ead6', d: 1 });
    p.line([[38, -34], [50, -24], [46, -8]], { curve: true, w: 3 });
    p.blob([[-36, -42], [32, -44], [40, -30], [36, -6], [-32, -4], [-40, -20]], { f: '#f9f0de' });
    p.blob([[-2, -43], [20, -43], [22, -26], [6, -20], [-4, -30]], { f: '#5b4a6a', s: false, d: 0 });
    for (const k of [-1, 1]) p.poly([[-44 + k * 12, -50], [-44 + k * 20, -64], [-44 + k * 6, -56]], { f: '#e8d9b0', d: 0 });
    p.blob([[-60, -48], [-44, -58], [-28, -48], [-32, -26], [-44, -18], [-56, -26]], { f: '#f9f0de' });
    p.ell(-44, -25, 13, 9, { f: '#eeb0a6', d: 0 });
    for (const k of [-1, 1]) {
      p.dot(-44 + k * 8, -42, 2.8);
      p.dot(-44 + k * 5, -25, 1.8);
    }
    p.ell(-40, -8, 8, 9, { f: '#e3b04f' });
  });
  // telescope on the far ridge
  for (const k of [-12, 0, 12]) p.line([[322, 326], [322 + k, 350]], { w: 3 });
  p.at(322, 322, { flip: on('telescope'), r: 0 }, () => p.at(0, 0, { r: -0.5 }, () => {
    p.rect(-22, -6, 24, 12, { f: '#e3b04f' });
    p.rect(0, -9, 30, 18, { f: '#8b4a35' });
    p.rect(26, -11, 7, 22, { f: '#e3b04f' });
  }));
}
