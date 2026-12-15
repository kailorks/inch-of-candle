// Lot: "Madame Plume, Hatter". Every head is measured twice and flattered once.
import { lighter, darker } from '../pen.js';
import { folk } from '../folk.js';
import { flower, pot, leaf } from '../props.js';

const PINK = '#e9b3b0';
const WOOD = '#a5673f';
const GILT = '#e3b04f';

export default {
  id: 'hat-shop',
  title: 'Madame Plume, Hatter',
  by: 'Delphine Bandeau',
  slips: [
    { id: 'scissors', kind: 'taken', tier: 2, name: 'the scissors on the table' },
    { id: 'spool', kind: 'taken', tier: 3, name: 'a spool of thread' },
    { id: 'hatbox', kind: 'taken', tier: 1, name: 'the top hatbox' },
    { id: 'sailor', kind: 'taken', tier: 2, name: 'a hat from the middle shelf' },
    { id: 'tassel', kind: 'taken', tier: 2, name: "the mirror's bow" },
    { id: 'bee', kind: 'added', tier: 3, name: 'a bee on the straw hat' },
    { id: 'mouse', kind: 'added', tier: 2, name: 'a mouse in a hat' },
    { id: 'cherries', kind: 'added', tier: 2, name: 'cherries on the green bonnet' },
    { id: 'sparrow', kind: 'added', tier: 1, name: 'a bird on the lamp' },
    { id: 'glasses', kind: 'added', tier: 2, name: "madame's spectacles" },
    { id: 'plume', kind: 'dyed', tier: 1, name: 'the great plume' },
    { id: 'gown', kind: 'dyed', tier: 1, name: "madame's gown" },
    { id: 'ribbon', kind: 'dyed', tier: 2, name: 'a roll of ribbon' },
    { id: 'band', kind: 'dyed', tier: 3, name: 'the band on the top hat' },
    { id: 'cushion', kind: 'dyed', tier: 2, name: 'the velvet stool' },
    { id: 'customer', kind: 'turned', tier: 1, name: 'the cat at the mirror' },
    { id: 'fez', kind: 'turned', tier: 3, name: 'the tassel on the fez' },
    { id: 'admiral', kind: 'turned', tier: 2, name: "the admiral's hat" },
    { id: 'cane', kind: 'turned', tier: 2, name: 'the umbrella in the stand' },
    { id: 'iron', kind: 'turned', tier: 2, name: 'the iron' },
  ],
  draw(p, on) {
    shop(p);
    lamp(p, on);
    shelves(p, on);
    mirror(p, on);
    customer(p, on);
    table(p, on);
    front(p, on);
  },
};

function shop(p) {
  p.wash(0, 0, 600, 640, [[0, '#d99a9a'], [0.7, PINK], [1, '#f0cbbd']]);
  for (let x = 10; x < 600; x += 40) {
    p.rect(x, -5, 18, 520, { f: '#dfa3a2', s: false, d: 0 });
    for (let y = 30; y < 500; y += 58) p.star(x + 9, y + ((x / 40) % 2 | 0) * 28, 5, { f: '#f5d3c8', s: false }, 4, 0.4);
  }
  p.rect(-5, 500, 610, 150, { f: '#8f5f6f' });
  for (let i = -1; i < 9; i++) for (const [r, y] of [[0, 512], [1, 552], [2, 592]]) p.poly([[i * 76 + (r % 2) * 38, y], [i * 76 + 38 + (r % 2) * 38, y - 9], [i * 76 + 76 + (r % 2) * 38, y], [i * 76 + 38 + (r % 2) * 38, y + 9]], { f: '#a5788a', s: '#7a4c5c', w: 1.1, d: 0 });
  p.rect(-5, 490, 610, 14, { f: '#fdf1dc' });
  p.rect(-5, -5, 610, 24, { f: '#fdf1dc' });
}

function lamp(p, on) {
  p.line([[300, 18], [300, 52]], { w: 3 });
  p.glow(300, 92, 130, '#fff3c0', 0.8);
  for (const k of [-1, 1]) {
    p.line([[300, 60], [300 + k * 30, 74], [300 + k * 50, 58]], { curve: true, w: 6 });
    p.line([[300, 60], [300 + k * 30, 74], [300 + k * 50, 58]], { curve: true, w: 3.4, s: GILT });
    p.poly([[300 + k * 50 - 15, 56], [300 + k * 50 - 9, 34], [300 + k * 50 + 9, 34], [300 + k * 50 + 15, 56]], { f: '#fff0b8' });
  }
  p.ell(300, 62, 10, 12, { f: GILT });
  if (on('sparrow')) p.at(300, 48, { s: 1.1 }, () => {
    p.blob([[-14, -4], [-28, -12], [-24, 0], [-10, 4]], { f: '#4f7f9a' });
    p.blob([[-14, -2], [-6, -18], [8, -22], [17, -14], [12, 0], [0, 4]], { f: '#5f9fc0' });
    p.poly([[16, -16], [27, -13], [15, -10]], { f: '#f2a23c', d: 0, w: 1.1 });
    p.dot(10, -15, 2);
  });
}

// ---- hats on stands ----------------------------------------------------------------------------------------

function stand(p, x, y, h) {
  p.ell(x, y - 2, 14, 4, { f: WOOD });
  p.line([[x, y - 3], [x, y - h]], { w: 6 });
  p.line([[x, y - 3], [x, y - h]], { w: 3.4, s: '#c98f5a' });
}

const brim = (p, x, y, w, c) => p.ell(x, y, w, w * 0.2, { f: c });

function shelves(p, on) {
  for (const y of [172, 272]) p.rect(20, y, 270, 11, { f: WOOD });
  p.rect(322, 172, 110, 11, { f: WOOD });
  for (const [x, y] of [[40, 183], [264, 183], [40, 283], [264, 283], [336, 183], [416, 183]]) p.poly([[x - 5, y], [x + 5, y], [x, y + 16]], { f: GILT, d: 1 });
  // top shelf: straw with flowers, top hat, the great plume
  stand(p, 62, 172, 30);
  p.blob([[40, 136], [44, 116], [62, 109], [80, 116], [84, 136]], { f: '#f2d58a' });
  brim(p, 62, 138, 38, '#f2d58a');
  p.line([[40, 132], [62, 137], [84, 132]], { curve: true, w: 6, s: '#5f9ac0' });
  if (on('bee')) p.at(72, 104, {}, () => {
    p.ell(-3, -9, 6, 5, { f: '#e8f4f2', w: 1.2, d: 0 });
    p.ell(0, 0, 11, 8, { f: '#f7c440', d: 1 });
    for (const x of [-3, 4]) p.line([[x, -7], [x, 7]], { w: 3 });
  });
  stand(p, 150, 172, 28);
  p.rect(132, 90, 36, 52, { f: '#3b3350' });
  p.rect(132, 126, 36, 10, { f: on('band') ? '#7fd06a' : '#c8483a', d: 0 });
  brim(p, 150, 143, 30, '#3b3350');
  stand(p, 234, 172, 28);
  p.blob([[210, 140], [214, 122], [234, 114], [254, 122], [258, 140]], { f: '#7a4f8a' });
  brim(p, 234, 142, 40, '#7a4f8a');
  const plume = on('plume') ? '#f2b23c' : '#4fa8a0';
  p.blob([[248, 134], [246, 96], [222, 66], [190, 62], [204, 76], [190, 86], [212, 92], [204, 106], [228, 108], [236, 136]], { f: plume });
  p.line([[244, 134], [236, 98], [204, 72]], { curve: true, w: 1.8, s: darker(plume, 0.4) });
  // middle shelf: bonnet, fez, sailor hat
  stand(p, 66, 272, 26);
  p.blob([[38, 246], [42, 222], [66, 210], [90, 222], [94, 246], [66, 252]], { f: '#7fb06a' });
  p.blob([[34, 246], [66, 254], [98, 246], [94, 256], [66, 264], [38, 256]], { f: '#fdf4dc' });
  if (on('cherries')) {
    p.line([[60, 226], [66, 214], [74, 228]], { w: 1.8 });
    for (const [x, y] of [[59, 230], [75, 232]]) p.ell(x, y, 7, 7, { f: '#d4243c', d: 1.5 });
  }
  stand(p, 152, 272, 26);
  p.poly([[132, 248], [137, 214], [167, 214], [172, 248]], { f: '#c8323c' });
  p.at(152, 212, { flip: on('fez') }, () => {
    p.line([[0, 0], [14, 2], [24, 8], [25, 22]], { curve: true, w: 2.6 });
    p.poly([[21, 20], [29, 20], [31, 38], [19, 38]], { f: GILT, d: 0 });
  });
  if (!on('sailor')) {
    stand(p, 236, 272, 26);
    p.blob([[210, 238], [214, 218], [236, 211], [258, 218], [262, 238]], { f: '#fdf6e8' });
    p.blob([[206, 236], [236, 244], [266, 236], [264, 249], [236, 255], [208, 249]], { f: '#4f6fa8' });
    p.line([[258, 248], [268, 262], [264, 270]], { curve: true, w: 3.6, s: '#3b4f7a' });
  }
  // the admiral's hat has a shelf to itself
  stand(p, 377, 172, 26);
  p.at(377, 146, { flip: on('admiral') }, () => {
    p.blob([[-42, 2], [-26, -20], [0, -38], [26, -20], [42, 2], [0, -6]], { f: '#33426a' });
    p.line([[-40, 0], [-24, -19], [0, -36], [24, -19], [40, 0]], { curve: true, w: 3, s: GILT });
    p.ell(14, -16, 8, 8, { f: '#c8483a' });
    p.ell(14, -16, 3.4, 3.4, { f: '#fdf4dc', d: 0, w: 1 });
    p.blob([[14, -24], [6, -44], [14, -56], [24, -44], [20, -24]], { f: '#fdf6e8' });
  });
}

function mirror(p, on) {
  p.ell(510, 236, 68, 106, { f: GILT });
  for (let i = 0; i < 18; i++) p.ell(510 + Math.cos(i * 0.349) * 62, 236 + Math.sin(i * 0.349) * 99, 4.4, 4.4, { f: lighter(GILT, 0.5), d: 0, w: 1.1 });
  const glass = p.ellPath(510, 236, 54, 91);
  p.put(glass, { f: '#cfe6e8', d: 0 });
  p.clip(glass, () => {
    p.rect(440, 290, 140, 60, { f: '#a9c3cc', d: 0, s: false });
    folk(p, 510, 378, { sp: 'tabby', s: 1.32, coat: '#5f7fb5', scarf: '#fdf4dc' });
    p.ell(510, 258, 46, 10, { f: '#c8483a' });
    p.blob([[486, 256], [490, 236], [510, 229], [530, 236], [534, 256]], { f: '#c8483a' });
    p.line([[470, 170], [500, 150]], { w: 7, s: '#f5fbfa' });
    p.line([[474, 190], [520, 158]], { w: 4, s: '#f5fbfa' });
  });
  p.put(glass, { w: 2.4 });
  if (!on('tassel')) {
    for (const k of [-1, 1]) {
      p.blob([[510, 128], [510 + k * 26, 112], [510 + k * 32, 130], [510 + k * 24, 142]], { f: '#c8483a' });
      p.poly([[510 + k * 3, 130], [510 + k * 14, 158], [510 + k * 22, 152]], { f: '#c8483a', d: 1 });
    }
    p.ell(510, 129, 8, 8, { f: '#e5694f' });
  }
}

function customer(p, on) {
  // the velvet stool, and the cat whose reflection is so pleased
  const c = on('cushion') ? '#4f9a7a' : '#8a3f6a';
  for (const x of [488, 548]) p.line([[x, 520], [x + (x < 510 ? -6 : 6), 566]], { w: 7, s: '#6b402c' });
  p.blob([[466, 520], [470, 498], [518, 490], [566, 498], [570, 520], [518, 530]], { f: c });
  p.line([[470, 516], [518, 525], [566, 516]], { curve: true, w: 3, s: GILT });
  p.at(428, 558, { flip: on('customer') }, () => {
    folk(p, 0, 0, { sp: 'tabby', s: 1.3, coat: '#5f7fb5', skirt: true, scarf: '#fdf4dc', left: 'down', right: 'up' });
    p.ell(0, -120, 46, 10, { f: '#c8483a' });
    p.blob([[-24, -122], [-20, -142], [0, -149], [20, -142], [24, -122]], { f: '#c8483a' });
    p.line([[-24, -126], [0, -120], [24, -126]], { curve: true, w: 5, s: '#f2c14e' });
    p.blob([[18, -126], [30, -150], [46, -158], [42, -142], [28, -124]], { f: '#fdf6e8' });
  });
}

function table(p, on) {
  // madame, her table and the half-finished hat
  folk(p, 150, 520, { sp: 'rabbit', s: 1.5, coat: on('gown') ? '#4f8fa8' : '#c8506a', left: 'up', right: 'hold', buttons: GILT, specs: on('glasses') ? '#3b3350' : undefined });
  p.line([[92, 422], [80, 396]], { w: 2.4 });
  p.rect(20, 468, 312, 15, { f: '#c98f5a' });
  p.rect(30, 483, 292, 22, { f: '#b5764a' });
  for (const x of [38, 296]) p.rect(x, 500, 16, 92, { f: '#b5764a' });
  // hat block
  p.ell(236, 464, 26, 6, { f: WOOD });
  p.blob([[214, 462], [214, 436], [236, 422], [258, 436], [258, 462]], { f: '#d9a878' });
  p.ell(236, 440, 42, 9, { f: '#f2c14e' });
  p.blob([[213, 438], [217, 416], [236, 408], [255, 416], [259, 438]], { f: '#f2c14e' });
  flower(p, 252, 428, 12, '#e5573c');
  flower(p, 236, 434, 9, '#fdf4dc');
  if (!on('scissors')) p.at(184, 466, { r: -0.1 }, () => {
    for (const k of [-1, 1]) {
      p.line([[0, 0], [32, k * 7 - 6]], { w: 5.4 });
      p.line([[0, 0], [32, k * 7 - 6]], { w: 3, s: '#cfd8dc' });
      p.ell(-11, k * 7 - 2, 8, 6, { w: 5 });
      p.ell(-11, k * 7 - 2, 8, 6, { w: 2.6, s: '#e5573c' });
    }
  });
  for (const [x, c, id] of [[44, '#4f8fa8'], [66, '#e5694f', 'spool'], [300, '#7a9a52']]) {
    if (id && on(id)) continue;
    p.rect(x - 9, 446, 18, 22, { f: c, d: 2 });
    for (const y of [443, 464]) p.rect(x - 11, y, 22, 5, { f: '#e7c88a', d: 0, w: 1.3 });
  }
  // ribbon spilling over the edge
  const r = on('ribbon') ? '#e3a23c' : '#7a5aa8';
  p.ell(108, 474, 19, 18, { f: r });
  p.ell(108, 474, 7, 7, { f: '#fdf1dc', d: 0, w: 1.5 });
  p.tube([[122, 486], [130, 510], [116, 530], [130, 552]], 9, r);
}

function front(p, on) {
  // hatboxes
  const box = (x, y, w, h, c, b) => {
    p.rect(x, y, w, h, { f: c });
    for (let i = 1; i < 5; i++) p.line([[x + (i * w) / 5, y + 14], [x + (i * w) / 5, y + h]], { w: 3, s: b });
    p.rect(x - 5, y, w + 10, 14, { f: b });
  };
  box(176, 578, 96, 50, '#f2d2a0', '#c8483a');
  box(186, 536, 76, 42, '#bfd8d4', '#4f7f9a');
  if (!on('hatbox')) {
    box(196, 504, 56, 33, '#f5c6c0', '#8a3f6a');
    p.line([[210, 502], [224, 490], [238, 502]], { curve: true, w: 3, s: '#8a3f6a' });
  }
  if (on('mouse')) p.at(338, 628, { s: 1 }, () => {
    for (const k of [-1, 1]) p.ell(k * 15, -28, 11, 11, { f: '#b9aaa6' });
    p.ell(0, -14, 18, 16, { f: '#b9aaa6' });
    for (const k of [-1, 1]) p.dot(k * 7, -16, 2.8);
    p.dot(0, -8, 2.8, '#e0707a');
    p.poly([[-13, -26], [-10, -50], [10, -50], [13, -26]], { f: '#3f6f5a' });
    p.ell(0, -27, 21, 5, { f: '#3f6f5a' });
  });
  // umbrella stand
  p.at(60, 570, { flip: on('cane') }, () => {
    p.line([[-6, 0], [-14, -56], [-18, -78], [-4, -84], [2, -74]], { curve: true, w: 8 });
    p.line([[-6, 0], [-14, -56], [-18, -78], [-4, -84], [2, -74]], { curve: true, w: 5, s: '#c98f5a' });
    p.poly([[-2, 0], [-20, -44], [-12, -50], [10, 0]], { f: '#4f7f9a' });
  });
  p.poly([[34, 556], [88, 556], [82, 630], [40, 630]], { f: '#d99a4a' });
  p.line([[37, 574], [85, 574]], { w: 4, s: '#8a3f4a' });
  p.line([[40, 614], [82, 614]], { w: 4, s: '#8a3f4a' });
  // an iron cooling on the floor tiles, and a plant
  p.at(424, 620, { flip: on('iron') }, () => {
    p.blob([[-34, 0], [-34, -16], [-12, -26], [16, -26], [26, 0]], { f: '#6a7484' });
    p.line([[-16, -26], [-20, -42], [12, -42], [10, -26]], { w: 8 });
    p.line([[-16, -26], [-20, -42], [12, -42], [10, -26]], { w: 5, s: '#8a5336' });
    p.line([[-34, -4], [26, -4]], { w: 3, s: '#cfd8dc' });
  });
  for (const [r, l] of [[-2.5, 56], [-2, 70], [-1.55, 78], [-1.1, 70], [-0.6, 56]]) leaf(p, 560, 592, l, 18, r, '#5f9a5a');
  pot(p, 560, 632, 48, 42, '#4f8fa8');
}
