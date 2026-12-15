// Lot: "The Last Lot". The saleroom itself, with all four suspects in the front row and the candle nearly out.
import { lighter, darker, hash } from '../pen.js';
import { folk } from '../folk.js';
import { FORGERS } from '../forgers.js';
import { clockFace, flower, teapot } from '../props.js';

const WALL = '#6a2f4f';
const GILT = '#e3b04f';
const WOOD = '#8a5336';

export default {
  id: 'last-lot',
  title: 'The Last Lot',
  by: 'a hand nobody knows',
  slips: [
    { id: 'gavel', kind: 'taken', tier: 1, name: "the auctioneer's gavel" },
    { id: 'pin', kind: 'taken', tier: 3, name: 'a pin in the candle' },
    { id: 'quill', kind: 'taken', tier: 2, name: "the clerk's quill" },
    { id: 'paddle', kind: 'taken', tier: 2, name: 'a bidding paddle' },
    { id: 'lightbulb', kind: 'taken', tier: 2, name: 'a candle on the chandelier' },
    { id: 'small', kind: 'added', tier: 1, name: 'a little picture on the wall' },
    { id: 'sold', kind: 'added', tier: 2, name: 'a sold ticket' },
    { id: 'mouse', kind: 'added', tier: 2, name: 'a mouse under the table' },
    { id: 'buttonhole', kind: 'added', tier: 3, name: "a flower in Harlan Skip's coat" },
    { id: 'cup', kind: 'added', tier: 2, name: 'a teapot on the candle table' },
    { id: 'drapes', kind: 'dyed', tier: 1, name: 'the left-hand curtain' },
    { id: 'waistcoat', kind: 'dyed', tier: 2, name: "the auctioneer's coat" },
    { id: 'vase', kind: 'dyed', tier: 2, name: 'the tall vase' },
    { id: 'sail', kind: 'dyed', tier: 3, name: 'the sail in the sea picture' },
    { id: 'ledger', kind: 'dyed', tier: 3, name: "the clerk's ledger" },
    { id: 'portrait', kind: 'turned', tier: 2, name: 'the portrait of a gentleman' },
    { id: 'clock', kind: 'turned', tier: 3, name: 'the hands of the clock' },
    { id: 'porter', kind: 'turned', tier: 1, name: 'the porter with the picture' },
    { id: 'pear', kind: 'turned', tier: 2, name: 'the pear in its frame' },
    { id: 'arrow', kind: 'turned', tier: 2, name: 'the hand on the sign' },
  ],
  draw(p, on) {
    saleroom(p, on);
    paintings(p, on);
    chandelier(p, on);
    rostrum(p, on);
    candleTable(p, on);
    clerk(p, on);
    porter(p, on);
    frontRow(p, on);
  },
};

function saleroom(p, on) {
  p.wash(0, 0, 600, 640, [[0, '#4f2342'], [0.6, WALL], [1, '#7f4058']]);
  for (let r = 0; r < 8; r++) for (let c = 0; c < 10; c++) {
    const [x, y] = [c * 66 + (r % 2) * 33, 40 + r * 58];
    for (const k of [-1, 1]) p.blob([[x, y - 13], [x + k * 8, y - 4], [x + k * 5, y + 5], [x, y + 11]], { f: '#7d3f60', s: false, d: 0 });
  }
  p.rect(-5, 420, 610, 110, { f: '#5b332c', d: 0 });
  for (let x = 6; x < 600; x += 74) p.rect(x, 434, 60, 70, { f: '#70423a' });
  p.rect(-5, 412, 610, 13, { f: '#a5633f' });
  p.rect(-5, 510, 610, 140, { f: '#7a3f46', d: 0 });
  const left = on('drapes') ? '#3f7f8a' : '#b5383a';
  const drape = (pts, c) => {
    p.blob(pts, { f: c });
  };
  drape([[-20, -20], [78, -20], [60, 60], [34, 130], [20, 210], [26, 300], [38, 416], [-20, 416]], left);
  for (const x of [8, 30, 52]) p.line([[x + 4, -5], [x - 6, 90], [x * 0.4, 190]], { curve: true, w: 1.6, s: darker(left, 0.4) });
  drape([[620, -20], [522, -20], [540, 60], [566, 130], [580, 210], [574, 300], [562, 416], [620, 416]], '#b5383a');
  for (const x of [592, 570, 548]) p.line([[x - 4, -5], [x + 6, 90], [600 - (600 - x) * 0.4, 190]], { curve: true, w: 1.6, s: '#6a2438' });
  for (const [x, k] of [[18, -1], [582, 1]]) {
    p.line([[x - 24, 214], [x, 220], [x + 24, 214]], { curve: true, w: 9 });
    p.line([[x - 24, 214], [x, 220], [x + 24, 214]], { curve: true, w: 5.4, s: GILT });
    p.poly([[x - k * 10 - 6, 220], [x - k * 10 + 6, 220], [x - k * 10 + 9, 250], [x - k * 10 - 9, 250]], { f: GILT });
  }
}

function frame(p, x, y, w, h, draw) {
  p.rect(x - 9, y - 9, w + 18, h + 18, { f: GILT });
  p.rect(x - 4, y - 4, w + 8, h + 8, { f: darker(GILT, 0.25), d: 0, w: 1.2 });
  const path = p.roundPath(x, y, w, h, 1);
  p.clip(path, draw);
  p.put(path, { w: 1.8 });
  for (const [a, b] of [[x - 5, y - 5], [x + w + 5, y - 5], [x - 5, y + h + 5], [x + w + 5, y + h + 5]]) p.ell(a, b, 5, 5, { f: '#f7dc94', d: 0, w: 1.3 });
}

function paintings(p, on) {
  // a sea piece
  frame(p, 92, 92, 108, 76, () => {
    p.wash(92, 92, 108, 50, [[0, '#8fc8d8'], [1, '#f2dcb0']]);
    p.rect(92, 140, 108, 30, { f: '#3f7f95', d: 0 });
    p.poly([[144, 138], [144, 100], [174, 136]], { f: on('sail') ? '#e98aa0' : '#fdf4dc', d: 1 });
    p.poly([[140, 138], [140, 106], [120, 136]], { f: '#fdf4dc', d: 1 });
    p.blob([[114, 140], [180, 140], [168, 154], [124, 154]], { f: '#8b4a35' });
  });
  if (on('sold')) {
    p.poly([[176, 162], [222, 154], [226, 174], [180, 182]], { f: '#c8232c', d: 1 });
    p.at(201, 168, { r: -0.17 }, () => p.text('SOLD', 0, 0, 14, { f: '#fff3d6' }));
  }
  // a gentleman
  frame(p, 258, 148, 84, 98, () => {
    p.rect(250, 140, 100, 120, { f: '#4f6a5a', d: 0 });
    p.at(300, 262, { flip: on('portrait') }, () => {
      p.blob([[-40, 10], [-32, -20], [-8, -32], [20, -30], [38, -14], [42, 10]], { f: '#3b3558' });
      p.poly([[-12, -30], [2, -8], [12, -30]], { f: '#fdf6e8', d: 0 });
      p.blob([[-30, -54], [-14, -62], [-10, -76], [8, -82], [22, -70], [22, -46], [8, -32], [-10, -34], [-28, -44]], { f: '#d9702f' });
      p.blob([[-30, -54], [-14, -56], [0, -44], [-6, -35], [-28, -44]], { f: '#fbe9cf', d: 0, w: 1.2 });
      p.poly([[6, -78], [14, -98], [22, -72]], { f: '#d9702f' });
      p.dot(-30, -50, 3.6);
      p.dot(-6, -62, 3);
    });
  });
  // a pear
  frame(p, 404, 92, 76, 82, () => {
    p.rect(400, 88, 84, 90, { f: '#e7cf9a', d: 0 });
    p.rect(400, 148, 84, 34, { f: '#a5573f', d: 0 });
    p.at(442, 158, { flip: on('pear') }, () => {
      p.blob([[-18, -6], [-14, -24], [-4, -38], [6, -44], [12, -34], [14, -20], [20, -6], [10, 6], [-8, 6]], { f: '#a5bf4e' });
      p.line([[6, -44], [10, -56]], { w: 3 });
      p.blob([[10, -54], [22, -62], [30, -54], [20, -49]], { f: '#5f9a4a', d: 0 });
      p.line([[-18, 8], [24, 8]], { w: 1.2, s: '#6a3028' });
    });
  });
  if (on('small')) frame(p, 428, 216, 42, 34, () => {
    p.rect(420, 210, 60, 44, { f: '#bfe0e6', d: 0 });
    flower(p, 449, 233, 12, '#e5573c');
  });
  clockFace(p, 126, 232, 24, on('clock') ? 5 : 11, on('clock') ? 25 : 57, { rim: WOOD });
}

function chandelier(p, on) {
  p.line([[300, -5], [300, 40]], { w: 3.4 });
  p.glow(300, 60, 170, '#ffe9a8', 0.75);
  p.line([[206, 62], [240, 92], [300, 98], [360, 92], [394, 62]], { curve: true, w: 8 });
  p.line([[206, 62], [240, 92], [300, 98], [360, 92], [394, 62]], { curve: true, w: 5, s: GILT });
  p.line([[300, 40], [300, 96]], { w: 8 });
  p.line([[300, 40], [300, 96]], { w: 5, s: GILT });
  p.ell(300, 102, 9, 9, { f: GILT });
  for (const [x, y, id] of [[206, 60], [246, 84], [300, 40], [354, 84, 'lightbulb'], [394, 60]]) {
    p.ell(x, y, 10, 3.6, { f: GILT, d: 0 });
    if (id && on(id)) continue;
    p.rect(x - 4.5, y - 22, 9, 22, { f: '#fdf4dc', r: 2 });
    p.blob([[x - 4, y - 24], [x, y - 40], [x + 4, y - 24], [x, y - 21]], { f: '#ffcf5a', d: 0, w: 1.4 });
  }
}

function rostrum(p, on) {
  folk(p, 300, 432, { sp: 'owl', s: 1.42, coat: on('waistcoat') ? '#4f8f6a' : '#4f5fa0', buttons: GILT, left: 'up', right: 'out', scarf: '#fdf4dc', specs: GILT });
  if (!on('gavel')) p.at(248, 334, { r: -0.5 }, () => {
    p.line([[0, 14], [0, -26]], { w: 7 });
    p.line([[0, 14], [0, -26]], { w: 4, s: '#c98f5a' });
    p.rect(-19, -40, 38, 19, { f: '#8b4a35', r: 4 });
    for (const x of [-13, 9]) p.rect(x, -40, 5, 19, { f: GILT, d: 0, w: 1 });
    p.ell(0, 4, 7, 6.6, { f: '#9a7350', d: 1 });
  });
  p.poly([[226, 396], [374, 396], [364, 516], [236, 516]], { f: WOOD });
  p.rect(216, 384, 168, 15, { f: '#b5764a' });
  p.poly([[244, 412], [356, 412], [350, 502], [250, 502]], { f: '#a5673f', d: 2 });
  p.star(300, 456, 30, { f: GILT, d: 3 }, 8, 0.7);
  p.blob([[292, 474], [294, 456], [306, 456], [308, 474]], { f: '#fdf4dc', d: 0, w: 1.5 });
  p.blob([[294, 454], [300, 438], [306, 454], [300, 458]], { f: '#e5573c', d: 0, w: 1.4 });
}

function candleTable(p, on) {
  for (const x of [104, 190]) p.line([[x, 452], [x + (x < 150 ? -8 : 8), 520]], { w: 7, s: '#4a2c24' });
  if (on('mouse')) p.at(146, 516, {}, () => {
    p.blob([[-18, 0], [-14, -20], [4, -24], [18, -10], [18, 0]], { f: '#b9aaa6' });
    for (const x of [-18, -4]) p.ell(x, -24, 7.5, 7.5, { f: '#b9aaa6', d: 1 });
    p.dot(-12, -12, 2.2);
    p.dot(-19, -5, 2.4, '#e0707a');
    p.tube([[17, -3], [30, -2], [36, -10]], 2, '#e8a59a', { ow: 2 });
  });
  p.ell(147, 450, 62, 12, { f: '#b5764a' });
  // the candle itself, nearly done
  p.glow(142, 372, 70, '#ffd772', 0.9);
  p.ell(142, 444, 28, 7, { f: GILT });
  p.rect(127, 396, 30, 47, { f: '#fdf4dc', r: 4 });
  p.blob([[127, 400], [134, 394], [140, 400], [139, 418], [134, 420], [131, 408]], { f: '#fffaea', d: 0, w: 1.3 });
  p.blob([[134, 392], [142, 360], [150, 392], [142, 397]], { f: '#ff9a3c', d: 0, w: 1.6 });
  p.blob([[138, 391], [142, 374], [146, 391], [142, 394]], { f: '#fff0a0', d: 0, s: false });
  for (const [y, id] of [[408, 'pin'], [428]]) {
    if (id && on(id)) continue;
    p.line([[157, y], [174, y - 2]], { w: 2.2, s: '#cfd8dc' });
    p.ell(178, y - 2, 6.5, 6.5, { f: '#c8232c', d: 1 });
  }
  if (on('cup')) teapot(p, 98, 446, 0.6, '#5f9fb5');
}

function clerk(p, on) {
  folk(p, 448, 490, { sp: 'mouse', s: 1.14, coat: '#8a5a7a', left: 'out', right: 'down', specs: '#3b3350' });
  p.rect(392, 446, 124, 12, { f: '#b5764a' });
  p.rect(400, 458, 108, 60, { f: WOOD });
  p.rect(416, 470, 76, 32, { f: '#a5673f', d: 2 });
  p.blob([[404, 446], [430, 436], [454, 446], [478, 436], [504, 446], [498, 450], [410, 450]], { f: on('ledger') ? '#d4624a' : '#3f7f6a' });
  p.blob([[410, 443], [430, 433], [454, 443], [478, 433], [498, 443], [478, 440], [454, 448], [430, 440]], { f: '#fdf6e4', d: 0 });
  if (!on('quill')) {
    p.blob([[398, 436], [388, 408], [396, 382], [406, 398], [406, 424]], { f: '#fdf6e8' });
    p.line([[400, 442], [396, 390]], { curve: true, w: 1.6 });
  }
  // a tall vase on a plinth, and the sign
  p.rect(536, 470, 48, 50, { f: '#e7dcc8' });
  p.rect(530, 462, 60, 11, { f: '#f7efe0' });
  p.blob([[548, 462], [538, 430], [546, 404], [554, 394], [551, 384], [571, 384], [568, 394], [576, 404], [584, 430], [574, 462]], { f: on('vase') ? '#e3873c' : '#4f8fb5' });
  p.line([[541, 424], [561, 432], [581, 424]], { curve: true, w: 4.4, s: '#fdf4dc' });
  for (const r of [-0.35, 0, 0.35]) p.line([[561, 384], [561 + r * 60, 340]], { w: 2.6, s: '#4f7f3f' });
  for (const [x, y, c] of [[540, 336, '#e98aa0'], [561, 328, '#f2c14e'], [582, 336, '#fdf4dc']]) flower(p, x, y, 11, c);
  p.rect(64, 296, 70, 34, { f: '#f5e6c0', r: 4 });
  p.text('BIDS', 99, 304, 13);
  p.at(99, 319, { flip: on('arrow') }, () => {
    p.blob([[-20, -5], [-2, -6], [20, -3], [20, 1], [2, 1], [0, 7], [-20, 6]], { f: '#fdf6e8', w: 1.4, d: 0 });
    p.rect(-28, -6, 9, 13, { f: '#c8483a', d: 0, w: 1.2 });
  });
}

function porter(p, on) {
  // the porter parades the last lot of all: another, smaller, candle
  p.at(50, 516, { flip: on('porter') }, () => {
    folk(p, 0, 0, { sp: 'mole', s: 1.02, coat: '#5f7f6a', apron: '#e7cf9a', left: 'down', right: 'out' });
    p.rect(16, -66, 38, 46, { f: GILT });
    p.rect(21, -61, 28, 36, { f: '#33304a', d: 0 });
    p.rect(31, -44, 8, 17, { f: '#fdf4dc', d: 0, w: 1.2 });
    p.blob([[32, -46], [35, -57], [38, -46]], { f: '#ffcf5a', d: 0, w: 1 });
  });
}

function frontRow(p, on) {
  // a little of the crowd, then the four who matter
  for (const [x, sp, coat] of [[200, 'frog', '#e3a23c'], [390, 'badger', '#5f8fb5'], [520, 'snowhare', '#c8506a']]) folk(p, x, 606, { sp, s: 0.8, coat });
  if (!on('paddle')) {
    p.line([[228, 566], [236, 530]], { w: 6 });
    p.line([[228, 566], [236, 530]], { w: 3.4, s: '#c98f5a' });
    p.ell(239, 514, 18, 18, { f: '#fdf4dc' });
    p.text('12', 239, 515, 17, { f: '#c8232c' });
  }
  FORGERS.forEach((f, i) => {
    const x = 76 + i * 149;
    p.blob([[x - 62, 660], [x - 60, 596], [x - 40, 572], [x + 40, 572], [x + 60, 596], [x + 62, 660]], { f: hash(i, 3) > 2 ? GILT : '#8f2f3f' });
    p.line([[x - 56, 610], [x - 38, 582], [x + 38, 582], [x + 56, 610]], { curve: true, w: 3, s: GILT });
    p.at(x - 51, 542, { s: 1.02 }, () => f.draw(p));
  });
  if (on('buttonhole')) flower(p, 552, 628, 10, '#ffd65e', { eye: '#c8483a' });
  p.ctx.globalAlpha = 0.5;
  p.line([[0, 512], [600, 512]], { w: 1.4, s: lighter(WALL, 0.2) });
  p.ctx.globalAlpha = 1;
}
