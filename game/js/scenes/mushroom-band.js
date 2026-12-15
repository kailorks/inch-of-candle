// Lot: "The Toadstool Band". They know four tunes, and one of them is the other three played backwards.
import { lighter, darker, hash } from '../pen.js';
import { folk } from '../folk.js';
import { butterfly, flower, mushroom } from '../props.js';

const BRASS = '#eebc52';

export default {
  id: 'mushroom-band',
  title: 'The Toadstool Band',
  by: 'Linnet Sporely',
  slips: [
    { id: 'firefly', kind: 'taken', tier: 3, name: 'a firefly jar on the branch' },
    { id: 'baton', kind: 'taken', tier: 2, name: "the conductor's baton" },
    { id: 'cymbal', kind: 'taken', tier: 1, name: 'the cymbal on its stand' },
    { id: 'acorn', kind: 'taken', tier: 2, name: 'the acorn on the stump' },
    { id: 'spot', kind: 'taken', tier: 2, name: 'a spot on the great toadstool' },
    { id: 'owl', kind: 'added', tier: 1, name: 'an owl in the hollow' },
    { id: 'notes', kind: 'added', tier: 2, name: 'a note from the tuba' },
    { id: 'snail', kind: 'added', tier: 2, name: 'a snail up the stalk' },
    { id: 'butterfly', kind: 'added', tier: 2, name: 'a moth by the blue toadstool' },
    { id: 'ladybird', kind: 'added', tier: 3, name: 'a ladybird above the leaves' },
    { id: 'bigcap', kind: 'dyed', tier: 1, name: 'the little red toadstool' },
    { id: 'cello', kind: 'dyed', tier: 1, name: 'the cello' },
    { id: 'waistcoat', kind: 'dyed', tier: 2, name: "the conductor's coat" },
    { id: 'drumrim', kind: 'dyed', tier: 2, name: 'the big drum' },
    { id: 'flower', kind: 'dyed', tier: 3, name: 'a flower by the path' },
    { id: 'tuba', kind: 'turned', tier: 1, name: 'the frog with the tuba' },
    { id: 'moon', kind: 'turned', tier: 2, name: 'the crescent moon' },
    { id: 'music', kind: 'turned', tier: 3, name: 'the sheet on the music stand' },
    { id: 'fiddle', kind: 'turned', tier: 2, name: 'the grasshopper' },
    { id: 'fern', kind: 'turned', tier: 2, name: 'the tall fern' },
  ],
  draw(p, on) {
    wood(p, on);
    greatToadstool(p, on);
    smallToadstools(p, on);
    bandBack(p, on);
    bandFront(p, on);
    audience(p, on);
  },
};

function wood(p, on) {
  p.wash(0, 0, 600, 640, [[0, '#16304a'], [0.4, '#1f5a62'], [0.7, '#2f7a66'], [1, '#2c5a44']]);
  p.glow(300, 300, 320, '#9fe0b0', 0.45);
  for (let i = 0; i < 26; i++) p.dot(hash(i, 2) * 600, hash(i, 9) * 190, 1 + hash(i, 4), '#e6f6d8');
  for (const [x, w, c] of [[150, 26, '#1d4650'], [230, 18, '#1b4a54'], [392, 22, '#1d4650'], [470, 28, '#1a424e']]) p.rect(x, -5, w, 420, { f: c, d: 3, w: 1.2, s: '#15363f' });
  // the crescent
  p.glow(330, 70, 100, '#fff0b0', 0.6);
  p.at(330, 70, { flip: on('moon') }, () => p.blob([[10, -32], [-16, -26], [-30, 0], [-16, 26], [10, 32], [-6, 18], [-12, 0], [-6, -18]], { f: '#ffedb5', hatch: false }));
  // an old trunk on the left with a hollow
  p.blob([[-20, 660], [-20, -20], [84, -20], [78, 120], [92, 300], [86, 440], [120, 560], [60, 600]], { f: '#6b4a42' });
  for (const pts of [[[20, 20], [28, 160], [16, 300]], [[58, 280], [62, 400], [80, 520]], [[16, 360], [26, 460], [18, 560]]]) p.line(pts, { curve: true, w: 2, s: '#4a302e' });
  p.ell(48, 210, 28, 36, { f: '#2c1c26', d: 0 });
  if (on('owl')) p.clip(p.ellPath(48, 210, 27, 35), () => folk(p, 48, 286, { sp: 'owl', s: 0.82, coat: '#8a6a4a' }));
  // a bough over the band, hung with firefly jars
  p.taper([[60, 104], [150, 112], [260, 148], [340, 138]], 30, 8, { f: '#6b4a42' });
  for (const [x, y, id] of [[146, 130], [206, 148], [268, 158, 'firefly']]) {
    if (id && on(id)) continue;
    p.line([[x, y - 6], [x, y + 16]], { w: 1.6 });
    p.glow(x, y + 32, 40, '#f6f08a', 0.8);
    p.rect(x - 11, y + 18, 22, 29, { f: '#eaf6c8', r: 6 });
    p.rect(x - 9, y + 13, 18, 7, { f: '#b98646', r: 2 });
    for (const [a, b] of [[-4, 28], [4, 36], [-2, 40]]) p.dot(x + a, y + b, 2.4, '#e8c030');
  }
  for (const [x, y, r, k] of [[110, 100, 0.5, 0], [176, 112, 2.4, 1], [300, 140, 0.8, 2], [246, 140, -2, 3]]) p.at(x, y, { r }, () => p.blob([[0, 0], [12, -9], [28, 0], [12, 9]], { f: k % 2 ? '#6a9a54' : '#7fae5a' }));
  p.blob([[-30, 470], [90, 436], [240, 420], [400, 422], [520, 440], [640, 430], [640, 660], [-30, 660]], { f: '#4f8a58' });
  p.ell(300, 520, 236, 74, { f: '#78ad66', hatch: false });
}

/** One big cap that shelters the whole band. */
function greatToadstool(p, on) {
  p.blob([[452, 480], [466, 380], [462, 270], [520, 270], [520, 380], [540, 480], [496, 490]], { f: '#f3e6cc' });
  p.blob([[448, 306], [490, 296], [534, 306], [528, 322], [490, 314], [454, 322]], { f: '#fdf6e4' });
  const cap = [[340, 262], [356, 190], [410, 128], [490, 106], [568, 124], [624, 184], [640, 258], [560, 280], [490, 286], [410, 280]];
  p.blob(cap, { f: '#d4493c' });
  p.clip(p.curvePath(cap), () => {
    for (const [x, y, r, id] of [[412, 176, 19], [478, 146, 15], [540, 190, 24, 'spot'], [466, 222, 22], [378, 238, 13], [582, 244, 16], [584, 146, 12]]) {
      if (id && on(id)) continue;
      p.ell(x, y, r, r * 0.84, { f: '#fdf1d6', w: 1.6 });
    }
  });
  // a window and a little door in the stalk
  p.ell(492, 352, 12, 14, { f: '#ffe08a', d: 0, w: 2 });
  p.line([[492, 338], [492, 366]], { w: 1.5 });
  p.line([[480, 352], [504, 352]], { w: 1.5 });
  if (on('snail')) p.at(528, 404, { r: -1.35, s: 0.95 }, () => {
    p.blob([[-20, 4], [-8, -2], [16, 2], [24, -10], [30, -6], [26, 8], [-18, 8]], { f: '#e8c48a' });
    p.ell(0, -8, 14, 13, { f: '#8a6fc0' });
    p.line([[0, -8], [6, -11], [2, -16], [-7, -12], [-4, -2]], { curve: true, w: 1.5 });
    p.line([[25, -8], [26, -18]], { w: 1.5 });
  });
}

function smallToadstools(p, on) {
  mushroom(p, 144, 452, 3, '#4f9ac0');
  mushroom(p, 208, 432, 1.9, '#e3a23c');
  if (on('butterfly')) butterfly(p, 214, 344, 1.1, '#f2d27a', { r: 0.2 });
  mushroom(p, 566, 590, 1.9, on('bigcap') ? '#8a5ab0' : '#d4493c');
  mushroom(p, 30, 604, 1.6, '#e98aa0');
}

function bandBack(p, on) {
  // drummer mole behind a big drum
  folk(p, 388, 470, { sp: 'mole', s: 1, coat: '#5f7fb5', left: 'up', right: 'up', hat: 'beret', hatC: '#c8483a' });
  for (const k of [-1, 1]) {
    p.line([[388 + k * 38, 402], [388 + k * 20, 424]], { w: 4.4 });
    p.ell(388 + k * 19, 426, 6, 6, { f: '#fdf4dc', d: 1 });
  }
  p.ell(388, 468, 40, 38, { f: on('drumrim') ? '#5fa86a' : '#e3873c' });
  p.ell(388, 468, 31, 29, { f: '#fdf1d6' });
  p.star(388, 468, 14, { f: '#c8483a', w: 1.4 }, 6, 0.5);
  if (!on('cymbal')) {
    p.line([[448, 506], [448, 420]], { w: 4 });
    for (const k of [-1, 1]) p.line([[448, 490], [448 + k * 13, 510]], { w: 3 });
    p.ell(448, 416, 28, 7, { f: BRASS, rot: -0.14 });
    p.ell(448, 412, 7, 4, { f: lighter(BRASS, 0.3), d: 0 });
  }
  // a cello taller than its player
  folk(p, 262, 486, { sp: 'badger', s: 1, coat: '#8b3f57', left: 'down', right: 'out', scarf: '#f2c14e' });
  const wood2 = on('cello') ? '#4f8fa8' : '#b5622e';
  p.at(258, 462, { r: 0.12 }, () => {
    p.rect(-4, -96, 8, 66, { f: '#5b3226' });
    p.ell(0, -99, 7, 8, { f: '#5b3226' });
    for (const k of [-1, 1]) p.line([[k * 4, -92], [k * 12, -94]], { w: 3 });
    p.blob([[-18, -34], [0, -38], [18, -34], [20, -18], [12, -8], [26, 10], [22, 34], [0, 40], [-22, 34], [-26, 10], [-12, -8], [-20, -18]], { f: wood2 });
    for (const k of [-1, 1]) {
      p.line([[k * 13, -2], [k * 9, 4], [k * 13, 12]], { curve: true, w: 2 });
      p.line([[k * 2, -88], [k * 2, 22]], { w: 1, s: '#fdf4dc' });
    }
    p.rect(-8, 20, 16, 6, { f: '#5b3226', d: 0 });
  });
  p.line([[222, 446], [304, 430]], { w: 5 });
  p.line([[222, 446], [304, 430]], { w: 2.4, s: '#fdf4dc' });
}

function bandFront(p, on) {
  // the tuba, which is most of the frog
  p.at(144, 540, { flip: on('tuba') }, () => {
    folk(p, 0, 0, { sp: 'frog', s: 1.08, coat: '#c8483a', left: 'hold', right: 'down', buttons: BRASS });
    p.tube([[-10, -64], [-30, -56], [-34, -26], [-8, -16], [16, -26], [20, -50], [30, -84]], 11, BRASS);
    p.poly([[18, -84], [42, -80], [66, -122], [8, -132]], { f: BRASS });
    p.ell(37, -127, 30, 9, { f: darker(BRASS, 0.35), rot: 0.17 });
    for (const x of [-14, -4, 6]) p.rect(x, -36, 7, 13, { f: lighter(BRASS, 0.4), d: 0, w: 1.2 });
  });
  if (on('notes')) {
    p.ell(92, 392, 8, 6.5, { f: '#fdf4dc', d: 0, rot: -0.3, w: 1.8 });
    p.line([[99, 390], [99, 362], [114, 370]], { w: 5 });
    p.line([[99, 390], [99, 362], [114, 370]], { w: 2.4, s: '#fdf4dc' });
  }
  // grasshopper with a fiddle
  p.at(500, 546, { flip: on('fiddle') }, () => {
    p.line([[22, -18], [44, -54], [56, -2]], { w: 7.4 });
    p.line([[22, -18], [44, -54], [56, -2]], { w: 4.2, s: '#8fbf4e' });
    p.line([[-8, -8], [-14, 4]], { w: 5 });
    p.line([[8, -8], [10, 4]], { w: 5 });
    p.blob([[-22, -66], [-4, -62], [24, -30], [44, -12], [20, -8], [-12, -14]], { f: '#a5cf5e' });
    p.blob([[-26, -78], [-12, -92], [8, -84], [8, -66], [-10, -58], [-24, -64]], { f: '#a5cf5e' });
    p.line([[-8, -90], [2, -118], [18, -122]], { curve: true, w: 2 });
    p.line([[-16, -90], [-16, -116], [-4, -128]], { curve: true, w: 2 });
    p.ell(-12, -78, 5, 6, { f: '#fff8dc', d: 0 });
    p.dot(-13, -77, 2.6);
    p.line([[-24, -68], [-16, -64]], { w: 1.6 });
    p.blob([[-52, -52], [-38, -60], [-26, -50], [-16, -54], [-12, -42], [-26, -36], [-44, -38]], { f: '#c9622e' });
    p.line([[-50, -48], [-70, -44]], { w: 5 });
    p.line([[-6, -44], [-34, -44], [-58, -66]], { w: 3 });
  });
  // the conductor on a stump
  p.poly([[268, 596], [276, 560], [340, 560], [350, 596]], { f: '#8a5a40' });
  p.ell(308, 560, 33, 9, { f: '#d9b07a' });
  p.ell(308, 560, 18, 5, { w: 1.2, s: '#8a5a40' });
  folk(p, 308, 560, { sp: 'hedgehog', s: 1.04, coat: on('waistcoat') ? '#7fa84a' : '#3f4f8a', buttons: BRASS, left: 'up', right: 'out' });
  if (!on('baton')) {
    p.line([[266, 492], [244, 462]], { w: 5 });
    p.line([[266, 492], [244, 462]], { w: 2.6, s: '#fdf4dc' });
    p.ell(267, 491, 5.4, 5.2, { f: '#6e5140', d: 1 });
  }
  // music stand
  p.line([[390, 596], [390, 552]], { w: 4 });
  for (const k of [-1, 1]) p.line([[390, 584], [390 + k * 14, 602]], { w: 3 });
  p.at(390, 538, { flip: on('music') }, () => {
    p.poly([[-28, -20], [28, -20], [24, 14], [-24, 14]], { f: '#5b3a52' });
    p.poly([[-23, -18], [-1, -15], [-1, 10], [-21, 9]], { f: '#fdf6e4', d: 0 });
    p.poly([[23, -18], [1, -15], [1, 10], [21, 9]], { f: '#fdf6e4', d: 0 });
    for (const y of [-9, -3, 3]) p.line([[-19, y], [-5, y + 1]], { w: 1.2 });
    p.dot(9, -4, 3.4);
    p.line([[12, -4], [12, -13]], { w: 1.6 });
  });
}

function audience(p, on) {
  const acorn = (x, y, s) => p.at(x, y, { s }, () => {
    p.blob([[-11, -14], [11, -14], [9, 0], [0, 10], [-9, 0]], { f: '#c98f4a' });
    p.blob([[-14, -13], [-8, -24], [8, -24], [14, -13], [0, -9]], { f: '#7a4f34' });
    p.line([[0, -24], [2, -31]], { w: 3 });
  });
  p.rect(196, 594, 46, 32, { f: '#8a5a40' });
  p.ell(219, 594, 24, 7, { f: '#d9b07a' });
  if (!on('acorn')) acorn(219, 584, 1.15);
  folk(p, 92, 640, { sp: 'mouse', s: 0.8, coat: '#f2c14e', left: 'up', right: 'up' });
  folk(p, 160, 652, { sp: 'squirrel', s: 0.74, coat: '#5f9a8a' });
  folk(p, 486, 654, { sp: 'snowhare', s: 0.72, coat: '#8a6fc0' });
  // ferns and flowers at the edge of the clearing
  p.at(544, 518, { flip: on('fern') }, () => {
    const spine = [[4, 0], [8, -34], [0, -66], [-22, -86]];
    p.line(spine, { curve: true, w: 4, s: '#1f4a34' });
    for (const [x, y, l] of [[6, -18, 26], [7, -34, 24], [4, -50, 21], [-3, -64, 17], [-12, -76, 12]]) for (const k of [-1, 1]) p.at(x, y, { r: k > 0 ? -0.5 : -2.5 }, () => p.blob([[0, 0], [l * 0.5, -5], [l, 0], [l * 0.5, 5]], { f: '#8fcf6a', d: 1, w: 1.3 }));
  });
  if (on('ladybird')) p.at(52, 492, { r: -0.6, s: 1.1 }, () => {
    p.ell(0, 0, 12, 10, { f: '#d4342c', d: 1 });
    p.ell(11, 0, 5, 6, { f: '#2a1a22', d: 0 });
    p.line([[-11, 0], [9, 0]], { w: 1.6 });
    for (const [a, b] of [[-5, -5], [3, -5], [-5, 5], [3, 5]]) p.dot(a, b, 2);
  });
  for (const [x, y, r] of [[18, 530, -0.9], [26, 528, -0.3], [34, 532, 0.3]]) p.at(x, y, { r }, () => p.blob([[-6, 0], [-8, -26], [0, -46], [8, -26], [6, 0]], { f: '#5f9a5a' }));
  [[420, 618, '#f7b0c4'], [446, 634, '#fdf4dc'], [256, 636, '#f2c14e'], [384, 632, '#fdf4dc'], [350, 622, '#a5c8f0']].forEach(([x, y, c], i) => {
    p.line([[x, y + 4], [x, y + 18]], { w: 2.6, s: '#1f4a34' });
    flower(p, x, y, 12, i === 0 && on('flower') ? '#6f8fe0' : c);
  });
}
