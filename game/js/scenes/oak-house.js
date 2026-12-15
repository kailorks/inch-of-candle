// Lot: "The House in the Oak". Seven rooms cut open in one old tree: the hardest picture in the sale.
import { lighter, darker, hash } from '../pen.js';
import { folk } from '../folk.js';
import { jar, books, lantern, clockFace, bird, pot, flower, mushroom, teapot, leaf } from '../props.js';

const BARK = '#8a5a44';

export default {
  id: 'oak-house',
  title: 'The House in the Oak',
  by: 'Anselm Bracken',
  slips: [
    { id: 'duck', kind: 'taken', tier: 2, name: 'the duck in the bath' },
    { id: 'owlpost', kind: 'taken', tier: 1, name: 'the bird on the branch' },
    { id: 'note', kind: 'taken', tier: 3, name: 'a note from the cello' },
    { id: 'cog', kind: 'taken', tier: 2, name: 'the big cog on the wall' },
    { id: 'acorn', kind: 'taken', tier: 3, name: 'an acorn in the cellar heap' },
    { id: 'lamp', kind: 'added', tier: 1, name: 'a paper lamp in the leaves' },
    { id: 'picture', kind: 'added', tier: 2, name: 'a picture above the bed' },
    { id: 'wormhole', kind: 'added', tier: 2, name: 'a worm in the soil' },
    { id: 'cup', kind: 'added', tier: 3, name: 'a cup on the tea table' },
    { id: 'toadstool', kind: 'added', tier: 2, name: 'a toadstool by the root' },
    { id: 'quilt', kind: 'dyed', tier: 1, name: 'the quilt' },
    { id: 'curtain', kind: 'dyed', tier: 1, name: 'the bath curtain' },
    { id: 'jarred', kind: 'dyed', tier: 3, name: 'one jar in the cellar' },
    { id: 'door', kind: 'dyed', tier: 2, name: 'the front door' },
    { id: 'vest', kind: 'dyed', tier: 2, name: "the squirrel's jersey" },
    { id: 'cello', kind: 'turned', tier: 2, name: "the cellist's bow" },
    { id: 'fox', kind: 'turned', tier: 1, name: 'the fox at the tea table' },
    { id: 'clock', kind: 'turned', tier: 2, name: 'the study clock' },
    { id: 'hammer', kind: 'turned', tier: 3, name: 'the hammer on the bench' },
    { id: 'mole', kind: 'turned', tier: 1, name: 'the mole with the lantern' },
  ],
  draw(p, on) {
    dusk(p);
    trunk(p);
    musicRoom(p, on);
    bathroom(p, on);
    bedroom(p, on);
    study(p, on);
    workshop(p, on);
    tearoom(p, on);
    cellar(p, on);
    canopy(p, on);
    outdoors(p, on);
  },
};

function dusk(p) {
  p.wash(0, 0, 600, 560, [[0, '#4f6f9a'], [0.35, '#c98aa0'], [0.65, '#f5b277'], [1, '#fbd48c']]);
  p.glow(70, 330, 150, '#fff0b8', 0.8);
  p.ell(66, 336, 30, 30, { f: '#fff1bd', s: '#e89a6a', d: 0 });
  p.blob([[-30, 440], [60, 396], [150, 420], [460, 420], [550, 388], [640, 430], [640, 560], [-30, 560]], { f: '#a0768a', w: 1.3, d: 6 });
  p.blob([[-30, 486], [40, 464], [130, 480], [480, 478], [570, 456], [640, 480], [640, 580], [-30, 580]], { f: '#7f8a5a', w: 1.4, d: 6 });
  p.rect(-10, 536, 620, 120, { f: '#5d3b33', d: 0 });
  p.blob([[-20, 536], [80, 526], [180, 534], [420, 534], [520, 526], [620, 536], [620, 550], [-20, 550]], { f: '#8fa052', d: 3 });
  for (let i = 0; i < 26; i++) p.ell(hash(i, 2) * 600, 566 + hash(i, 4) * 70, 3 + hash(i, 6) * 5, 3 + hash(i, 6) * 3, { f: '#7d5548', w: 1, d: 1, hatch: false });
}

function trunk(p) {
  p.blob([[110, 70], [490, 70], [512, 200], [506, 380], [528, 500], [580, 560], [612, 600], [520, 590], [500, 650], [100, 650], [80, 590], [-12, 600], [20, 560], [72, 500], [94, 380], [88, 200]], { f: BARK, d: 12 });
  for (const [x, y, l] of [[98, 150, 70], [106, 260, 60], [100, 420, 50], [496, 150, 64], [500, 300, 70], [508, 430, 54], [64, 540, 30], [534, 544, 34]]) p.line([[x, y], [x + 3, y + l / 2], [x - 2, y + l]], { curve: true, w: 2, s: darker(BARK, 0.35) });
}

/** A room cut into the trunk: wallpaper, floorboards and a thick wooden rim. The furniture goes in `fill`. */
function room(p, x, y, w, h, wall, motif, fill) {
  const path = p.roundPath(x, y, w, h, [22, 22, 6, 6]);
  p.clip(path, () => {
    p.rect(x - 4, y - 4, w + 8, h + 8, { f: wall, s: false, d: 0 });
    for (let yy = y + 12; yy < y + h - 20; yy += 18) for (let xx = x + 8 + ((yy / 18) % 2 | 0) * 9; xx < x + w; xx += 18) motif(xx, yy);
    p.rect(x - 4, y + h - 14, w + 8, 20, { f: '#b9744a', d: 2 });
    p.ctx.fillStyle = 'rgba(40,16,40,.16)';
    p.ctx.fillRect(x, y, 9, h);
    p.ctx.fillRect(x, y, w, 8);
    fill();
  });
  p.put(path, { w: 5, s: '#4b2a28' });
  p.put(path, { w: 1.6, s: lighter(BARK, 0.35) });
}

const dots = (p, c) => (x, y) => p.dot(x, y, 1.7, c);
const bars = (p, c) => (x, y) => p.line([[x, y - 9], [x, y + 9]], { s: c, w: 2.2 });
const sprig = (p, c) => (x, y) => {
  p.line([[x - 3, y - 3], [x, y + 2], [x + 3, y - 3]], { s: c, w: 1.5 });
};

function musicRoom(p, on) {
  room(p, 104, 112, 186, 116, '#7a5a9a', dots(p, '#a98ac8'), () => {
    p.rect(122, 138, 30, 40, { f: '#d9a441' });
    p.rect(127, 143, 20, 30, { f: '#8fc0d8', d: 0, w: 1.2 });
    p.blob([[127, 170], [134, 160], [141, 166], [147, 158], [147, 173], [127, 173]], { f: '#6fa858', d: 0, w: 1 });
    // gramophone on its stand
    p.rect(118, 192, 36, 22, { f: '#8a4f35' });
    p.ell(136, 191, 15, 4, { f: '#2f2a3c', d: 0 });
    p.tube([[146, 188], [156, 176]], 3.4, '#d9a441');
    p.blob([[154, 178], [150, 152], [174, 148], [178, 166], [162, 178]], { f: '#e8b54f' });
    folk(p, 216, 218, { sp: 'cat', s: 0.82, coat: '#c8443c', left: 'out', right: 'up', scarf: '#f2c14e', look: -2 });
    // cello and bow
    p.at(243, 190, { r: 0.12 }, () => {
      p.tube([[0, -20], [0, -50]], 3.4, '#5b332c', { straight: true });
      p.blob([[-9, -20], [9, -20], [8, -8], [14, 8], [9, 24], [-9, 24], [-14, 8], [-8, -8]], { f: '#c9743a' });
      p.line([[0, -46], [0, 18]], { w: 1.2 });
      p.line([[0, 24], [0, 30]], { w: 2 });
    });
    const tilt = on('cello') ? 0.42 : -0.42;
    p.at(240, 184, { r: tilt }, () => p.tube([[-24, 0], [28, 0]], 2.4, '#fdf0d0', { straight: true }));
    const note = (x, y) => {
      p.ell(x, y, 4.4, 3.4, { f: '#f2c14e', d: 0, w: 1.2 });
      p.line([[x + 4, y], [x + 4, y - 14], [x + 10, y - 11]], { w: 2 });
    };
    note(188, 136);
    if (!on('note')) note(208, 128);
    note(264, 132);
  });
}

function bathroom(p, on) {
  room(p, 310, 112, 186, 116, '#8fc7c4', (x, y) => p.rect(x - 8, y - 8, 16, 16, { s: '#72aeb0', w: 1 }), () => {
    const c = on('curtain') ? '#f2c14e' : '#e98aa8';
    p.tube([[318, 130], [400, 130]], 3, '#d9a441', { straight: true });
    p.blob([[322, 130], [350, 130], [346, 160], [354, 200], [320, 202], [314, 160]], { f: c });
    for (const x of [328, 336, 344]) p.line([[x, 134], [x + 1, 198]], { w: 1.2, s: darker(c, 0.3) });
    // bath with an otter in it
    folk(p, 398, 234, { sp: 'otter', s: 0.82, coat: '#8b6248', left: 'up', right: 'down', hat: 'night', hatC: '#5b8fc0', band: '#fdf4dc' });
    for (const [x, y, r] of [[372, 186, 8], [384, 182, 10], [414, 182, 9], [428, 185, 8], [440, 188, 7], [400, 187, 8]]) p.ell(x, y, r, r * 0.8, { f: '#ffffff', w: 1.2, d: 1.4, hatch: false });
    p.blob([[358, 190], [452, 190], [446, 212], [430, 220], [380, 220], [364, 212]], { f: '#fdf6ea' });
    p.rect(354, 186, 102, 7, { f: '#fdf6ea', r: 4 });
    for (const x of [376, 434]) p.ell(x, 221, 5, 4, { f: '#d9a441', d: 0 });
    if (!on('duck')) {
      p.blob([[430, 183], [432, 174], [442, 176], [450, 172], [450, 183]], { f: '#f7cf52', d: 1.4 });
      p.ell(434, 168, 6, 6, { f: '#f7cf52', d: 1 });
      p.poly([[428, 167], [421, 169], [428, 171]], { f: '#ee7d2e', d: 0, w: 1 });
      p.dot(432, 167, 1.3);
    }
    // round mirror, towel and pipes
    p.ell(474, 148, 16, 18, { f: '#d9a441' });
    p.ell(474, 148, 11, 13, { f: '#d5eef0', d: 0, w: 1.2 });
    p.line([[468, 150], [476, 140]], { s: '#fff', w: 2.4 });
    p.rect(462, 178, 24, 28, { f: '#c8443c' });
    p.line([[462, 200], [486, 200]], { s: '#fdf6ea', w: 3 });
    p.tube([[452, 112], [452, 168], [446, 178]], 4, '#c98f5a');
  });
}

function bedroom(p, on) {
  room(p, 100, 246, 190, 122, '#4f6a9a', (x, y) => p.star(x, y, 3.4, { f: '#f2d27a', s: false }), () => {
    // round window with moon
    p.ell(130, 284, 19, 19, { f: '#c98f5a' });
    p.ell(130, 284, 14, 14, { f: '#24305f', d: 0, w: 1.2 });
    p.ell(133, 281, 5, 5, { f: '#ffedb5', d: 0, w: 0.9 });
    if (on('picture')) {
      p.rect(186, 262, 30, 24, { f: '#d9a441' });
      p.rect(190, 266, 22, 16, { f: '#e9eedc', d: 0, w: 1.1 });
      mushroom(p, 201, 281, 0.42, '#d4513a');
    }
    // bed
    p.rect(262, 290, 12, 68, { f: '#8a4f35' });
    p.rect(152, 318, 12, 40, { f: '#8a4f35' });
    p.ell(268, 288, 8, 7, { f: '#d9a441', d: 1 });
    p.ell(158, 316, 7, 6, { f: '#d9a441', d: 1 });
    p.rect(160, 338, 104, 14, { f: '#fdf6ea' });
    p.at(236, 322, { r: 0.12 }, () => p.blob([[-20, -10], [18, -12], [22, 8], [-18, 12]], { f: '#fdf6ea' }));
    p.at(240, 372, {}, () => folk(p, 0, 0, { sp: 'hedgehog', s: 0.78, asleep: true, hat: 'night', hatC: '#c8443c', band: '#fdf4dc' }));
    const q = on('quilt') ? ['#8a5fb0', '#f2d27a'] : ['#e98a5a', '#f5e3b8'];
    p.blob([[162, 336], [200, 322], [252, 326], [262, 340], [262, 356], [162, 356]], { f: q[0] });
    for (let i = 0; i < 6; i++) p.rect(168 + i * 15, 334 + (i % 2) * 9, 10, 9, { f: q[1], d: 0, w: 1.1 });
    for (const [x, y, s] of [[212, 300, 12], [202, 288, 9]]) p.text('z', x, y, s, { f: '#ffe9b8' });
    // bedside: candle and books
    p.rect(112, 332, 30, 26, { f: '#a5633f' });
    p.rect(114, 324, 24, 8, { f: '#6fb08b', w: 1.2, d: 1 });
    p.glow(126, 308, 22, '#ffd772', 0.7);
    p.rect(123, 312, 6, 12, { f: '#fdf4dc', w: 1.2, d: 0 });
    p.blob([[123, 311], [126, 301], [129, 311], [126, 313]], { f: '#ffcf5a', w: 1, d: 0 });
  });
}

function study(p, on) {
  room(p, 310, 246, 190, 122, '#8a4a4a', bars(p, '#a3605a'), () => {
    p.rect(322, 262, 74, 92, { f: '#6b3a2a' });
    for (const y of [288, 318, 348]) {
      books(p, 327, y, 64, 23, y, {});
      p.rect(322, y, 74, 4, { f: '#a5633f', d: 1, w: 1.2 });
    }
    clockFace(p, 418, 273, 18, on('clock') ? 1 : 9, on('clock') ? 35 : 5, { rim: '#f2c14e' });
    // hearth
    p.rect(444, 302, 48, 54, { f: '#a08a80' });
    p.rect(438, 296, 60, 9, { f: '#c9b2a0' });
    p.blob([[452, 355], [452, 326], [468, 314], [484, 326], [484, 355]], { f: '#3b2430', d: 0 });
    p.glow(468, 342, 26, '#ff9a3c', 0.8);
    p.blob([[458, 354], [460, 336], [468, 324], [476, 338], [479, 354]], { f: '#ff9a3c', d: 0, w: 1.2 });
    p.blob([[464, 354], [468, 338], [473, 354]], { f: '#ffe08a', d: 0, s: false });
    pot(p, 452, 296, 14, 11, '#5b8fc0');
    flower(p, 452, 278, 8, '#f2c14e', { eye: '#a8552a' });
    p.ell(480, 288, 8, 8, { f: '#5fa8b8', d: 1.4 });
    folk(p, 424, 358, { sp: 'owl', s: 0.76, coat: '#4f7a5a', specs: '#f2c14e', left: 'hold', right: 'hold', hold: (q) => {
      q.poly([[-20, -44], [0, -38], [20, -44], [20, -22], [0, -16], [-20, -22]], { f: '#5b4a9a' });
      q.line([[0, -38], [0, -16]], { w: 1.6 });
    } });
  });
}

function cogwheel(p, x, y, r, c) {
  p.star(x, y, r, { f: c, d: 2 }, 10, 0.78);
  p.ell(x, y, r * 0.42, r * 0.42, { f: '#5b332c', d: 0 });
}

function workshop(p, on) {
  room(p, 96, 386, 194, 122, '#c9a05a', sprig(p, '#a97f3f'), () => {
    if (!on('cog')) cogwheel(p, 128, 420, 19, '#8a8498');
    cogwheel(p, 156, 434, 13, '#d9a441');
    // tools on the wall
    p.line([[196, 404], [196, 428]], { w: 4, s: '#a5703f' });
    p.poly([[190, 428], [202, 428], [199, 446], [193, 446]], { f: '#cfd8da', d: 0 });
    p.poly([[214, 404], [244, 408], [244, 418], [214, 426]], { f: '#cfd8da', d: 1 });
    p.rect(240, 404, 12, 16, { f: '#a5703f', d: 1 });
    folk(p, 222, 506, { sp: 'bear', s: 0.86, coat: '#5b8fc0', apron: '#d9a863', left: 'out', right: 'down', specs: '#d9a441', look: -2 });
    // bench with a toy boat, hammer and paint
    p.rect(104, 462, 92, 9, { f: '#a5633f' });
    for (const x of [112, 180]) p.rect(x, 470, 8, 30, { f: '#8a4f35' });
    p.blob([[112, 450], [156, 450], [148, 462], [120, 462]], { f: '#c8443c', d: 1.6 });
    p.line([[134, 450], [134, 424]], { w: 2.2 });
    p.poly([[136, 426], [136, 447], [152, 447]], { f: '#fdf6ea', d: 1 });
    p.at(174, 456, { flip: on('hammer') }, () => {
      p.tube([[-12, 4], [8, -2]], 3.4, '#d9a863', { straight: true });
      p.poly([[5, -11], [12, -13], [16, 4], [9, 6]], { f: '#6f6a80', d: 1 });
    });
    for (const [x, c] of [[262, '#c8443c'], [276, '#5b8fc0']]) {
      p.rect(x - 6, 480, 13, 15, { f: '#cfd8da', d: 1 });
      p.ell(x, 480, 6.5, 2.6, { f: c, d: 0, w: 1.1 });
    }
  });
}

function tearoom(p, on) {
  room(p, 310, 386, 194, 122, '#6f9a7a', (x, y) => leaf(p, x, y, 7, 4, -0.8, '#8fb894', { s: false, d: 0 }), () => {
    // dutch door
    const c = on('door') ? '#5b8fc0' : '#c8443c';
    p.rect(454, 410, 44, 92, { f: '#5b332c', r: [20, 20, 0, 0] });
    p.rect(458, 414, 36, 88, { f: c, r: [17, 17, 0, 0] });
    p.line([[458, 458], [494, 458]], { w: 2 });
    p.ell(476, 434, 8, 8, { f: '#ffd772', d: 0 });
    p.line([[476, 426], [476, 442]], { w: 1.2 });
    p.line([[468, 434], [484, 434]], { w: 1.2 });
    p.ell(488, 468, 2.8, 2.8, { f: '#f2c14e', d: 0, w: 1 });
    folk(p, 340, 504, { sp: 'fox', s: 0.84, coat: '#e0a13c', scarf: '#4f6a9a', flip: on('fox'), left: 'hip', right: 'out', look: 2 });
    folk(p, 436, 504, { sp: 'rabbit', s: 0.78, coat: '#8a6fc0', skirt: true, left: 'out', right: 'down', look: -2 });
    // round tea table
    p.tube([[390, 476], [390, 498]], 5, '#8a4f35', { straight: true });
    p.ell(390, 476, 34, 7, { f: '#fdf6ea' });
    teapot(p, 384, 472, 0.62, '#e98a7a', { band: '#fdf6ea' });
    const cup = (x) => {
      p.ell(x + 5, 467, 3, 3, { w: 1.8 });
      p.rect(x - 5, 462, 9, 10, { f: '#f2c14e', r: 2, w: 1.3, d: 1 });
    };
    cup(411);
    if (on('cup')) cup(363);
    lantern(p, 390, 402, { s: 0.7, c: '#c8443c', glow: 40 });
  });
}

function cellar(p, on) {
  room(p, 110, 526, 380, 98, '#7a5548', (x, y) => p.ell(x, y, 7, 4, { f: '#85604f', s: '#684538', w: 1, d: 0 }), () => {
    p.rect(120, 556, 150, 6, { f: '#a5633f', d: 1 });
    p.rect(120, 590, 150, 6, { f: '#a5633f', d: 1 });
    ['#b5305a', '#e8943a', '#7a9a52', '#e7c25a', '#b5305a', '#8a6fc0'].forEach((c, i) => jar(p, 133 + i * 25, 590, 17, 24, i === 3 && on('jarred') ? '#5fa8d0' : c, { lid: i % 2 ? '#fdf0d0' : '#c8443c' }));
    for (const [x, c] of [[132, '#ee7d2e'], [150, '#ee7d2e'], [168, '#ee7d2e']]) p.ell(x, 549, 9, 7, { f: c, d: 1.6 });
    books(p, 190, 556, 74, 20, 88, {});
    // barrels, acorns, mole
    for (const x of [292, 322]) {
      p.ell(x, 596, 15, 17, { f: '#a86d45' });
      p.ell(x, 596, 10, 12, { f: '#c98f5a', d: 0, w: 1.2 });
      p.dot(x, 600, 2.4);
    }
    p.ell(307, 571, 15, 12, { f: '#a86d45' });
    p.ell(307, 571, 10, 8, { f: '#c98f5a', d: 0, w: 1.2 });
    const acorn = (x, y) => {
      p.blob([[x - 6, y - 2], [x + 6, y - 2], [x + 4, y + 7], [x, y + 11], [x - 4, y + 7]], { f: '#d99a45', d: 1.4, hatch: false });
      p.blob([[x - 8, y - 1], [x - 5, y - 8], [x + 5, y - 8], [x + 8, y - 1]], { f: '#7a4632', d: 1 });
      p.line([[x, y - 8], [x + 2, y - 12]], { w: 2 });
    };
    for (const [x, y] of [[420, 600], [436, 602], [452, 600], [468, 602], [428, 584], [444, 585], [460, 584]]) acorn(x, y);
    if (!on('acorn')) acorn(444, 567);
    p.at(376, 618, { flip: on('mole') }, () => folk(p, 0, 0, { sp: 'mole', s: 0.82, coat: '#4f7f88', hat: 'cap', hatC: '#f2c14e', left: 'down', right: 'out', hold: (q, x, y) => lantern(q, x, y + 4, { s: 0.8, c: '#c8443c' }) }));
  });
  if (on('wormhole')) {
    p.ell(58, 606, 13, 9, { f: '#3b2430', d: 0 });
    p.tube([[56, 606], [62, 592], [74, 592], [76, 582]], 6, '#e98aa8', { ow: 2.6 });
    p.dot(75, 580, 1.4);
    p.dot(78.5, 581, 1.4);
  }
}

function canopy(p, on) {
  p.tube([[96, 120], [52, 96], [10, 104]], 17, BARK);
  p.tube([[504, 120], [550, 92], [596, 100]], 17, BARK);
  const cols = ['#e58a3c', '#d9603a', '#f2b544', '#c9743a', '#edc255'];
  const puffs = [[36, 40, 58], [116, 32, 60], [210, 24, 62], [306, 20, 64], [400, 24, 62], [490, 34, 60], [568, 44, 56], [76, 78, 42], [168, 70, 44], [262, 66, 42], [350, 66, 42], [438, 72, 44], [530, 82, 40]];
  puffs.forEach(([x, y, r], i) => p.ell(x, y, r, r * 0.74, { f: cols[i % 5], d: 8 }));
  for (let i = 0; i < 150; i++) {
    const [x, y, r] = puffs[i % puffs.length];
    const t = hash(i, 12) * Math.PI * 2;
    const k = Math.sqrt(hash(i, 17)) * 0.88;
    leaf(p, x + Math.cos(t) * r * k, y + Math.sin(t) * r * 0.74 * k, 15, 8, hash(i, 19) * 6.2, cols[Math.floor(hash(i, 23) * 5)], { w: 1.1 });
  }
  for (const [x, y] of [[18, 150], [52, 196], [560, 172], [584, 250], [30, 270], [552, 330], [76, 470], [578, 424]]) leaf(p, x, y, 14, 8, hash(x, y) * 6, cols[(x + y) % 5], { w: 1.1 });
  const lamp = (x, y, c) => {
    p.line([[x, y - 26], [x, y - 12]], { w: 1.4 });
    p.glow(x, y, 30, '#ffd772', 0.8);
    p.ell(x, y, 13, 12, { f: c });
    p.ell(x, y, 5, 12, { w: 1, s: darker(c, 0.3) });
  };
  lamp(184, 92, '#fdf0d0');
  lamp(418, 94, '#fdf0d0');
  if (on('lamp')) lamp(300, 90, '#fdf0d0');
}

function outdoors(p, on) {
  if (!on('owlpost')) bird(p, 560, 76, { s: 1.35, c: '#5b8fc0', breast: '#fdf0d0', flip: true });
  // swing with a squirrel
  p.line([[26, 102], [24, 330]], { w: 2.2, s: '#7a5a3a' });
  p.line([[62, 98], [64, 330]], { w: 2.2, s: '#7a5a3a' });
  folk(p, 44, 342, { sp: 'squirrel', s: 0.84, coat: on('vest') ? '#f2c14e' : '#4f8a6a', stripes: '#fdf0d0', left: 'up', right: 'up', r: 0.04 });
  p.rect(16, 330, 56, 8, { f: '#c98f5a' });
  // post box and path lamp on the right
  p.rect(556, 476, 8, 60, { f: '#8a4f35' });
  p.rect(538, 450, 44, 30, { f: '#c8443c', r: [14, 14, 3, 3] });
  p.rect(546, 462, 26, 5, { f: '#3b2430', d: 0, w: 1.1 });
  p.poly([[582, 456], [594, 452], [594, 462], [582, 464]], { f: '#f2c14e', d: 0 });
  lantern(p, 560, 248, { s: 1, c: '#2f6f73' });
  p.line([[560, 236], [560, 118]], { w: 1.6 });
  for (const [x, c] of [[18, '#e98aa8'], [40, '#f2c14e'], [586, '#e98aa8']]) {
    p.line([[x, 536], [x, 518]], { w: 2.4, s: '#5d8a4a' });
    flower(p, x, 514, 10, c);
  }
  if (on('toadstool')) mushroom(p, 536, 546, 0.72, '#d4513a');
}
