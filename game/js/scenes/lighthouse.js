// Lot: "Gull Point Light". One keeper, four floors, and a kettle that must never, ever go out.
import { lighter } from '../pen.js';
import { folk } from '../folk.js';
import { bird, books, clockFace, jar, teapot } from '../props.js';

const WHITE = '#f7efe0';
const RED = '#c8423a';

export default {
  id: 'lighthouse',
  title: 'Gull Point Light',
  by: 'Ambrose Kittiwake',
  slips: [
    { id: 'gull', kind: 'taken', tier: 2, name: 'the gull on the rail' },
    { id: 'lifering', kind: 'taken', tier: 1, name: 'the lifebelt on the wall' },
    { id: 'kettle', kind: 'taken', tier: 2, name: 'the kettle on the stove' },
    { id: 'portrait', kind: 'taken', tier: 2, name: 'the portrait over the bunk' },
    { id: 'crab', kind: 'taken', tier: 2, name: 'the crab on the rocks' },
    { id: 'bolt', kind: 'added', tier: 1, name: 'a fork of lightning' },
    { id: 'bottle', kind: 'added', tier: 2, name: 'a bottle in the surf' },
    { id: 'cat', kind: 'added', tier: 2, name: 'a cat on the stairs' },
    { id: 'bookshelf', kind: 'added', tier: 3, name: 'a globe on the shelf' },
    { id: 'seal', kind: 'added', tier: 1, name: 'a seal behind the rocks' },
    { id: 'dome', kind: 'dyed', tier: 1, name: 'the lamp room roof' },
    { id: 'quilt', kind: 'dyed', tier: 1, name: 'the quilt on the bunk' },
    { id: 'coat', kind: 'dyed', tier: 2, name: "the keeper's coat" },
    { id: 'shipsail', kind: 'dyed', tier: 2, name: "the ship's flag" },
    { id: 'rug', kind: 'dyed', tier: 3, name: 'the rug' },
    { id: 'ship', kind: 'turned', tier: 1, name: 'the steamer out at sea' },
    { id: 'clock', kind: 'turned', tier: 3, name: 'the hands of the clock' },
    { id: 'anchor', kind: 'turned', tier: 2, name: 'the anchor by the door' },
    { id: 'spy', kind: 'turned', tier: 2, name: 'the spyglass at the window' },
    { id: 'windsock', kind: 'turned', tier: 2, name: 'the windsock' },
  ],
  draw(p, on) {
    storm(p, on);
    sea(p, on);
    rocks(p);
    tower(p);
    lampRoom(p, on);
    rooms(p, on);
    shore(p, on);
  },
};

function storm(p, on) {
  p.wash(0, 0, 600, 480, [[0, '#2b3557'], [0.5, '#4f6a8a'], [1, '#8fa9a8']]);
  for (const [x, y, s, c] of [[90, 60, 1.25, '#5b6a8a'], [520, 40, 1.2, '#536284'], [540, 196, 0.9, '#6f84a0'], [46, 236, 0.9, '#6f84a0']]) p.at(x, y, { s }, () => p.blob([[-70, 14], [-56, -8], [-30, -14], [-8, -36], [26, -28], [44, -10], [66, -6], [74, 14], [0, 22]], { f: c, w: 1.4, hatch: false }));
  if (on('bolt')) p.poly([[96, 88], [120, 88], [108, 124], [128, 124], [88, 190], [98, 142], [80, 142]], { f: '#ffe36a' });
  p.ctx.globalAlpha = 0.5;
  for (let i = 0; i < 34; i++) {
    const [x, y] = [(i * 97) % 600, 40 + ((i * 61) % 380)];
    p.line([[x, y], [x - 7, y + 20]], { w: 1.6, s: '#cfe2ea' });
  }
  p.ctx.globalAlpha = 1;
}

function sea(p, on) {
  p.wash(0, 420, 600, 230, [[0, '#4f8a94'], [1, '#1f4a66']]);
  p.line([[0, 420], [600, 420]], { w: 1.6 });
  p.at(92, 414, { flip: on('ship') }, () => {
    for (const [x, y, r] of [[26, -70, 9], [42, -82, 12], [62, -88, 10]]) p.ell(x, y, r * 1.2, r, { f: '#c9d2d4', w: 1.4, d: 2, hatch: false });
    p.rect(8, -62, 16, 28, { f: RED });
    p.rect(8, -54, 16, 7, { f: WHITE, d: 0, w: 1.2 });
    p.rect(-26, -38, 66, 18, { f: WHITE });
    for (const x of [-16, 2, 20]) p.ell(x, -29, 4, 4, { f: '#ffe08a', d: 0, w: 1.3 });
    p.line([[-40, -18], [-40, -66]], { w: 3 });
    p.poly([[-39, -66], [-14, -58], [-39, -50]], { f: on('shipsail') ? '#7a5ab0' : '#f2c14e' });
    p.poly([[-62, -22], [60, -22], [46, 8], [-46, 8]], { f: '#3f4f6a' });
    p.line([[-58, -14], [55, -14]], { w: 3, s: RED });
  });
  for (const [y, c, k] of [[440, '#3f7f90', 6], [484, '#346f86', 8]]) {
    const pts = [[-30, 660]];
    for (let i = 0; i <= 16; i++) pts.push([-30 + i * 42, y + (i % 2 ? k : -k)]);
    p.blob([...pts, [642, 660]], { f: c, d: 4, hatch: false });
  }
  if (on('seal')) seal(p);
}

function seal(p) {
  p.blob([[430, 530], [426, 486], [442, 462], [468, 464], [482, 488], [486, 530]], { f: '#8f9aaa' });
  for (const k of [-1, 1]) {
    p.dot(454 + k * 9, 484, 3.4);
    p.line([[454 + k * 6, 496], [454 + k * 24, 493]], { w: 1.2 });
  }
  p.ell(454, 494, 6, 4, { f: '#2a1a22', d: 0 });
}

function rocks(p) {
  p.blob([[130, 660], [140, 600], [176, 560], [250, 540], [380, 536], [452, 556], [492, 596], [506, 660]], { f: '#7a6a72' });
  p.blob([[450, 660], [462, 560], [496, 524], [548, 514], [596, 536], [640, 600], [640, 660]], { f: '#6a5c68' });
  for (const pts of [[[190, 580], [220, 572], [236, 590]], [[420, 580], [440, 600], [432, 624]], [[520, 548], [548, 560], [552, 590]], [[480, 600], [500, 612], [496, 640]]]) p.line(pts, { curve: true, w: 2, s: '#4b3f4c' });
}

const at = (y) => 78 + (y - 190) * 0.085; // half the tower's width at a height

function tower(p) {
  p.poly([[300 - at(190), 190], [300 + at(190), 190], [300 + at(566), 566], [300 - at(566), 566]], { f: WHITE });
  for (const [a, b] of [[190, 206], [312, 326], [432, 446]]) p.poly([[300 - at(a), a], [300 + at(a), a], [300 + at(b), b], [300 - at(b), b]], { f: RED, d: 2 });
}

function lampRoom(p, on) {
  // the beam goes both ways and is the same in both pictures
  p.ctx.save();
  p.ctx.globalAlpha = 0.34;
  p.poly([[300, 116], [-20, 60], [-20, 176]], { f: '#fff0a0', s: false, d: 0 });
  p.poly([[300, 116], [620, 60], [620, 176]], { f: '#fff0a0', s: false, d: 0 });
  p.ctx.restore();
  p.glow(300, 116, 130, '#fff0a0', 0.9);
  p.rect(250, 78, 100, 88, { f: '#fff3b8', d: 0 });
  p.ell(300, 124, 20, 26, { f: '#ffd65e' });
  p.ell(300, 124, 9, 15, { f: '#fffbe6', d: 0 });
  p.rect(286, 150, 28, 14, { f: '#e3b04f' });
  for (const x of [250, 278, 322, 350]) p.line([[x, 78], [x, 166]], { w: 3 });
  p.blob([[240, 82], [252, 48], [300, 24], [348, 48], [360, 82], [300, 88]], { f: on('dome') ? '#3f8f7a' : RED });
  p.line([[300, 26], [300, 4]], { w: 3 });
  p.ell(300, 22, 8, 8, { f: '#e3b04f' });
  // gallery rail
  p.rect(206, 176, 188, 16, { f: '#4b4a66' });
  for (let x = 212; x <= 390; x += 22) p.line([[x, 176], [x, 152]], { w: 2.6 });
  p.line([[208, 152], [392, 152]], { w: 3.4 });
  if (!on('gull')) bird(p, 228, 144, { s: 1.2, c: '#f7f3ea', breast: '#ffffff' });
  p.line([[388, 152], [388, 106]], { w: 3 });
  p.at(388, 112, { flip: on('windsock') }, () => {
    p.poly([[0, -10], [58, -2], [58, 10], [0, 10]], { f: '#fdf4dc' });
    p.poly([[0, -10], [17, -8], [17, 10], [0, 10]], { f: '#e5703c', d: 0 });
    p.poly([[34, -5], [49, -3], [49, 10], [34, 10]], { f: '#e5703c', d: 0 });
  });
}

/** Cut-away rooms: a dark opening, the far wall, a floor. */
function room(p, y, h, wall, draw) {
  const [a, b] = [at(y) - 11, at(y + h) - 11];
  const path = p.polyPath([[300 - a, y], [300 + a, y], [300 + b, y + h], [300 - b, y + h]]);
  p.put(path, { f: wall, d: 0 });
  p.clip(path, () => {
    p.glow(300, y + 20, 120, '#ffe9a8', 0.5);
    p.rect(180, y + h - 8, 240, 12, { f: '#a5673f', d: 0 });
    draw(y + h - 8);
  });
  p.put(path, { w: 3 });
}

function rooms(p, on) {
  // top: the keeper at the window
  room(p, 212, 94, '#8fb0b5', (f) => {
    p.ell(264, f - 48, 22, 22, { f: '#3f5f80' });
    p.line([[242, f - 48], [286, f - 48]], { w: 2 });
    p.line([[264, f - 70], [264, f - 26]], { w: 2 });
    p.at(292, f - 40, { flip: on('spy') }, () => {
      p.line([[0, 6], [-9, 40]], { w: 3 });
      p.line([[0, 6], [9, 40]], { w: 3 });
      p.at(0, 0, { r: 0.22 }, () => {
        p.rect(-26, -7, 32, 14, { f: '#8b4a35' });
        p.rect(4, -5, 20, 10, { f: '#e3b04f' });
      });
    });
    folk(p, 344, f, { sp: 'otter', s: 0.84, coat: on('coat') ? '#c8483a' : '#e8b23c', hat: 'bobble', hatC: '#33507a', band: '#fdf4dc', left: 'down', right: 'down' });
  });
  // middle: the bunk and the books
  room(p, 332, 94, '#c9a58a', (f) => {
    if (!on('portrait')) {
      p.rect(232, f - 80, 30, 32, { f: '#e3b04f' });
      p.rect(237, f - 75, 20, 22, { f: '#8fc0c8', d: 0 });
      p.blob([[240, f - 55], [242, f - 64], [247, f - 70], [252, f - 64], [254, f - 55]], { f: '#5b4a7a', d: 0, w: 1.2 });
    }
    p.rect(218, f - 26, 96, 18, { f: '#8a5336' });
    p.rect(218, f - 8, 8, 8, { f: '#6b402c' });
    p.rect(306, f - 8, 8, 8, { f: '#6b402c' });
    p.blob([[222, f - 24], [226, f - 38], [246, f - 40], [250, f - 24]], { f: '#fdf6e4' });
    p.blob([[244, f - 22], [248, f - 36], [290, f - 38], [314, f - 30], [316, f - 12], [246, f - 10]], { f: on('quilt') ? '#d9607a' : '#4f8f8a' });
    for (const x of [262, 280, 298]) p.line([[x, f - 36], [x - 2, f - 11]], { w: 1.4, s: '#f7e8c0' });
    p.rect(324, f - 56, 62, 6, { f: '#6b402c', d: 0 });
    books(p, 326, f - 56, 34, 24, 8);
    if (on('bookshelf')) {
      p.ell(372, f - 68, 9, 9, { f: '#5fa8d0', d: 1 });
      p.line([[366, f - 70], [372, f - 66], [378, f - 72]], { curve: true, w: 2.4, s: '#8fbf63' });
      p.line([[368, f - 57], [376, f - 57]], { w: 3 });
    }
    clockFace(p, 290, f - 64, 14, on('clock') ? 3 : 9, on('clock') ? 30 : 5, { rim: RED });
    folk(p, 356, f, { sp: 'mouse', s: 0.5, coat: '#8a6fc0', asleep: true });
  });
  // ground floor: the stove and the stairs
  room(p, 452, 106, '#a5b58f', (f) => {
    p.rect(214, f - 46, 50, 46, { f: '#4b4a58' });
    p.rect(222, f - 34, 34, 22, { f: '#f2913c', r: 4 });
    for (const x of [230, 239, 248]) p.line([[x, f - 34], [x, f - 12]], { w: 2 });
    p.rect(218, f - 106, 12, 60, { f: '#5d5c6c' });
    if (!on('kettle')) teapot(p, 248, f - 46, 0.72, '#c8483a', { knob: '#2a1a22' });
    p.ell(310, f + 1, 46, 7, { f: on('rug') ? '#5fa8b8' : '#d4624a', d: 1 });
    for (let i = 0; i < 5; i++) p.rect(350 + i * 12, f - 12 - i * 16, 46, 10, { f: '#c98f5a', d: 1 });
    if (on('cat')) p.at(376, f - 46, { s: 1 }, () => {
      p.blob([[-12, 2], [-14, -14], [-4, -22], [8, -18], [12, 2]], { f: '#4b4658' });
      p.ell(-3, -26, 10, 9, { f: '#4b4658' });
      for (const k of [-1, 1]) p.poly([[-3 + k * 9, -29], [-3 + k * 9, -42], [-3 + k * 1, -34]], { f: '#4b4658', d: 0 });
      for (const k of [-1, 1]) p.dot(-3 + k * 4, -27, 2, '#ffe36a');
    });
    jar(p, 284, f - 62, 14, 22, '#e3a23c');
    jar(p, 304, f - 62, 14, 18, '#b5473c');
    p.rect(272, f - 62, 46, 5, { f: '#6b402c', d: 0 });
    folk(p, 310, f + 2, { sp: 'cat', s: 0.62, coat: '#5f8fb5', apron: '#fdf4dc', left: 'out' });
  });
}

function shore(p, on) {
  if (!on('lifering')) {
    p.line([[392, 340], [432, 352]], { w: 3 });
    p.line([[432, 352], [432, 364]], { w: 2 });
    p.ell(432, 386, 23, 23, { f: '#fdf4dc' });
    for (const a of [0.4, 1.97, 3.54, 5.11]) p.line([[432 + Math.cos(a) * 13, 386 + Math.sin(a) * 13], [432 + Math.cos(a) * 21, 386 + Math.sin(a) * 21]], { w: 9, s: RED, cap: 'butt' });
    p.ell(432, 386, 11, 11, { f: '#6f96a0', d: 0 });
  }
  p.at(176, 574, { r: -0.2, flip: on('anchor') }, () => p.at(0, 0, { r: 0.35 }, () => {
    p.ell(0, -52, 7, 7, { s: '#3f4a58', w: 4.4 });
    p.line([[0, -44], [0, 10]], { w: 8, s: '#3f4a58' });
    p.line([[-14, -34], [14, -34]], { w: 6, s: '#3f4a58' });
    p.line([[-28, -14], [-20, 6], [0, 14], [20, 6], [28, -14]], { curve: true, w: 8, s: '#3f4a58' });
  }));
  if (!on('crab')) p.at(402, 594, { s: 1 }, () => {
    for (const k of [-1, 1]) {
      for (const j of [0, 1, 2]) p.line([[k * 14, 2 + j * 3], [k * 26, j * 5], [k * 30, 10 + j * 4]], { w: 3 });
      p.line([[k * 14, -4], [k * 26, -12]], { w: 5 });
      p.blob([[k * 22, -12], [k * 20, -26], [k * 28, -20], [k * 35, -26], [k * 34, -11]], { f: '#e5573c' });
      p.line([[k * 6, -10], [k * 7, -19]], { w: 2 });
      p.dot(k * 7, -20, 3);
    }
    p.blob([[-20, 2], [-12, -11], [12, -11], [20, 2], [10, 11], [-10, 11]], { f: '#e5573c' });
  });
  // foam and spray round the rocks
  for (const [x, y, r] of [[120, 612, 14], [140, 594, 10], [104, 630, 16], [510, 640, 14], [84, 640, 12], [462, 640, 12]]) p.ell(x, y, r * 1.2, r, { f: '#e6f2ee', w: 1.4, d: 2, hatch: false });
  if (on('bottle')) p.at(50, 560, { r: -0.5 }, () => {
    p.rect(-18, -9, 34, 18, { f: '#8fd0a8', r: 6 });
    p.rect(14, -5, 13, 10, { f: '#8fd0a8' });
    p.rect(26, -4, 7, 8, { f: '#b98646', d: 0 });
    p.rect(-11, -5, 18, 9, { f: '#fdf4dc', d: 0, w: 1.2 });
  });
  for (const [x, y] of [[20, 520], [40, 600], [112, 500], [550, 460], [446, 476]]) p.line([[x, y], [x + 18, y - 6], [x + 36, y]], { curve: true, s: '#d6ece6', w: 2.4 });
  folk(p, 552, 534, { sp: 'fox', s: 0.82, coat: '#4f7f6a', hat: 'cap', hatC: '#e8b23c', left: 'up', right: 'down' });
  p.tube([[300 - 9, 566], [300, 580], [330, 606], [360, 640]], 12, lighter('#7a6a72', 0.35), { ow: 2 });
}
