// Lot: "The Prize Pumpkin". It was entered in the marrow class by mistake and nobody has dared to move it.
import { lighter, darker } from '../pen.js';
import { folk } from '../folk.js';
import { bunting, bird, flower, leaf, jar } from '../props.js';

const ORANGE = '#ea8a34';

export default {
  id: 'prize-pumpkin',
  title: 'The Prize Pumpkin',
  by: 'Gilbert Furrow',
  slips: [
    { id: 'rosette', kind: 'taken', tier: 1, name: 'the rosette' },
    { id: 'crow', kind: 'taken', tier: 2, name: 'the bird on the scarecrow' },
    { id: 'turnip', kind: 'taken', tier: 2, name: 'a turnip on the stall' },
    { id: 'tendril', kind: 'taken', tier: 2, name: "the stalk's curly tendril" },
    { id: 'button', kind: 'taken', tier: 3, name: "a patch on the scarecrow's coat" },
    { id: 'worm', kind: 'added', tier: 2, name: 'a worm in the pumpkin' },
    { id: 'pig', kind: 'added', tier: 1, name: 'a pig behind the fence' },
    { id: 'jam', kind: 'added', tier: 3, name: 'another jar of jam' },
    { id: 'leafy', kind: 'added', tier: 3, name: 'a leaf on the wind' },
    { id: 'tape', kind: 'added', tier: 2, name: "the judge's tape measure" },
    { id: 'awning', kind: 'dyed', tier: 1, name: 'the stall awning' },
    { id: 'barn', kind: 'dyed', tier: 2, name: 'the barn doors' },
    { id: 'judgecoat', kind: 'dyed', tier: 1, name: "the judge's coat" },
    { id: 'boots', kind: 'dyed', tier: 3, name: "the gardener's boots" },
    { id: 'barrow', kind: 'dyed', tier: 2, name: 'the wheelbarrow' },
    { id: 'scarecrow', kind: 'turned', tier: 2, name: 'the pointing scarecrow' },
    { id: 'rooster', kind: 'turned', tier: 1, name: 'the cockerel' },
    { id: 'spoon', kind: 'turned', tier: 3, name: 'the vane on the barn' },
    { id: 'can', kind: 'turned', tier: 2, name: 'the watering can' },
    { id: 'tractor', kind: 'turned', tier: 2, name: 'the tractor' },
  ],
  draw(p, on) {
    autumn(p, on);
    barn(p, on);
    stall(p, on);
    scarecrow(p, on);
    fence(p, on);
    pumpkin(p, on);
    people(p, on);
    yard(p, on);
  },
};

function autumn(p, on) {
  p.wash(0, 0, 600, 420, [[0, '#6fb0cc'], [0.6, '#cfe0cc'], [1, '#f7dfa8']]);
  for (const [x, y, s] of [[300, 48, 0.8], [130, 116, 0.6], [500, 80, 0.7]]) p.at(x, y, { s }, () => p.blob([[-56, 10], [-40, -8], [-18, -10], [-4, -26], [24, -18], [44, -6], [60, 10], [0, 14]], { f: '#fdf8ea', w: 1.4, hatch: false }));
  p.blob([[-30, 300], [100, 252], [260, 268], [420, 240], [640, 270], [640, 460], [-30, 460]], { f: '#c9a84e' });
  for (const [x, y, r, c] of [[206, 258, 20, '#d9743a'], [236, 250, 26, '#e3a23c'], [272, 260, 18, '#c8543a'], [396, 244, 22, '#e3a23c'], [430, 238, 18, '#d9743a']]) {
    p.rect(x - 3, y + r * 0.7, 6, 14, { f: '#6b402c', d: 0 });
    p.ell(x, y, r, r, { f: c });
  }
  // a tractor ploughing the far field
  p.at(322, 286, { flip: on('tractor') }, () => {
    p.line([[-6, -22], [-6, -40]], { w: 4 });
    p.rect(-30, -22, 36, 16, { f: '#c8483a' });
    p.poly([[4, -6], [4, -38], [28, -38], [32, -6]], { f: '#c8483a' });
    p.rect(9, -33, 15, 14, { f: '#cfe8ee', d: 0, w: 1.4 });
    p.ell(20, -3, 14, 14, { f: '#4b3a48' });
    p.ell(20, -3, 6, 6, { f: '#f2c14e', d: 0 });
    p.ell(-21, 3, 8, 8, { f: '#4b3a48' });
    p.ell(-21, 3, 3, 3, { f: '#f2c14e', d: 0, w: 1 });
  });
  p.blob([[-30, 388], [160, 350], [340, 360], [640, 340], [640, 660], [-30, 660]], { f: '#8fae5a' });
  if (on('leafy')) leaf(p, 356, 130, 30, 16, 0.5, '#d9542f');
  for (const [x, y, r, c] of [[214, 150, 2.4, '#e3a23c'], [404, 168, 0.3, '#d9743a']]) leaf(p, x, y, 18, 10, r, c);
}

function barn(p, on) {
  p.poly([[22, 366], [22, 230], [98, 168], [174, 230], [174, 366]], { f: '#b5443a' });
  for (const x of [48, 148]) p.line([[x, 214], [x, 366]], { w: 1.3, s: '#7a2c28' });
  p.poly([[10, 236], [98, 160], [186, 236], [178, 246], [98, 176], [18, 246]], { f: '#f5ead6' });
  const c = on('barn') ? '#4f7f9a' : '#f2dcb0';
  for (const k of [-1, 1]) {
    p.rect(98 + (k < 0 ? -38 : 0), 286, 38, 80, { f: c });
    p.line([[98 + k * 2, 288], [98 + k * 36, 364]], { w: 2.4 });
    p.line([[98 + k * 36, 288], [98 + k * 2, 364]], { w: 2.4 });
  }
  p.ell(98, 232, 17, 17, { f: '#5b2f30', w: 2.4 });
  p.line([[81, 232], [115, 232]], { w: 2.4, s: '#f5ead6' });
  p.line([[98, 215], [98, 249]], { w: 2.4, s: '#f5ead6' });
  p.line([[98, 162], [98, 134]], { w: 3 });
  p.at(98, 138, { flip: on('spoon') }, () => {
    p.line([[-28, 0], [28, 0]], { w: 4 });
    p.poly([[26, -8], [42, 0], [26, 8]], { f: '#4b3a48', d: 0 });
    p.poly([[-28, 0], [-38, -9], [-30, -9], [-20, 0], [-30, 9], [-38, 9]], { f: '#4b3a48', d: 0 });
    p.blob([[-12, -4], [-10, -20], [0, -14], [8, -22], [12, -12], [8, -3]], { f: '#e3b04f', d: 1 });
  });
}

function turnip(p, x, y, s = 1) {
  p.at(x, y, { s }, () => {
    for (const r of [-2, -1.57, -1.1]) leaf(p, 0, -18, 20, 8, r, '#6f9a4a');
    p.blob([[-12, -12], [0, -20], [12, -12], [9, -2], [2, 4], [0, 10], [-2, 4], [-9, -2]], { f: '#f5e6ee' });
    p.blob([[-11, -13], [0, -19], [11, -13], [5, -10], [-5, -10]], { f: '#b55a9a', s: false, d: 0 });
  });
}

function stall(p, on) {
  for (const x of [424, 578]) p.rect(x, 250, 9, 150, { f: '#8a5336' });
  p.rect(414, 342, 182, 12, { f: '#c98f5a' });
  p.rect(420, 354, 170, 52, { f: '#f2dcb0' });
  bunting(p, 422, 362, 588, 362, 7, ['#c8483a', '#5f8fb5', '#e3b04f'], 10);
  const c = on('awning') ? '#4f8f7a' : '#d4513a';
  for (let i = 0; i < 8; i++) p.blob([[412 + i * 23, 248], [435 + i * 23, 248], [437 + i * 23, 282], [424.5 + i * 23, 292], [411 + i * 23, 282]], { f: i % 2 ? '#fdf4dc' : c, d: 2, w: 1.5, hatch: false });
  p.rect(406, 240, 194, 11, { f: '#8a5336' });
  for (const [x, id] of [[444], [472, 'turnip'], [500]]) if (!(id && on(id))) turnip(p, x, 332, 1);
  for (const [x, col] of [[526, '#b5243c'], [548, '#e8923c']]) jar(p, x, 342, 18, 28, col, { lid: '#fdf4dc' });
  if (on('jam')) jar(p, 571, 342, 18, 28, '#6a4a9a', { lid: '#fdf4dc' });
}

function scarecrow(p, on) {
  p.rect(226, 262, 8, 136, { f: '#8a5336' });
  p.at(230, 250, { flip: on('scarecrow') }, () => {
    p.rect(-14, 14, 72, 7, { f: '#8a5336' });
    p.poly([[-20, 12], [20, 12], [26, 62], [-26, 62]], { f: '#5f7fb5' });
    p.poly([[14, 10], [50, 8], [50, 26], [16, 30]], { f: '#5f7fb5' });
    for (const [y, l] of [[10, 15], [17, 19], [24, 14]]) p.line([[50, y], [50 + l, y]], { w: 2.6, s: '#e3b04f' });
    p.poly([[-16, 14], [-34, 36], [-26, 44], [-12, 30]], { f: '#5f7fb5' });
    if (!on('button')) p.rect(-13, 34, 17, 17, { f: '#e98a6a', d: 0, w: 1.5 });
    p.ell(0, -4, 18, 17, { f: '#f2dca8' });
    for (const k of [-1, 1]) p.line([[k * 7 - 3, -9], [k * 7 + 3, -3]], { w: 2 });
    for (const k of [-1, 1]) p.line([[k * 7 + 3, -9], [k * 7 - 3, -3]], { w: 2 });
    p.line([[-8, 5], [0, 8], [8, 5]], { curve: true, w: 2 });
    p.ell(0, -17, 27, 6, { f: '#b5764a' });
    p.blob([[-15, -18], [-10, -38], [4, -42], [15, -18]], { f: '#b5764a' });
  });
  if (!on('crow')) bird(p, 228, 208, { s: 1.05, c: '#3b3558', breast: '#5b5478' });
}

function fence(p, on) {
  if (on('pig')) p.at(52, 418, {}, () => {
    for (const k of [-1, 1]) p.poly([[k * 10, -32], [k * 26, -44], [k * 25, -22]], { f: '#e9939a' });
    p.ell(0, -14, 29, 27, { f: '#f2a9ac' });
    p.ell(0, -7, 12, 9, { f: '#e9939a' });
    for (const k of [-1, 1]) {
      p.dot(k * 4.4, -7, 2.4);
      p.dot(k * 12, -20, 3);
    }
  });
  for (const y of [414, 440]) p.rect(-5, y, 130, 9, { f: '#e7d3a2' });
  for (const x of [8, 44, 80, 114]) p.poly([[x - 6, 462], [x - 6, 404], [x, 396], [x + 6, 404], [x + 6, 462]], { f: '#f5e6c0' });
}

function pumpkin(p, on) {
  p.ell(316, 566, 172, 20, { f: '#6f8f45', s: false, d: 0 });
  // ribs from the outside in, so each laps the one before
  for (const [dx, rx, ry] of [[-112, 62, 84], [112, 62, 84], [-76, 66, 98], [76, 66, 98], [-38, 62, 106], [38, 62, 106], [0, 48, 110]]) p.ell(316 + dx, 468, rx, ry, { f: Math.abs(dx) % 76 ? ORANGE : lighter(ORANGE, 0.08) });
  p.taper([[316, 372], [312, 344], [326, 322], [346, 316]], 30, 17, { f: '#7a8f45' });
  if (!on('tendril')) p.line([[306, 352], [276, 334], [262, 348], [276, 358], [282, 342], [262, 326], [244, 336]], { curve: true, w: 4, s: '#5f7a35' });
  leaf(p, 336, 366, 66, 42, 0.12, '#7fa84a');
  if (!on('rosette')) p.at(316, 452, {}, () => {
    for (const k of [-1, 1]) p.poly([[k * 4, 14], [k * 20, 58], [k * 8, 54], [0, 60 + k], [-k * 2, 16]], { f: '#3f6fb5' });
    p.star(0, 0, 32, { f: '#4f82c8' }, 14, 0.84);
    p.ell(0, 0, 20, 20, { f: '#fdf4dc' });
    p.text('1st', 0, 1, 19, { f: '#c8323c' });
  });
  if (on('worm')) {
    p.ell(420, 474, 12, 9, { f: '#8a4418', d: 0 });
    p.tube([[420, 474], [436, 462], [446, 474], [456, 462]], 8, '#a5d06a');
    p.dot(456, 460, 2);
  }
}

function people(p, on) {
  // the judge on a step-ladder with a notebook
  folk(p, 162, 596, { sp: 'badger', s: 1.34, coat: on('judgecoat') ? '#5f9a6a' : '#7a3f5a', hat: 'top', hatC: '#33304a', band: '#e3b04f', specs: '#e3b04f', left: 'down', right: 'out', moustache: '#efe7dc' });
  if (on('tape')) {
    p.line([[218, 540], [244, 566], [230, 596]], { curve: true, w: 9 });
    p.line([[218, 540], [244, 566], [230, 596]], { curve: true, w: 6, s: '#ffe36a' });
    p.ell(218, 538, 11, 11, { f: '#c8483a' });
  }
  folk(p, 480, 600, { sp: 'mole', s: 1.2, coat: '#5f8fb5', trousers: '#8a6a4a', boots: on('boots') ? '#d4423a' : '#3f6a4a', hat: 'straw', hatC: '#f2d58a', band: '#7a9a52', left: 'up', right: 'hip' });
}

function yard(p, on) {
  // a wheelbarrow of small pumpkins
  for (const [x, y, r] of [[532, 560, 15], [560, 556, 17], [584, 564, 12]]) {
    p.ell(x, y, r * 1.15, r, { f: ORANGE });
    p.ell(x, y, r * 0.45, r, { w: 1.3 });
    p.line([[x, y - r], [x + 3, y - r - 7]], { w: 4, s: '#6f7f3a' });
  }
  p.poly([[514, 566], [606, 566], [592, 604], [530, 604]], { f: on('barrow') ? '#c8603a' : '#4f8f7a' });
  p.ell(524, 616, 13, 13, { f: '#4b3a48' });
  p.ell(524, 616, 5, 5, { f: '#e3b04f', d: 0 });
  p.line([[580, 604], [584, 630]], { w: 5 });
  // cockerel
  p.at(62, 566, { flip: on('rooster'), s: 1.05 }, () => {
    for (const x of [-4, 6]) p.line([[x, 0], [x, 18], [x + 7, 18]], { w: 2.8, s: '#c9822a' });
    for (const [a, b, c] of [[-44, -44, '#3f6f6a'], [-50, -28, '#4f8f7a'], [-44, -12, '#3f6f6a']]) p.blob([[-12, -14], [-28, b - 4], [a, b], [-30, b + 10], [-12, -4]], { f: c });
    p.blob([[-20, -14], [-10, -28], [6, -30], [14, -50], [28, -48], [28, -24], [16, -2], [-6, 2]], { f: '#c9622e' });
    p.blob([[-12, -16], [4, -20], [8, -8], [-6, -4]], { f: '#e3a23c', w: 1.4 });
    p.blob([[14, -50], [12, -62], [19, -58], [22, -66], [26, -58], [32, -62], [29, -48]], { f: '#d4243c', d: 1 });
    p.poly([[28, -44], [40, -39], [28, -35]], { f: '#f2c14e', d: 0 });
    p.blob([[26, -35], [33, -34], [31, -25], [26, -26]], { f: '#d4243c', d: 0 });
    p.dot(23, -42, 2.2);
  });
  // watering can
  p.at(328, 620, { flip: on('can') }, () => {
    p.poly([[-22, -34], [18, -34], [22, 2], [-26, 2]], { f: '#7fa0b5' });
    p.poly([[-24, -10], [-52, -34], [-46, -40], [-22, -24]], { f: '#7fa0b5' });
    p.poly([[-44, -46], [-60, -32], [-56, -28], [-40, -40]], { f: '#a5bfcc', d: 0 });
    p.line([[-16, -34], [-2, -50], [18, -30], [22, -10]], { curve: true, w: 5 });
  });
  for (const [x, y, c] of [[20, 622, '#e98aa0'], [44, 634, '#fdf4dc'], [246, 630, '#f2c14e'], [404, 628, '#e98aa0'], [432, 636, '#fdf4dc']]) flower(p, x, y, 10, c);
  p.ctx.globalAlpha = 0.6;
  for (const [x, y] of [[270, 610], [390, 606], [104, 630], [200, 624]]) for (const k of [-4, 1, 6]) p.line([[x, y + 6], [x + k, y - 7]], { w: 2, s: darker('#8fae5a', 0.4) });
  p.ctx.globalAlpha = 1;
}
