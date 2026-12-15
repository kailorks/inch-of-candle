// Lot: "Mother Nettle's Remedies". Cures for hiccups, homework and small dragons, stirred while you wait.
import { lighter, darker, hash } from '../pen.js';
import { folk } from '../folk.js';
import { jar, leaf, books, mushroom } from '../props.js';

const WALL = '#5b4a7f';
const WOOD = '#8a5336';
const BRASS = '#e3b04f';

export default {
  id: 'potion-shop',
  title: "Mother Nettle's Remedies",
  by: 'Isolde Wormwood',
  slips: [
    { id: 'skull', kind: 'taken', tier: 2, name: 'the hourglass on the shelf' },
    { id: 'broom', kind: 'taken', tier: 1, name: 'the broom by the door' },
    { id: 'herb', kind: 'taken', tier: 2, name: 'a bunch of drying herbs' },
    { id: 'weight', kind: 'taken', tier: 3, name: 'a weight by the scales' },
    { id: 'mushroom', kind: 'taken', tier: 2, name: 'a toadstool in the basket' },
    { id: 'spider', kind: 'added', tier: 2, name: 'a spider on a thread' },
    { id: 'toad', kind: 'added', tier: 1, name: 'a toad on the counter' },
    { id: 'spoon', kind: 'added', tier: 2, name: 'a spoon in the cauldron' },
    { id: 'label', kind: 'added', tier: 3, name: 'a label on the tall bottle' },
    { id: 'candle', kind: 'added', tier: 2, name: 'a candle on the books' },
    { id: 'brew', kind: 'dyed', tier: 1, name: 'the brew in the cauldron' },
    { id: 'flask', kind: 'dyed', tier: 2, name: 'the round flask' },
    { id: 'hatband', kind: 'dyed', tier: 2, name: "the band on the witch's hat" },
    { id: 'bottle', kind: 'dyed', tier: 3, name: 'a bottle on the top shelf' },
    { id: 'curtain', kind: 'dyed', tier: 1, name: 'the curtain' },
    { id: 'raven', kind: 'turned', tier: 1, name: 'the raven on the perch' },
    { id: 'scales', kind: 'turned', tier: 2, name: 'the tilt of the scales' },
    { id: 'moon', kind: 'turned', tier: 2, name: 'the moon in the window' },
    { id: 'key', kind: 'turned', tier: 3, name: 'the key on its hook' },
    { id: 'customer', kind: 'turned', tier: 2, name: 'the bandaged hedgehog' },
  ],
  draw(p, on) {
    shop(p, on);
    night(p, on);
    shelvesOfBottles(p, on);
    ceiling(p, on);
    witch(p, on);
    cauldron(p, on);
    counter(p, on);
    floor(p, on);
  },
};

function shop(p, on) {
  p.wash(0, 0, 600, 640, [[0, '#44386a'], [0.6, WALL], [1, '#6f5a8a']]);
  p.dabs(0, 60, 600, 420, 40, (x, y) => p.star(x, y, 5, { f: '#70609a', s: false }, 4, 0.36), 21);
  p.rect(-5, 520, 610, 130, { f: '#7a5544' });
  for (const y of [548, 580, 616]) p.line([[-5, y], [605, y]], { w: 1.6, s: '#553a34' });
  p.rect(-5, 508, 610, 14, { f: '#54383a' });
  p.glow(200, 430, 230, on('brew') ? '#f2a0d0' : '#9ff0a0', 0.32);
}

function night(p, on) {
  // the window on the left
  p.rect(28, 92, 128, 150, { f: WOOD, r: 60 });
  const glass = p.roundPath(40, 104, 104, 130, 50);
  p.put(glass, { f: '#1f2f5a', d: 0 });
  p.clip(glass, () => {
    for (let i = 0; i < 14; i++) p.dot(44 + hash(i, 4) * 96, 108 + hash(i, 7) * 90, 1.4, '#fdf0c8');
    p.glow(118, 152, 60, '#fff0b0', 0.6);
    p.at(118, 150, { flip: on('moon') }, () => p.blob([[8, -26], [-13, -21], [-24, 0], [-13, 21], [8, 26], [-5, 14], [-10, 0], [-5, -14]], { f: '#ffedb5', hatch: false }));
    p.blob([[30, 240], [50, 206], [84, 216], [116, 200], [150, 214], [150, 240]], { f: '#2f4a4f', d: 0 });
  });
  p.put(glass, { w: 2.6 });
  p.line([[92, 104], [92, 234]], { w: 5 });
  p.line([[92, 104], [92, 234]], { w: 2.6, s: WOOD });
  const cloth = on('curtain') ? '#3f8f8a' : '#b5473c';
  p.blob([[22, 92], [58, 92], [50, 140], [38, 190], [46, 246], [18, 246]], { f: cloth });
  for (const x of [30, 42]) p.line([[x, 96], [x - 6, 160], [x - 4, 240]], { curve: true, w: 1.4, s: darker(cloth, 0.4) });
  p.line([[12, 90], [172, 90]], { w: 7 });
  p.line([[12, 90], [172, 90]], { w: 4, s: BRASS });
}

/** A bottle standing at x,y: round, tall or square, with a cork. */
function bottle(p, x, y, w, h, c, shape = 'tall') {
  if (shape === 'round') {
    p.rect(x - w * 0.16, y - h, w * 0.32, h * 0.5, { f: '#dfeee6' });
    p.ell(x, y - w * 0.46, w * 0.48, w * 0.46, { f: '#dfeee6' });
    p.clip(p.ellPath(x, y - w * 0.46, w * 0.46, w * 0.44), () => p.rect(x - w, y - w * 0.56, w * 2, w, { f: c, d: 2 }));
    p.ell(x, y - w * 0.46, w * 0.48, w * 0.46, { w: 1.8 });
  } else if (shape === 'cone') {
    p.poly([[x - w * 0.14, y - h], [x + w * 0.14, y - h], [x + w * 0.14, y - h * 0.62], [x + w / 2, y], [x - w / 2, y], [x - w * 0.14, y - h * 0.62]], { f: '#dfeee6' });
    p.poly([[x - w * 0.3, y - h * 0.36], [x + w * 0.3, y - h * 0.36], [x + w / 2 - 2, y - 2], [x - w / 2 + 2, y - 2]], { f: c, s: false, d: 2 });
  } else {
    p.rect(x - w * 0.2, y - h, w * 0.4, h * 0.4, { f: '#dfeee6' });
    p.rect(x - w / 2, y - h * 0.74, w, h * 0.74, { f: c, r: 5 });
  }
  p.rect(x - w * 0.16, y - h - 6, w * 0.32, 9, { f: '#b98646', r: 2 });
}

function shelvesOfBottles(p, on) {
  for (const y of [166, 258, 350]) p.rect(330, y, 264, 11, { f: WOOD });
  for (const x of [342, 576]) p.rect(x, 80, 9, 290, { f: darker(WOOD, 0.2), d: 2 });
  // top
  bottle(p, 372, 166, 24, 60, on('bottle') ? '#f2c14e' : '#5fa8c4');
  bottle(p, 410, 166, 38, 52, '#d9607a', 'cone');
  bottle(p, 446, 166, 20, 46, '#7fb54a');
  jar(p, 482, 166, 30, 48, '#e8923c', { label: true });
  bottle(p, 518, 166, 22, 62, '#8a6fc0');
  bottle(p, 552, 166, 36, 50, '#4fa88a', 'cone');
  // middle
  bottle(p, 386, 258, 52, 66, on('flask') ? '#e5573c' : '#4f8fc8', 'round');
  bottle(p, 434, 258, 26, 70, '#c86a3c');
  if (on('label')) {
    p.rect(422, 224, 24, 20, { f: '#fdf4dc', d: 0, w: 1.4 });
    p.line([[426, 231], [442, 231]], { w: 1.4 });
    p.line([[426, 238], [438, 238]], { w: 1.4 });
  }
  if (!on('skull')) p.at(480, 228, {}, () => {
    for (const y of [-29, 23]) p.rect(-18, y, 36, 7, { f: '#b5703c' });
    p.blob([[-12, -22], [12, -22], [9, -9], [2, 0], [9, 10], [12, 23], [-12, 23], [-9, 10], [-2, 0], [-9, -9]], { f: '#e4f1ea' });
    p.poly([[-10, 22], [10, 22], [7, 12], [0, 6], [-7, 12]], { f: '#e98aa0', s: false, d: 0 });
    for (const x of [-15, 15]) p.line([[x, -22], [x, 23]], { w: 2.4, s: '#b5703c' });
  });
  books(p, 508, 258, 62, 62, 17);
  // bottom: crystal ball, mortar, scroll rack
  p.ell(390, 344, 20, 7, { f: BRASS });
  p.ell(390, 320, 22, 22, { f: '#bfe0f2' });
  p.blob([[376, 324], [386, 314], [396, 322], [404, 316], [404, 332], [390, 338], [378, 334]], { f: '#e6b8e0', s: false, d: 0 });
  p.poly([[430, 324], [470, 324], [462, 350], [438, 350]], { f: '#9a94a4' });
  p.line([[458, 326], [472, 300]], { w: 9 });
  p.line([[458, 326], [472, 300]], { w: 6, s: '#c9c4cc' });
  for (const [x, y] of [[494, 340], [514, 340], [534, 340], [504, 324], [524, 324]]) {
    p.ell(x, y, 10, 9, { f: '#f2e2b8' });
    p.ell(x, y, 4, 4, { w: 1.3 });
  }
  bottle(p, 560, 350, 22, 58, '#7fb54a');
}

function ceiling(p, on) {
  p.rect(-5, 30, 610, 26, { f: WOOD });
  p.rect(-5, -5, 610, 36, { f: '#3a2c4c', d: 0 });
  for (const x of [60, 220, 380, 540]) p.dot(x, 43, 3, '#4a2c24');
  // bunches of herbs
  for (const [x, c, id] of [[196, '#6a9a54', 'herb'], [238, '#b98fc4'], [282, '#8fb860']]) {
    if (id && on(id)) continue;
    p.line([[x, 52], [x, 74]], { w: 1.8 });
    for (const r of [-0.42, -0.2, 0, 0.2, 0.42]) leaf(p, x, 80, 46, 13, Math.PI / 2 + r, c);
    p.rect(x - 8, 72, 16, 9, { f: '#e7d3a2', r: 3 });
  }
  if (on('spider')) {
    p.line([[318, 54], [318, 112]], { w: 1.3, s: '#f3ecdc' });
    for (const k of [-1, 1]) for (const j of [-1, 0, 1]) p.line([[318, 120 + j * 3], [318 + k * 13, 112 + j * 9], [318 + k * 18, 122 + j * 10]], { w: 2 });
    p.ell(318, 121, 10, 11, { f: '#3b3350' });
    for (const k of [-1, 1]) p.dot(318 + k * 4, 124, 2.4, '#fff8dc');
  }
  // the raven's perch
  p.line([[250, 206], [314, 206]], { w: 8 });
  p.line([[250, 206], [314, 206]], { w: 5, s: BRASS });
  p.line([[282, 206], [282, 182]], { w: 2 });
  p.at(282, 204, { flip: on('raven') }, () => {
    p.poly([[-10, -12], [-36, 12], [-26, 18], [-2, -2]], { f: '#2f2a44' });
    p.blob([[-16, -10], [-10, -32], [6, -44], [20, -36], [20, -16], [8, 0], [-8, 0]], { f: '#3b3558' });
    p.poly([[18, -36], [38, -28], [18, -24]], { f: '#e3a23c', d: 1 });
    p.ell(12, -33, 4, 4, { f: '#fff8dc', d: 0, w: 1.2 });
    p.dot(13, -33, 2);
    p.blob([[-12, -20], [4, -26], [8, -12], [-6, -4]], { f: '#2f2a44', w: 1.4 });
  });
  // a key on its hook
  p.ell(188, 196, 5, 5, { f: BRASS, d: 0 });
  p.at(188, 206, { flip: on('key') }, () => {
    p.ell(0, 6, 9, 9, { w: 8 });
    p.ell(0, 6, 9, 9, { w: 4.6, s: BRASS });
    p.line([[0, 16], [0, 46]], { w: 7 });
    p.line([[0, 16], [0, 46]], { w: 4, s: BRASS });
    p.poly([[2, 32], [14, 32], [14, 38], [2, 38]], { f: BRASS, d: 0, w: 1.4 });
    p.poly([[2, 41], [11, 41], [11, 47], [2, 47]], { f: BRASS, d: 0, w: 1.4 });
  });
}

function witch(p, on) {
  folk(p, 258, 522, { sp: 'cat', s: 1.62, coat: '#3f7f6a', hat: 'witch', hatC: '#2f2a50', band: on('hatband') ? '#7fd0c4' : '#e5894f', cape: '#2f2a50', left: 'out', right: 'up', scarf: '#f2c14e' });
}

function cauldron(p, on) {
  const brew = on('brew') ? '#e070b8' : '#8fd45a';
  for (const [x, y] of [[104, 560], [196, 560]]) p.poly([[x - 7, y - 24], [x + 7, y - 24], [x + 3, y + 10], [x - 3, y + 10]], { f: '#3b3747' });
  for (const [x, h, c] of [[120, 24, '#f2913c'], [140, 34, '#ffcf5a'], [160, 34, '#f2913c'], [180, 24, '#ffcf5a']]) p.blob([[x - 10, 576], [x - 5, 566 - h * 0.4], [x, 572 - h], [x + 6, 566 - h * 0.4], [x + 10, 576]], { f: c, d: 0, w: 1.6 });
  p.blob([[78, 470], [72, 506], [88, 548], [150, 562], [212, 548], [228, 506], [222, 470], [150, 460]], { f: '#4b4658' });
  if (on('spoon')) {
    p.line([[128, 468], [92, 398]], { w: 8 });
    p.line([[128, 468], [92, 398]], { w: 5, s: '#c98f5a' });
    p.ell(90, 392, 9, 12, { f: '#c98f5a', rot: -0.45 });
  }
  p.ell(150, 468, 80, 17, { f: '#6a6478' });
  p.ell(150, 468, 68, 12, { f: brew, d: 0 });
  for (const [x, y, r] of [[120, 464, 7], [142, 471, 9], [172, 463, 8], [190, 469, 5]]) p.ell(x, y, r, r * 0.7, { f: lighter(brew, 0.4), w: 1.3, d: 0 });
  for (const [x, y, r] of [[150, 436, 8], [164, 414, 5], [134, 410, 6]]) p.ell(x, y, r, r, { f: lighter(brew, 0.5), w: 1.4, d: 1 });
  for (const k of [-1, 1]) p.ell(150 + k * 80, 492, 8, 9, { s: '#2a1a22', w: 4.4 });
  p.star(150, 516, 15, { f: BRASS, w: 1.6 }, 5, 0.46);
}

function counter(p, on) {
  p.rect(352, 456, 260, 112, { f: '#9a6240' });
  for (const x of [364, 446, 528]) {
    p.rect(x, 478, 72, 76, { f: '#b3754a' });
    p.ell(x + 36, 516, 7, 7, { f: BRASS });
  }
  p.rect(340, 442, 272, 17, { f: '#c48a58' });
  // scales
  p.rect(424, 434, 40, 8, { f: BRASS });
  p.line([[444, 436], [444, 386]], { w: 7 });
  p.line([[444, 436], [444, 386]], { w: 4, s: BRASS });
  const t = on('scales') ? -9 : 9;
  p.line([[412, 388 + t], [476, 388 - t]], { w: 7 });
  p.line([[412, 388 + t], [476, 388 - t]], { w: 4, s: BRASS });
  for (const k of [-1, 1]) {
    const [x, y] = [444 + k * 32, 388 - k * t];
    p.line([[x - 13, y + 22], [x, y], [x + 13, y + 22]], { w: 1.4 });
    p.blob([[x - 15, y + 21], [x + 15, y + 21], [x + 9, y + 30], [x - 9, y + 30]], { f: BRASS });
  }
  p.ell(444, 384, 6, 6, { f: lighter(BRASS, 0.3) });
  for (const [x, s, id] of [[496, 1.1], [516, 0.9, 'weight'], [533, 0.7]]) {
    if (id && on(id)) continue;
    p.poly([[x - 9 * s, 442], [x - 7 * s, 442 - 17 * s], [x + 7 * s, 442 - 17 * s], [x + 9 * s, 442]], { f: '#7a8494' });
    p.ell(x, 442 - 20 * s, 4.4 * s, 4.4 * s, { f: '#7a8494', d: 0 });
  }
  if (on('toad')) p.at(374, 442, {}, () => {
    p.blob([[-24, 0], [-22, -16], [-8, -26], [10, -26], [22, -14], [24, 0]], { f: '#8fa84a' });
    for (const k of [-1, 1]) {
      p.ell(k * 9, -27, 7, 7, { f: '#8fa84a' });
      p.ell(k * 9, -28, 4, 4, { f: '#ffe9a0', d: 0, w: 1.1 });
      p.dot(k * 9, -28, 1.9);
    }
    p.line([[-13, -14], [0, -10], [13, -14]], { curve: true, w: 2 });
  });
  for (const [k, c] of [[0, '#b5473c'], [1, '#e7d3a2'], [2, '#3f7f8a']]) p.rect(548 + (k % 2) * 4, 430 - k * 13, 46, 13, { f: c, w: 1.4, d: 2, hatch: false });
  if (on('candle')) {
    p.glow(574, 364, 34, '#ffd772', 0.9);
    p.rect(568, 378, 12, 26, { f: '#fdf4dc', r: 2 });
    p.blob([[570, 376], [574, 358], [578, 376], [574, 379]], { f: '#ffcf5a', d: 0, w: 1.3 });
  }
}

function floor(p, on) {
  if (!on('broom')) p.at(36, 596, { r: 0.1 }, () => {
    p.line([[0, -60], [0, -230]], { w: 8 });
    p.line([[0, -60], [0, -230]], { w: 5, s: '#c98f5a' });
    p.blob([[-8, -66], [8, -66], [24, 4], [0, 10], [-24, 4]], { f: '#e3b25a' });
    for (const x of [-10, 0, 10]) p.line([[x * 0.4, -50], [x * 1.6, 2]], { w: 1.3, s: '#a5762f' });
    p.line([[-11, -52], [11, -52]], { w: 4, s: '#b5473c' });
  });
  // a customer waiting with a sore paw
  p.at(322, 622, { flip: on('customer') }, () => {
    folk(p, 0, 0, { sp: 'hedgehog', s: 0.98, coat: '#d98a5a', left: 'up', right: 'down', scarf: '#5f8fb5' });
    p.ell(-37, -68, 12, 12, { f: '#fdf6e8' });
    for (const y of [-72, -65]) p.line([[-48, y], [-27, y + 3]], { w: 1.4 });
  });
  // a basket of toadstools
  for (const [x, y, c, id] of [[452, 600, '#d4493c'], [484, 594, '#e3a23c'], [516, 602, '#8a6fc0', 'mushroom']]) {
    if (id && on(id)) continue;
    mushroom(p, x, y, 1.1, c);
  }
  p.poly([[428, 594], [538, 594], [526, 632], [440, 632]], { f: '#c98f5a' });
  for (const y of [604, 614, 624]) p.line([[432, y], [534, y]], { w: 1.4, s: '#8a5a34' });
  for (let x = 446; x < 530; x += 14) p.line([[x, 596], [x + 1, 631]], { w: 1.2, s: '#8a5a34' });
}
