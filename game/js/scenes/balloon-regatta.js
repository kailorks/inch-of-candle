// Lot: "The Balloon Regatta". First one to the church steeple wins a cheese; the goose is not entered.
import { lighter, darker } from '../pen.js';
import { folk } from '../folk.js';
import { bunting, flower } from '../props.js';

const CREAM = '#fdf1d6';

export default {
  id: 'balloon-regatta',
  title: 'The Balloon Regatta',
  by: 'Araminta Gale',
  slips: [
    { id: 'sandbag', kind: 'taken', tier: 2, name: "a sandbag on the bear's basket" },
    { id: 'cock', kind: 'taken', tier: 2, name: 'the weathercock on the steeple' },
    { id: 'small', kind: 'taken', tier: 1, name: 'the farthest balloon' },
    { id: 'anchor', kind: 'taken', tier: 1, name: "the anchor on the cat's line" },
    { id: 'haystack', kind: 'taken', tier: 3, name: 'a haystack in the stubble' },
    { id: 'goose', kind: 'added', tier: 1, name: 'a goose in the race' },
    { id: 'patch', kind: 'added', tier: 2, name: 'a patch on the fish balloon' },
    { id: 'banner', kind: 'added', tier: 2, name: "a pennant on the fox's balloon" },
    { id: 'pond', kind: 'added', tier: 3, name: 'a pond among the fields' },
    { id: 'telescope', kind: 'added', tier: 2, name: "the bear's telescope" },
    { id: 'panel', kind: 'dyed', tier: 1, name: 'the star on the great balloon' },
    { id: 'fin', kind: 'dyed', tier: 2, name: "the fish balloon's tail" },
    { id: 'basket', kind: 'dyed', tier: 2, name: "the rabbit's basket" },
    { id: 'field', kind: 'dyed', tier: 3, name: 'one of the fields' },
    { id: 'hat', kind: 'dyed', tier: 3, name: "the fox's hat" },
    { id: 'fish', kind: 'turned', tier: 1, name: 'the fish balloon' },
    { id: 'star', kind: 'turned', tier: 3, name: 'the star on the red balloon' },
    { id: 'crow', kind: 'turned', tier: 2, name: 'the crow' },
    { id: 'tent', kind: 'turned', tier: 3, name: "the flag on the judges' tent" },
    { id: 'moonface', kind: 'turned', tier: 2, name: 'the face on the moon balloon' },
  ],
  draw(p, on) {
    sky(p);
    fields(p, on);
    church(p, on);
    farBalloons(p, on);
    fishBalloon(p, on);
    greatBalloon(p, on);
    moonBalloon(p, on);
    redBalloon(p, on);
    birds(p, on);
  },
};

function cloud(p, x, y, s, c = '#ffffff') {
  p.at(x, y, { s }, () => p.blob([[-60, 10], [-46, -8], [-24, -10], [-8, -28], [20, -22], [32, -8], [54, -6], [64, 10], [0, 15]], { f: c, w: 1.4, hatch: false }));
}

function sky(p) {
  p.wash(0, 0, 600, 480, [[0, '#4f9ec4'], [0.5, '#9ed3dc'], [1, '#f4ead0']]);
  cloud(p, 76, 66, 0.9);
  cloud(p, 540, 48, 0.8);
  cloud(p, 330, 410, 0.7, '#fbf4e6');
  cloud(p, 586, 350, 0.9);
  cloud(p, 14, 372, 0.8, '#fbf4e6');
}

function fields(p, on) {
  p.blob([[-30, 486], [90, 462], [250, 474], [420, 456], [640, 480], [640, 660], [-30, 660]], { f: '#a9c46a' });
  p.poly([[-10, 500], [120, 478], [160, 540], [-10, 566]], { f: '#e7c465' });
  p.poly([[128, 480], [258, 484], [270, 546], [168, 538]], { f: on('field') ? '#b98fc4' : '#7fae5a' });
  p.poly([[436, 468], [610, 488], [610, 552], [452, 534]], { f: '#e0b45a' });
  p.poly([[-10, 572], [160, 548], [190, 660], [-10, 660]], { f: '#8fb860' });
  p.poly([[420, 560], [610, 566], [610, 660], [400, 660]], { f: '#7fae5a' });
  p.ctx.globalAlpha = 0.5;
  for (let i = 0; i < 6; i++) {
    p.line([[4 + i * 26, 506 - i * 3], [14 + i * 27, 556 - i * 3]], { w: 1.4, s: '#a5813a' });
    p.line([[446 + i * 28, 476 + i * 2], [462 + i * 26, 530 + i * 3]], { w: 1.4, s: '#a5813a' });
  }
  p.ctx.globalAlpha = 1;
  for (const [x, y, id] of [[34, 540], [70, 530], [108, 518, 'haystack']]) {
    if (id && on(id)) continue;
    p.blob([[x - 15, y + 10], [x - 13, y - 8], [x, y - 17], [x + 13, y - 8], [x + 15, y + 10]], { f: '#f2d36a' });
    for (const k of [-6, 0, 6]) p.line([[x + k * 0.5, y - 12], [x + k, y + 6]], { w: 1, s: '#a5813a' });
  }
  if (on('pond')) {
    p.ell(62, 606, 30, 13, { f: '#5fb0c4' });
    p.line([[48, 605], [60, 601], [72, 605]], { curve: true, s: '#e6f6f2', w: 1.8 });
  }
  // the judges' tent
  p.line([[512, 600], [512, 566]], { w: 2.6 });
  p.at(512, 576, { flip: on('tent') }, () => p.poly([[1, -10], [30, -2], [1, 8]], { f: '#e5694f', d: 1 }));
  p.poly([[462, 626], [512, 590], [562, 626]], { f: CREAM });
  p.poly([[490, 610], [512, 590], [534, 610], [530, 626], [494, 626]], { f: '#d4513a', d: 0 });
  p.rect(470, 625, 84, 30, { f: CREAM });
  for (const x of [482, 508, 534]) p.rect(x - 2, 625, 11, 30, { f: '#d4513a', d: 0, w: 1.1 });
  bunting(p, 394, 622, 468, 618, 5, ['#f2c14e', '#4f8fa8', '#e5694f'], 8);
  for (const [x, y] of [[214, 622], [238, 602], [262, 630], [196, 596], [286, 608], [326, 620], [358, 606]]) flower(p, x, y, 7, ['#fdf4dc', '#f49ab5', '#f2c14e'][(x + y) % 3]);
}

function church(p, on) {
  p.rect(300, 528, 66, 42, { f: '#e9dcc4' });
  p.poly([[292, 532], [304, 508], [362, 508], [374, 532]], { f: '#8a5a6a' });
  p.rect(282, 486, 30, 84, { f: '#f2e6cf' });
  p.poly([[278, 488], [297, 446], [316, 488]], { f: '#6a5a86' });
  p.ell(297, 504, 8, 8, { f: CREAM, d: 0, w: 1.4 });
  p.line([[297, 504], [297, 499]], { w: 1.4 });
  p.line([[297, 504], [301, 506]], { w: 1.4 });
  p.rect(290, 544, 14, 26, { f: '#6b402c', r: 7 });
  for (const x of [324, 344]) p.rect(x, 542, 9, 15, { f: '#f2c14e', r: 4, w: 1.3, d: 0 });
  p.line([[297, 446], [297, 432]], { w: 2.4 });
  if (!on('cock')) {
    p.blob([[282, 432], [286, 416], [294, 423], [303, 420], [307, 411], [314, 418], [310, 429], [299, 437]], { f: '#e3a23c', d: 1 });
    p.poly([[314, 418], [322, 420], [313, 423]], { f: '#c8483a', d: 0, w: 1 });
  }
  for (const [x, y, r] of [[264, 566, 14], [384, 564, 16], [404, 572, 12], [586, 572, 18]]) {
    p.rect(x - 2, y + r * 0.7, 5, 9, { f: '#6b402c', d: 0, w: 1.2 });
    p.ell(x, y, r, r, { f: '#4f8a4a' });
  }
}

/** An envelope of gores: stripes meeting at the crown and the mouth. Returns the height of the mouth. */
function envelope(p, x, y, rx, ry, cols) {
  const top = y - ry;
  const mouth = y + ry * 1.18;
  const edge = (k) => [[x, top], [x + k * rx * 0.72, y - ry * 0.74], [x + k * rx, y - ry * 0.12], [x + k * rx * 0.8, y + ry * 0.5], [x + k * rx * 0.28, mouth]];
  const whole = p.curvePath([...edge(1), ...edge(-1).slice(1).reverse()]);
  p.put(whole, { f: cols[0], hatch: false }, rx * 1.6);
  p.clip(whole, () => {
    cols.forEach((c, i) => {
      const [a, b] = [i, i + 1].map((q) => Math.sin((-1 + (q * 2) / cols.length) * 1.5708));
      p.blob([...edge(a), ...edge(b).reverse()], { f: c, d: 3, w: 1.5, hatch: i === cols.length - 1 });
    });
  });
  p.put(whole, { w: 2.4 });
  return mouth;
}

function basket(p, x, mouth, y, w, c, rider) {
  for (const k of [-1, -0.35, 0.35, 1]) p.line([[x + k * w * 0.42, mouth + 2], [x + k * w * 0.5, y]], { w: 1.5 });
  if (rider) folk(p, x, y + rider.s * 42, rider);
  p.poly([[x - w / 2, y], [x + w / 2, y], [x + w * 0.42, y + w * 0.6], [x - w * 0.42, y + w * 0.6]], { f: c });
  for (let i = 1; i < 4; i++) p.line([[x - w * 0.46, y + i * w * 0.15], [x + w * 0.46, y + i * w * 0.15]], { w: 1.1, s: darker(c, 0.35) });
  for (let i = 1; i < 6; i++) p.line([[x - w / 2 + (i * w) / 6, y + 4], [x - w * 0.42 + (i * w * 0.84) / 6, y + w * 0.58]], { w: 1.1, s: darker(c, 0.35) });
  p.rect(x - w / 2 - 3, y - 4, w + 6, 8, { f: lighter(c, 0.15), r: 4 });
}

function farBalloons(p, on) {
  const far = (x, y, s, a, b) => p.at(x, y, { s }, () => {
    const m = envelope(p, 0, 0, 26, 28, [a, b, a, b]);
    for (const k of [-1, 1]) p.line([[k * 6, m], [k * 6, m + 8]], { w: 1.4 });
    p.rect(-8, m + 8, 16, 11, { f: '#a5673f', d: 1 });
  });
  if (!on('small')) far(212, 396, 0.86, '#f2c14e', '#5b8fa8');
  far(372, 372, 0.6, '#e98a7a', CREAM);
  far(448, 70, 0.7, '#8fbf6a', CREAM);
}

function greatBalloon(p, on) {
  const m = envelope(p, 300, 124, 108, 106, ['#d4513a', CREAM, '#f2b23c', CREAM, '#3f8f8a', CREAM, '#d4513a']);
  p.line([[196, 112], [300, 132], [404, 112]], { curve: true, w: 9 });
  p.line([[196, 112], [300, 132], [404, 112]], { curve: true, w: 5.6, s: '#f7d77a' });
  p.star(300, 130, 34, { f: on('panel') ? '#5f7fd0' : '#f2b23c' }, 8, 0.62);
  p.star(300, 130, 16, { f: CREAM, d: 0, w: 1.6 }, 8, 0.62);
  p.blob([[293, 268], [300, 252], [307, 268], [300, 273]], { f: '#ffcf5a', w: 1.3, d: 0 });
  basket(p, 300, m, 322, 72, '#b9804a', { sp: 'bear', s: 0.62, coat: '#3f6f9a', scarf: '#f2c14e', left: 'out', right: 'down' });
  if (on('telescope')) p.at(334, 308, { r: -0.35 }, () => {
    p.rect(-12, -5, 22, 10, { f: '#e3b04f' });
    p.rect(8, -7, 24, 14, { f: '#8b4a35' });
  });
  for (const [x, id] of [[268, 'sandbag'], [300], [332]]) {
    if (id && on(id)) continue;
    p.line([[x, 334], [x, 348]], { w: 1.6 });
    p.blob([[x - 4, 347], [x + 4, 347], [x + 11, 363], [x, 371], [x - 11, 363]], { f: '#e7d3a2' });
  }
}

function fishBalloon(p, on) {
  p.at(104, 188, { flip: on('fish') }, () => {
    p.poly([[50, -6], [86, -38], [76, -4], [88, 32], [50, 10]], { f: on('fin') ? '#5fb07a' : '#e5694f' });
    p.blob([[-76, 0], [-56, -34], [-10, -50], [38, -34], [64, 0], [38, 34], [-10, 48], [-56, 32]], { f: '#f2a23c' });
    p.poly([[-16, -48], [10, -72], [30, -36]], { f: '#e5894f' });
    for (const [a, b] of [[-8, -18], [14, -18], [2, 2], [26, 2], [-8, 22], [14, 22], [38, -14], [38, 18]]) p.line([[a - 9, b - 8], [a + 2, b], [a - 9, b + 8]], { curve: true, w: 2, s: '#b8642a' });
    p.ell(-46, -10, 13, 13, { f: '#fff8e0' });
    p.dot(-48, -9, 6);
    p.dot(-45, -12, 2.2, '#fff');
    p.line([[-74, 8], [-58, 14], [-46, 10]], { curve: true, w: 2.4 });
    if (on('patch')) {
      p.rect(6, -14, 24, 22, { f: '#7fc7c0', d: 1 });
      for (const k of [0, 1, 2]) {
        p.line([[10 + k * 8, -18], [10 + k * 8, -11]], { w: 1.4 });
        p.line([[10 + k * 8, 4], [10 + k * 8, 11]], { w: 1.4 });
      }
    }
  });
  basket(p, 100, 232, 288, 54, '#c98f5a', { sp: 'cat', s: 0.54, coat: '#c8483a', hat: 'beret', hatC: '#5b4a7a', left: 'up', right: 'down' });
  p.line([[118, 318], [132, 344], [128, 372]], { curve: true, w: 2 });
  if (!on('anchor')) {
    p.ell(128, 377, 5, 5, { s: '#4b5a68', w: 3 });
    p.line([[128, 382], [128, 410]], { w: 6, s: '#4b5a68' });
    p.line([[109, 395], [114, 409], [128, 416], [142, 409], [147, 395]], { curve: true, w: 6, s: '#4b5a68' });
  }
}

function moonBalloon(p, on) {
  for (const k of [-1, 0, 1]) p.line([[502 + k * 34, 176 + 60 - Math.abs(k) * 11], [502 + k * 22, 284]], { w: 1.6 });
  p.ell(502, 176, 62, 62, { f: '#f7e3a0' });
  for (const [a, b, r] of [[-34, -28, 8], [30, 36, 9], [-20, 44, 6]]) p.ell(502 + a, 176 + b, r, r * 0.8, { f: '#e8c87a', s: false, d: 0 });
  p.at(502, 176, { flip: on('moonface') }, () => {
    p.line([[-32, -10], [-21, -3], [-10, -10]], { curve: true, w: 3.4 });
    p.ell(20, -8, 7, 9, { f: '#2a1a22', d: 0 });
    p.dot(22, -12, 2.6, '#fff');
    p.blob([[-4, -4], [4, 10], [-6, 12]], { f: '#e8b870', d: 0, w: 1.6 });
    p.line([[-18, 24], [4, 31], [30, 15]], { curve: true, w: 3.4 });
    p.dot(38, 10, 8, 'rgba(226,96,84,.45)');
  });
  basket(p, 502, 270, 288, 54, on('basket') ? '#6f9fb8' : '#c9744a', { sp: 'rabbit', s: 0.5, coat: '#6a9a54', left: 'down', right: 'up' });
}

function redBalloon(p, on) {
  if (on('banner')) {
    p.line([[500, 408], [526, 402]], { w: 2.4 });
    p.poly([[524, 388], [576, 394], [560, 405], [576, 418], [524, 418]], { f: '#6fb08b' });
  }
  const m = envelope(p, 452, 418, 54, 54, ['#c8323c', '#d9484a', '#c8323c', '#d9484a', '#c8323c']);
  p.at(452, 408, { r: on('star') ? 0.63 : 0 }, () => p.star(0, 0, 26, { f: '#ffe39a', w: 1.8, d: 2 }));
  basket(p, 452, m, 508, 46, '#b9804a', { sp: 'fox', s: 0.46, coat: '#5b4a7a', hat: 'straw', hatC: on('hat') ? '#6fb5d0' : '#f2d36a', band: '#8b3f57', left: 'out', right: 'down' });
}

function birds(p, on) {
  p.at(212, 282, { flip: on('crow'), s: 1.05 }, () => {
    p.blob([[-6, 0], [-30, -24], [-44, -20], [-36, -8], [-26, 4], [-42, 8], [-24, 12], [4, 12], [18, 4], [12, -4]], { f: '#3b3350' });
    p.blob([[-4, 2], [4, -26], [16, -30], [10, -8]], { f: '#55496e', w: 1.4 });
    p.ell(18, 0, 9, 8, { f: '#3b3350' });
    p.poly([[26, -2], [40, 2], [26, 5]], { f: '#e3a23c', d: 0, w: 1.2 });
    p.dot(20, -2, 2, '#fff');
  });
  if (on('goose')) p.at(48, 440, { s: 1.1 }, () => {
    p.blob([[-26, 6], [-8, -10], [10, -8], [20, 2], [6, 14], [-14, 14]], { f: '#fdf6e8' });
    p.blob([[-8, -4], [-22, -32], [-4, -30], [10, -6]], { f: '#e6e0d8' });
    p.taper([[14, 2], [32, -6], [46, -4]], 9, 6, { f: '#fdf6e8' });
    p.ell(50, -4, 7, 6, { f: '#fdf6e8' });
    p.poly([[56, -6], [68, -2], [56, 0]], { f: '#f2a23c', d: 0, w: 1.2 });
    p.dot(51, -5, 1.8);
  });
}
