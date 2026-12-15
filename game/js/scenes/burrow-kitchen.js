// Lot: "Sunday in the Burrow". A bear cooks, a badger reads, and the shelves are full.
import { lighter, darker, hash } from '../pen.js';
import { folk } from '../folk.js';
import { jar, pot, leaf, flower, clockFace, teapot, lantern, mushroom } from '../props.js';

export default {
  id: 'burrow-kitchen',
  title: 'Sunday in the Burrow',
  by: 'Hester Quillfeather',
  slips: [
    { id: 'garlic', kind: 'taken', tier: 2, name: 'the string of garlic' },
    { id: 'cherry', kind: 'taken', tier: 1, name: 'the cherry on the cake' },
    { id: 'ladle', kind: 'taken', tier: 2, name: 'the ladle on the rail' },
    { id: 'teacup', kind: 'taken', tier: 3, name: 'a cup on the dresser' },
    { id: 'cheese', kind: 'taken', tier: 1, name: "the mouse's cheese" },
    { id: 'cloud', kind: 'added', tier: 3, name: 'a cloud in the window' },
    { id: 'mushroom', kind: 'added', tier: 2, name: 'a mushroom in the roots' },
    { id: 'moustache', kind: 'added', tier: 1, name: 'a moustache for the portrait' },
    { id: 'pan', kind: 'added', tier: 2, name: 'a third pan on the rail' },
    { id: 'yarn', kind: 'added', tier: 1, name: 'a ball of wool by the cat' },
    { id: 'teapot', kind: 'dyed', tier: 1, name: 'the teapot' },
    { id: 'plate', kind: 'dyed', tier: 2, name: 'one plate on the dresser' },
    { id: 'kettle', kind: 'dyed', tier: 2, name: 'the kettle' },
    { id: 'slipper', kind: 'dyed', tier: 3, name: "the badger's slippers" },
    { id: 'jam', kind: 'dyed', tier: 3, name: 'a pot of jam' },
    { id: 'cuckoo', kind: 'turned', tier: 2, name: 'the hands of the cuckoo clock' },
    { id: 'cat', kind: 'turned', tier: 1, name: 'the sleeping cat' },
    { id: 'sardine', kind: 'turned', tier: 2, name: 'the fish in the tin' },
    { id: 'heart', kind: 'turned', tier: 3, name: 'the heart on the oven door' },
    { id: 'jug', kind: 'turned', tier: 2, name: 'the jug on the sill' },
  ],
  draw(p, on) {
    walls(p, on);
    roundWindow(p, on);
    dresser(p, on);
    portrait(p, on);
    stove(p, on);
    rail(p, on);
    cooks(p, on);
    table(p, on);
    hearthrug(p, on);
  },
};

function walls(p, on) {
  p.wash(0, 0, 600, 640, [[0, '#d99a52'], [0.6, '#e8b565'], [1, '#c98445']]);
  for (let y = 60; y < 480; y += 38) {
    for (let x = (y / 38) % 2 ? 12 : 34; x < 600; x += 44) {
      leaf(p, x, y, 11, 6, -0.9, '#d18f48', { s: '#b87738', w: 0.9, d: 0 });
      leaf(p, x, y, 11, 6, -2.2, '#d18f48', { s: '#b87738', w: 0.9, d: 0 });
    }
  }
  // the earth above, with roots
  p.blob([[-30, -20], [630, -20], [630, 60], [560, 34], [470, 48], [380, 26], [300, 40], [214, 24], [120, 48], [40, 34], [-30, 64]], { f: '#6b4038' });
  for (const [x, l, k] of [[54, 60, 1], [130, 40, -1], [226, 34, 1], [372, 34, -1], [452, 52, 1], [556, 48, -1]]) {
    p.tube([[x, 12], [x + k * 8, 12 + l * 0.6], [x + k * 2, 14 + l]], 5, '#9a6a4c', { ow: 2.6 });
    p.tube([[x + k * 5, 10 + l * 0.4], [x - k * 10, 14 + l * 0.8]], 3, '#9a6a4c', { ow: 2.2 });
  }
  for (const [x, y, r] of [[92, 14, 8], [180, 12, 6], [300, 14, 9], [420, 12, 7], [510, 16, 8]]) p.ell(x, y, r, r * 0.7, { f: '#a08a80', d: 2 });
  if (on('mushroom')) p.at(336, 34, { r: Math.PI }, () => mushroom(p, 0, 0, 0.7, '#d4513a'));
  // floor
  p.poly([[-10, 474], [610, 474], [610, 650], [-10, 650]], { f: '#a5633f', d: 0 });
  for (let i = 0; i < 6; i++) p.line([[-10, 490 + i * i * 5 + i * 8], [610, 490 + i * i * 5 + i * 8]], { w: 1.4, s: '#7a4632' });
  for (let i = 0; i < 16; i++) {
    const r = i % 5;
    const y = 490 + r * r * 5 + r * 8;
    p.line([[hash(i, 2) * 600, y], [hash(i, 2) * 600 - 3, y + 13 + r * 10]], { w: 1.3, s: '#7a4632' });
  }
  p.rect(-10, 464, 620, 13, { f: '#8a4f35' });
}

function roundWindow(p, on) {
  p.ell(300, 150, 76, 74, { f: '#8a5638' });
  const glass = p.ellPath(300, 150, 62, 60);
  p.clip(glass, () => {
    p.wash(230, 84, 140, 130, [[0, '#8fcbe0'], [0.7, '#e6f1cf']]);
    p.ell(336, 116, 13, 13, { f: '#fbe08a', w: 1.3 });
    if (on('cloud')) p.blob([[256, 122], [264, 112], [276, 114], [286, 108], [298, 120], [284, 126], [266, 127]], { f: '#ffffff', w: 1.2, d: 2 });
    p.blob([[220, 200], [250, 160], [300, 172], [330, 190], [330, 230], [220, 230]], { f: '#8fbf63' });
    p.blob([[290, 200], [330, 168], [380, 176], [390, 230], [280, 230]], { f: '#6fa858' });
    p.rect(266, 148, 20, 18, { f: '#fdf0d0', w: 1.3 });
    p.poly([[262, 149], [276, 136], [290, 149]], { f: '#c8443c', w: 1.3 });
    p.rect(273, 156, 6, 10, { f: '#7a4632', w: 1, d: 0 });
    for (const [x, y] of [[326, 182], [342, 190], [318, 196]]) p.ell(x, y, 5, 4, { f: '#fdf6ea', w: 1.1, d: 1 });
  });
  p.put(glass, { w: 2.2 });
  p.tube([[300, 90], [300, 210]], 5, '#a86d45', { straight: true });
  p.tube([[238, 150], [362, 150]], 5, '#a86d45', { straight: true });
  for (const k of [-1, 1]) {
    p.blob([[300 + k * 4, 74], [300 + k * 84, 72], [300 + k * 92, 130], [300 + k * 84, 182], [300 + k * 70, 168], [300 + k * 66, 112]], { f: '#c8443c' });
    for (const [a, b] of [[40, 86], [66, 94], [80, 116], [80, 144], [78, 168]]) p.dot(300 + k * a, b, 2.6, '#fdf0d0');
  }
  p.tube([[196, 72], [404, 72]], 6, '#8a5638', { straight: true });
  p.rect(224, 222, 152, 11, { f: '#b9744a' });
  // jug and herbs on the sill
  p.at(262, 222, { flip: on('jug') }, () => {
    p.line([[11, -26], [23, -24], [20, -8], [10, -6]], { curve: true, w: 6 });
    p.line([[11, -26], [23, -24], [20, -8], [10, -6]], { curve: true, w: 3, s: '#7fa8c8' });
    p.blob([[-9, -32], [-16, -35], [-8, -24], [-14, -8], [-8, 0], [10, 0], [14, -10], [8, -24], [10, -33]], { f: '#7fa8c8' });
    p.line([[-13, -12], [0, -9], [13, -12]], { s: '#fdf6ea', w: 3, curve: true });
  });
  pot(p, 336, 222, 30, 20, '#c9744a');
  for (let i = -3; i <= 3; i++) leaf(p, 336, 202, 18, 8, -Math.PI / 2 + i * 0.42, i % 2 ? '#5d9a54' : '#83bd6c', { w: 1.1 });
}

function dresser(p, on) {
  p.rect(10, 100, 164, 372, { f: '#7a4632' });
  p.rect(20, 112, 144, 184, { f: '#5b332c', d: 0 });
  p.blob([[2, 102], [40, 84], [92, 78], [144, 84], [182, 102], [182, 110], [2, 110]], { f: '#a5633f' });
  for (const y of [166, 226, 290]) p.rect(16, y, 152, 8, { f: '#a5633f', d: 2 });
  const plates = ['#5b8fc0', '#e7c25a', '#5b8fc0', '#d4716a'];
  if (on('plate')) plates[2] = '#6fb08b';
  plates.forEach((c, i) => {
    p.ell(40 + i * 35, 146, 16, 19, { f: '#fdf6ea' });
    p.ell(40 + i * 35, 146, 11, 13.5, { s: c, w: 4 });
    p.dot(40 + i * 35, 146, 3, c);
  });
  for (let i = 0; i < 4; i++) {
    if (i === 1 && on('teacup')) continue;
    const x = 36 + i * 36;
    p.line([[x, 174], [x, 182]], { w: 1.6 });
    p.ell(x + 10, 192, 5, 5, { w: 2.4 });
    p.blob([[x - 10, 182], [x + 9, 182], [x + 7, 197], [x, 201], [x - 8, 197]], { f: ['#f2c14e', '#e98a7a', '#8fc0b0', '#f2c14e'][i] });
  }
  jar(p, 36, 226, 18, 20, '#e7d3a2', { lid: '#c8443c' });
  const jam = ['#b5305a', '#e8943a', '#7a3f8a', '#b5305a', '#e8c23a'];
  if (on('jam')) jam[3] = '#5d9a54';
  jam.forEach((c, i) => jar(p, 34 + i * 29, 290, 22, 34, c, { label: true, lid: ['#fdf0d0', '#c8443c'][i % 2] }));
  p.rect(14, 298, 156, 12, { f: '#b9744a' });
  for (const x of [22, 96]) {
    p.rect(x, 318, 66, 28, { f: '#95583a' });
    p.ell(x + 33, 332, 5, 5, { f: '#f2c14e', d: 0 });
    p.rect(x, 354, 66, 108, { f: '#95583a' });
    p.rect(x + 9, 364, 48, 88, { f: '#a86d45', d: 3 });
    p.ell(x + (x > 50 ? 8 : 58), 404, 4, 4, { f: '#f2c14e', d: 0 });
  }
  lantern(p, 196, 248, { s: 1, c: '#2f6f73' });
  p.line([[196, 236], [196, 222], [176, 222]], { w: 2.4 });
}

function portrait(p, on) {
  p.rect(402, 84, 74, 88, { f: '#d9a441' });
  p.rect(410, 92, 58, 72, { f: '#6f9a94', d: 3 });
  p.clip(p.roundPath(410, 92, 58, 72, 0), () => folk(p, 439, 197, { sp: 'badger', s: 0.84, coat: '#5b3a6a', scarf: '#fdf6ea', moustache: on('moustache') ? '#d9a441' : null }));
  p.put(p.roundPath(410, 92, 58, 72, 0), {});
  // cuckoo clock
  p.poly([[500, 108], [540, 68], [580, 108]], { f: '#7a4632' });
  p.rect(510, 104, 60, 60, { f: '#b9744a' });
  clockFace(p, 540, 138, 21, on('cuckoo') ? 11 : 8, on('cuckoo') ? 25 : 10, { rim: '#f2c14e' });
  p.rect(532, 90, 16, 16, { f: '#3b2430', d: 0 });
  p.ell(540, 99, 5.5, 5, { f: '#7fa8c8', d: 0, w: 1.2 });
  p.poly([[545, 98], [552, 100], [545, 102]], { f: '#e8a33a', d: 0, w: 1 });
  for (const [x, l] of [[524, 36], [556, 50]]) {
    p.line([[x, 164], [x, 164 + l]], { w: 1.4 });
    p.blob([[x - 5, 164 + l], [x + 5, 164 + l], [x + 4, 182 + l], [x, 186 + l], [x - 4, 182 + l]], { f: '#8a5638', d: 1 });
  }
}

function stove(p, on) {
  p.rect(546, 226, 30, 110, { f: '#4b4558' });
  p.rect(540, 222, 42, 12, { f: '#5f586e' });
  p.rect(426, 334, 172, 140, { f: '#4f7f88' });
  p.rect(418, 322, 186, 15, { f: '#3b5f6a' });
  p.rect(444, 360, 84, 78, { f: '#3b5f6a' });
  p.rect(456, 372, 60, 40, { f: '#f29a3c', d: 0 });
  for (const [x, h] of [[468, 24], [484, 32], [502, 26]]) p.blob([[x - 8, 411], [x - 5, 411 - h * 0.6], [x, 411 - h], [x + 6, 411 - h * 0.5], [x + 8, 411]], { f: '#ffd772', s: false, d: 0 });
  for (const x of [470, 486, 502]) p.line([[x, 372], [x, 412]], { w: 2.4 });
  p.at(486, 425, { r: on('heart') ? Math.PI : 0 }, () => p.blob([[0, 9], [-10, -2], [-6, -8], [0, -3], [6, -8], [10, -2]], { f: '#f2c14e', d: 0, w: 1.3 }));
  for (const y of [366, 392, 418]) {
    p.ell(562, y, 10, 10, { f: '#fdf0d0' });
    p.line([[562, y], [567, y - 5]], { w: 2 });
  }
  for (const x of [440, 576]) p.rect(x, 470, 14, 12, { f: '#3b5f6a' });
  // stew and kettle
  p.ctx.globalAlpha = 0.7;
  for (const x of [452, 470]) p.line([[x, 272], [x + 6, 260], [x - 2, 248], [x + 5, 236]], { curve: true, s: '#fff', w: 4 });
  p.ctx.globalAlpha = 1;
  p.rect(436, 284, 54, 38, { f: '#c8443c', r: 5 });
  p.ell(463, 284, 29, 6, { f: '#e9a56a' });
  for (const [x, c] of [[450, '#ee7d2e'], [464, '#6ea763'], [476, '#ee7d2e']]) p.ell(x, 283, 4, 2.6, { f: c, d: 0, w: 1 });
  for (const k of [-1, 1]) p.ell(463 + k * 30, 300, 5, 5, { w: 3 });
  const k = on('kettle') ? '#e7c25a' : '#8a6fc0';
  p.line([[510, 296], [518, 270], [536, 270], [544, 296]], { curve: true, w: 7 });
  p.line([[510, 296], [518, 270], [536, 270], [544, 296]], { curve: true, w: 3.4, s: '#5b332c' });
  p.poly([[508, 304], [494, 292], [498, 288], [512, 296]], { f: k });
  p.blob([[506, 321], [504, 304], [514, 291], [540, 291], [550, 304], [548, 321]], { f: k });
  p.ell(527, 290, 5, 4, { f: '#f2c14e', d: 0 });
}

function rail(p, on) {
  p.tube([[386, 196], [510, 196]], 5, '#d9a441', { straight: true });
  const pan = (x, r) => {
    p.line([[x, 198], [x, 214]], { w: 4 });
    p.ell(x, 214 + r, r, r, { f: '#5f586e' });
    p.ell(x, 214 + r, r * 0.7, r * 0.7, { f: '#8a8498', d: 2, w: 1.1 });
  };
  pan(402, 14);
  pan(436, 17);
  if (on('pan')) pan(498, 11);
  if (!on('ladle')) {
    p.tube([[469, 200], [469, 232]], 3.4, '#cfd8da', { straight: true });
    p.blob([[460, 232], [478, 232], [475, 242], [469, 245], [463, 242]], { f: '#cfd8da', d: 1 });
  }
  if (!on('garlic')) {
    p.line([[212, 94], [212, 150]], { w: 2, s: '#8a5638' });
    for (const [x, y] of [[206, 110], [218, 118], [206, 128], [218, 137], [211, 149]]) {
      p.blob([[x, y - 9], [x + 8, y + 1], [x + 4, y + 7], [x - 4, y + 7], [x - 8, y + 1]], { f: '#fbf0e2', d: 1.6, hatch: false });
      p.line([[x, y - 8], [x, y + 5]], { w: 0.9, s: '#b99ab0' });
    }
  }
}

function cooks(p, on) {
  folk(p, 372, 480, { sp: 'bear', s: 1.72, coat: '#5b8fc0', apron: '#fdf6ea', hat: 'cook', left: 'hip', right: 'out', look: 3 });
  // wooden spoon reaching for the stew
  p.tube([[442, 404], [456, 340], [462, 286]], 4.6, '#d9a863');
  // the badger in an armchair with the paper
  p.blob([[180, 492], [174, 410], [190, 364], [244, 350], [300, 364], [316, 410], [310, 492]], { f: '#7a9a52' });
  for (const [x, y] of [[206, 386], [244, 376], [282, 386]]) p.dot(x, y, 3, '#4c6a38');
  folk(p, 246, 500, { sp: 'badger', s: 1.2, coat: '#b5473c', specs: '#f2c14e', boots: on('slipper') ? '#5b8fc0' : '#e98aa8', left: 'hold', right: 'hold' });
  for (const k of [-1, 1]) p.blob([[246 + k * 44, 500], [246 + k * 44, 440], [246 + k * 56, 428], [246 + k * 74, 434], [246 + k * 76, 500]], { f: '#8fae5a' });
  p.poly([[198, 434], [246, 442], [294, 434], [292, 486], [246, 494], [200, 486]], { f: '#fdf6ea' });
  p.line([[246, 442], [246, 494]], { w: 1.6 });
  p.text('THE BURROW', 222, 446, 6.5, {});
  p.rect(206, 453, 34, 18, { f: '#b9c8cc', d: 0, w: 1 });
  for (const y of [476, 482]) p.line([[206, y], [240, y + 1]], { w: 1.1 });
  for (let i = 0; i < 5; i++) p.line([[253, 450 + i * 7], [286, 447 + i * 7]], { w: 1.1 });
}

function table(p, on) {
  for (const x of [318, 560]) p.rect(x, 556, 14, 86, { f: '#8a4f35' });
  p.poly([[288, 534], [596, 534], [612, 562], [274, 562]], { f: '#e0a868' });
  p.rect(274, 560, 338, 10, { f: '#b9744a' });
  // cloth
  p.poly([[392, 534], [490, 534], [500, 562], [386, 562]], { f: '#fdf6ea', d: 0 });
  p.poly([[386, 562], [500, 562], [500, 584], [480, 592], [462, 584], [443, 592], [424, 584], [405, 592], [386, 584]], { f: '#fdf6ea', d: 3 });
  for (const x of [400, 424, 448, 472, 490]) p.line([[x, 538], [x + (x - 443) * 0.06, 582]], { w: 2, s: '#e98a7a' });
  teapot(p, 332, 548, 1.02, on('teapot') ? '#e98a5a' : '#4f8f9a', { band: '#fdf0d0' });
  // cake on a stand
  p.rect(436, 536, 14, 14, { f: '#8fc0b0' });
  p.ell(443, 535, 44, 8, { f: '#8fc0b0' });
  p.rect(411, 500, 64, 33, { f: '#f0d09a', r: 4 });
  p.rect(411, 513, 64, 6, { f: '#d4516a', d: 0, w: 1 });
  p.blob([[408, 502], [412, 492], [443, 487], [474, 492], [478, 502], [470, 512], [462, 503], [452, 511], [442, 503], [430, 512], [420, 503]], { f: '#fdf0f2', d: 2 });
  if (!on('cherry')) {
    p.ell(443, 482, 7.5, 7, { f: '#d4233f', d: 2 });
    p.line([[443, 475], [450, 464]], { w: 1.8 });
  }
  // a tin of fish
  p.rect(508, 534, 50, 15, { f: '#cfd8da', r: 5 });
  p.ell(533, 534, 25, 7, { f: '#e9eef0', d: 0 });
  p.at(533, 533, { flip: on('sardine'), s: 0.95 }, () => {
    p.poly([[12, 0], [23, -6], [21, 0], [23, 5]], { f: '#5b8fc0', d: 0, w: 1.2 });
    p.blob([[-17, 0], [-6, -6], [8, -4], [14, 0], [8, 4], [-6, 5]], { f: '#7fb0d8', d: 0, w: 1.3 });
    p.dot(-11, -1, 1.5);
  });
  // mouse on a stool at the table's end, with cheese
  folk(p, 574, 552, { sp: 'mouse', s: 0.86, coat: '#e7c25a', scarf: '#c8443c', left: 'out', right: 'down' });
  if (!on('cheese')) {
    p.poly([[352, 556], [382, 556], [382, 541], [357, 546]], { f: '#f7cf52', d: 1 });
    for (const [x, y] of [[364, 551], [374, 548]]) p.ell(x, y, 2.4, 2, { f: '#d9a02c', d: 0, w: 0.8 });
  }
}

function hearthrug(p, on) {
  p.ell(146, 580, 146, 46, { f: '#8b3f57' });
  p.ell(146, 580, 122, 36, { f: '#e7c25a', d: 0 });
  p.ell(146, 580, 98, 27, { f: '#4f7f88', d: 0 });
  p.at(146, 580, { flip: on('cat'), s: 1.2 }, () => {
    const fur = '#e8954a';
    p.blob([[-48, 4], [-42, -20], [-10, -34], [26, -28], [46, -6], [38, 12], [-10, 16], [-40, 14]], { f: fur });
    for (const [a, b] of [[0, -32], [12, -31], [24, -27]]) p.line([[a, b], [a + 3, b + 14]], { w: 3, s: darker(fur, 0.3), curve: true });
    p.tube([[42, 2], [34, 14], [6, 16], [-12, 12]], 9, fur);
    p.poly([[-50, -18], [-54, -36], [-38, -26]], { f: fur });
    p.poly([[-22, -22], [-16, -38], [-32, -28]], { f: fur });
    p.ell(-36, -10, 21, 17, { f: fur });
    p.ell(-38, -4, 9, 6, { f: '#fdf0d0', s: false, d: 0 });
    for (const x of [-44, -28]) p.line([[x - 4, -12], [x, -9], [x + 4, -12]], { curve: true, w: 1.8 });
    p.ell(-37, -6, 2.6, 2, { f: '#d4716a', d: 0, w: 1 });
    for (const y of [-6, -2]) p.line([[-54, y], [-66, y - 2 + (y + 6) * 0.8]], { w: 1 });
    p.text('z', -60, -44, 15, { f: lighter('#7a4632', 0.1) });
    p.text('z', -70, -58, 11, { f: lighter('#7a4632', 0.1) });
  });
  // toy blocks and a ball of wool
  for (const [x, y, c, t] of [[26, 616, '#5b8fc0', 'A'], [52, 618, '#c8443c', 'B']]) {
    p.rect(x - 12, y - 12, 24, 24, { f: c });
    p.text(t, x, y + 1, 15, { f: '#fdf6ea' });
  }
  if (on('yarn')) {
    p.line([[236, 622], [262, 632], [280, 618], [292, 630]], { curve: true, w: 2.2, s: '#8a6fc0' });
    p.ell(222, 614, 16, 15, { f: '#a98ad8' });
    for (const a of [-0.5, 0.2, 0.9]) p.ell(222, 614, 14, 6, { rot: a, w: 1.1, s: '#6a4f9a' });
  }
}
