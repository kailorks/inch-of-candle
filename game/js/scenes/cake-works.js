// Lot: "The All-Week Cake". Nine mice, four tiers, and nobody has checked the width of the door.
import { lighter, darker, hash } from '../pen.js';
import { folk } from '../folk.js';
import { flower, jar, bunting } from '../props.js';

const PINK = '#f2a7b5';
const CREAM = '#fdf1dc';
const PLANK = '#c98f5a';

export default {
  id: 'cake-works',
  title: 'The All-Week Cake',
  by: 'Clementine Rusk',
  slips: [
    { id: 'topper', kind: 'taken', tier: 1, name: 'the swan on the top tier' },
    { id: 'bucket', kind: 'taken', tier: 2, name: 'the pail of icing on the rope' },
    { id: 'whisk', kind: 'taken', tier: 3, name: 'the whisk on the wall' },
    { id: 'strawberry', kind: 'taken', tier: 2, name: 'a strawberry on the second tier' },
    { id: 'lantern', kind: 'taken', tier: 1, name: "the foreman's plan" },
    { id: 'ant', kind: 'added', tier: 2, name: 'an ant with a crumb' },
    { id: 'bite', kind: 'added', tier: 1, name: 'a bite out of the cake' },
    { id: 'footprints', kind: 'added', tier: 2, name: 'footprints in the flour' },
    { id: 'macaron', kind: 'added', tier: 3, name: 'one macaron too many' },
    { id: 'bee', kind: 'added', tier: 2, name: 'a bee at the sugar roses' },
    { id: 'ribbon', kind: 'dyed', tier: 1, name: 'the bow on the third tier' },
    { id: 'rose', kind: 'dyed', tier: 2, name: 'the great sugar rose' },
    { id: 'overalls', kind: 'dyed', tier: 2, name: "the painter's overalls" },
    { id: 'tile', kind: 'dyed', tier: 3, name: 'a tile on the wall' },
    { id: 'mixer', kind: 'dyed', tier: 1, name: 'the mixing bowl' },
    { id: 'wheelbarrow', kind: 'turned', tier: 1, name: 'the barrow of cherries' },
    { id: 'ladder', kind: 'turned', tier: 2, name: 'the lean of the ladder' },
    { id: 'pipingbag', kind: 'turned', tier: 2, name: 'the mouse with the piping bag' },
    { id: 'scales', kind: 'turned', tier: 3, name: 'the tip of the scales' },
    { id: 'wheel', kind: 'turned', tier: 3, name: 'the hands of the kitchen clock' },
  ],
  draw(p, on) {
    kitchen(p, on);
    window_(p);
    dresser(p, on);
    crane(p, on);
    cake(p, on);
    scaffold(p, on);
    builders(p, on);
    floor(p, on);
  },
};

function kitchen(p, on) {
  p.wash(0, 0, 600, 640, [[0, '#a9d3cf'], [0.6, '#bfe0d6'], [1, '#d8e8d4']]);
  for (let r = 0; r < 7; r++) for (let c = 0; c < 16; c++) {
    const [x, y] = [c * 40 - 12 + (r % 2) * 20, 268 + r * 34];
    const odd = r === 2 && c === 14 && on('tile');
    const feature = r === 2 && c === 14;
    p.rect(x, y, 39, 33, { f: odd ? '#e58a5a' : feature ? '#5f9fb5' : hash(r, c, 3) > 0.82 ? '#9fcac8' : '#e9f2e4', w: 1, s: '#86aaa6', d: 1.5, hatch: false });
    if (feature) p.star(x + 19, y + 16, 9, { f: '#fdf6e4', s: false }, 4, 0.5);
  }
  p.rect(-5, 258, 610, 11, { f: '#5f9f9a', d: 3, hatch: false });
  for (let x = 8; x < 600; x += 42) p.line([[x, 0], [x, 256]], { s: '#97c5c1', w: 2 });
  p.rect(-5, 500, 610, 150, { f: '#e8cfa6', d: 0 });
  for (let r = 0; r < 5; r++) for (let c = -1; c < 10; c++) if ((r + c) % 2) {
    const [y0, y1] = [500 + r * 24 + r * r * 1.6, 500 + (r + 1) * 24 + (r + 1) * (r + 1) * 1.6];
    const X = (k, y) => 300 + (k * 66 - 300) * (1 + (y - 500) / 420);
    p.poly([[X(c, y0), y0], [X(c + 1, y0), y0], [X(c + 1, y1), y1], [X(c, y1), y1]], { f: '#d98f76', s: false, d: 0 });
  }
  p.line([[-5, 500], [605, 500]], { w: 2.2 });
  bunting(p, -10, 16, 610, 16, 15, ['#e0627a', CREAM, '#5f9f9a', '#f2c14e'], 26);
}

function window_(p) {
  p.rect(26, 78, 116, 132, { f: '#f5e3c0' });
  p.rect(35, 87, 98, 114, { f: '#a8dcf0', d: 0 });
  p.clip(p.roundPath(35, 87, 98, 114, 0), () => {
    p.wash(35, 87, 98, 114, [[0, '#8fd0ee'], [1, '#e2f5e6']]);
    for (const [x, y, r] of [[60, 112, 12], [72, 108, 15], [86, 114, 11]]) p.ell(x, y, r, r * 0.7, { f: '#fff', s: false, d: 0 });
    p.blob([[20, 210], [40, 170], [84, 160], [140, 178], [150, 210]], { f: '#8fbf6a' });
    p.rect(98, 152, 17, 20, { f: '#f5ead0', w: 1.2, d: 1 });
    p.poly([[94, 153], [119, 153], [106, 139]], { f: '#c8483a', w: 1.2, d: 1 });
  });
  p.line([[84, 87], [84, 201]], { w: 6, s: '#2a1a22' });
  p.line([[84, 87], [84, 201]], { w: 3, s: '#f5e3c0' });
  p.line([[35, 144], [133, 144]], { w: 6, s: '#2a1a22' });
  p.line([[35, 144], [133, 144]], { w: 3, s: '#f5e3c0' });
  for (const k of [0, 1]) p.blob([[26 + k * 116, 76], [k ? 106 : 62, 78], [k ? 112 : 56, 130], [k ? 138 : 30, 166], [k ? 146 : 22, 160]], { f: '#e0627a' });
  p.rect(18, 70, 132, 10, { f: PLANK });
}

function dresser(p, on) {
  // shelf of jars, tools on hooks, clock, and a pair of scales
  p.rect(454, 150, 142, 10, { f: PLANK });
  jar(p, 474, 150, 26, 42, '#f2a7b5', { label: true, lid: '#e0627a' });
  jar(p, 504, 150, 22, 34, '#8a5a3c', { lid: '#5f9f9a' });
  jar(p, 532, 150, 24, 46, '#f7d978', { label: true, lid: '#e0627a' });
  jar(p, 564, 150, 28, 38, '#b5d98a', { lid: '#5f9f9a' });
  p.ell(478, 74, 22, 22, { f: '#e0627a' });
  p.ell(478, 74, 17, 17, { f: CREAM, d: 1, w: 1.3 });
  for (let i = 0; i < 12; i++) p.dot(478 + Math.cos(i * 0.5236) * 13, 74 + Math.sin(i * 0.5236) * 13, 1.2);
  p.line(on('wheel') ? [[478, 74], [467, 79]] : [[478, 74], [485, 65]], { w: 3 });
  p.line(on('wheel') ? [[478, 74], [478, 87]] : [[478, 74], [478, 60]], { w: 2 });
  p.line([[456, 178], [598, 178]], { w: 3.4, s: '#7a6a72' });
  if (!on('whisk')) p.at(512, 178, {}, () => {
    p.line([[0, 0], [0, 22]], { w: 5.5, s: '#2a1a22' });
    p.line([[0, 0], [0, 22]], { w: 3, s: '#b5703c' });
    for (const k of [3, 7]) p.ell(0, 37, k, 16, { w: 1.5, s: '#6a7a82' });
  });
  p.at(538, 178, {}, () => {
    p.line([[0, 0], [0, 26]], { w: 6, s: '#2a1a22' });
    p.line([[0, 0], [0, 26]], { w: 3.4, s: '#e0627a' });
    p.rect(-9, 24, 18, 26, { f: '#f5ead0', r: 4 });
  });
  p.at(574, 178, {}, () => {
    p.line([[0, 0], [0, 18]], { w: 4 });
    p.ell(0, 32, 18, 17, { f: '#6f7f88' });
    p.ell(0, 32, 12, 11, { f: '#56646c', w: 1.1, d: 0 });
  });
  // scales
  p.rect(512, 296, 84, 12, { f: PLANK });
  p.at(554, 296, {}, () => {
    const t = on('scales') ? -8 : 8;
    p.poly([[-14, 0], [-5, -10], [5, -10], [14, 0]], { f: '#e0a43f' });
    p.line([[0, -10], [0, -42]], { w: 5 });
    p.line([[-28, -42 - t], [28, -42 + t]], { w: 4.4, s: '#b5702c' });
    for (const k of [-1, 1]) {
      const y = -42 + k * t;
      p.line([[k * 28 - 10, y + 16], [k * 28, y], [k * 28 + 10, y + 16]], { w: 1.2 });
      p.blob([[k * 28 - 13, y + 16], [k * 28 + 13, y + 16], [k * 28 + 6, y + 23], [k * 28 - 6, y + 23]], { f: '#f2c14e', d: 1 });
    }
    p.ell(28, -42 + t + 11, 6, 6, { f: '#c8483a', d: 1 });
  });
}

function crane(p, on) {
  // a rope and pulley from the ceiling, hauling icing up the left-hand side
  p.rect(176, -6, 12, 54, { f: PLANK });
  p.ell(182, 56, 14, 14, { f: '#6f7f88' });
  p.ell(182, 56, 5, 5, { f: CREAM, d: 0 });
  p.line([[170, 58], [170, 226]], { w: 2.4, s: '#8a6038' });
  p.line([[194, 58], [194, 400]], { w: 2.4, s: '#8a6038' });
  if (!on('bucket')) p.at(170, 228, {}, () => {
    p.line([[-13, 12], [0, -4], [13, 12]], { curve: true, w: 2 });
    p.poly([[-16, 12], [16, 12], [12, 38], [-12, 38]], { f: '#7fa8b8' });
    p.blob([[-16, 12], [-9, 2], [2, 5], [9, 0], [16, 12], [8, 18], [2, 14], [-5, 20]], { f: PINK });
  });
}

/** One tier of cake: a drum with dripping icing. */
function tier(p, y, rx, h, body, icing, drips) {
  const ry = rx * 0.2;
  const side = p.curvePath([[300 - rx, y], [300 - rx, y + h], [300 - rx * 0.6, y + h + ry * 0.8], [300, y + h + ry], [300 + rx * 0.6, y + h + ry * 0.8], [300 + rx, y + h], [300 + rx, y]]);
  p.put(side, { f: body, d: 9, hatch: true, box: [300 - rx, y, rx * 2, h + ry] }, 60);
  const edge = [[300 - rx - 3, y - 2]];
  const n = drips;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const x = 300 - rx + t * rx * 2;
    const base = y + Math.sin(t * Math.PI) * ry;
    const len = 8 + hash(i, rx, 2) * h * 0.34;
    edge.push([x - rx / n * 0.42, base + len * 0.75], [x, base + len], [x + rx / n * 0.42, base + len * 0.75]);
    if (i < n) edge.push([x + rx / n, y + Math.sin((t + 0.5 / n) * Math.PI) * ry + 3]);
  }
  edge.push([300 + rx + 3, y - 2], [300 + rx * 0.7, y - ry * 0.72], [300, y - ry], [300 - rx * 0.7, y - ry * 0.72]);
  p.blob(edge, { f: icing, d: 4, hatch: false });
}

function cake(p, on) {
  // the board
  p.ell(300, 548, 214, 34, { f: '#f5ead0' });
  p.ell(300, 543, 206, 31, { f: '#fffaf0', d: 2 });
  p.glow(300, 320, 260, '#fff4d8', 0.5);
  tier(p, 444, 168, 88, PINK, CREAM, 13);
  for (let i = 0; i < 9; i++) {
    const t = -1 + i / 4;
    if (i === 4) continue;
    flower(p, 300 + t * 146, 516 + Math.sqrt(1 - Math.min(1, t * t)) * 26, 11, i % 2 ? '#fdf6e4' : '#f7d978', { eye: '#e0627a' });
  }
  tier(p, 346, 132, 80, CREAM, '#f0798f', 11);
  // the ribbon round the third tier
  const band = '#4fa59b';
  const bow = on('ribbon') ? '#8a6fc0' : band;
  p.blob([[169, 400], [230, 416], [300, 421], [370, 416], [431, 400], [431, 417], [370, 434], [300, 439], [230, 434], [169, 417]], { f: band, d: 3 });
  for (const k of [-1, 1]) {
    p.blob([[300, 428], [300 + k * 26, 408], [300 + k * 34, 422], [300 + k * 24, 442]], { f: bow });
    p.poly([[300 + k * 4, 432], [300 + k * 22, 462], [300 + k * 9, 462]], { f: bow });
  }
  p.ell(300, 428, 8, 9, { f: lighter(bow, 0.25) });
  tier(p, 256, 98, 72, '#f7d978', CREAM, 9);
  // strawberries on the second tier's ledge
  [[222, 328], [252, 340], [348, 340], [378, 328]].forEach(([x, y], i) => {
    if (i === 2 && on('strawberry')) return;
    p.blob([[x - 11, y - 8], [x, y - 13], [x + 11, y - 8], [x + 5, y + 7], [x, y + 11], [x - 5, y + 7]], { f: '#e0343f' });
    for (const [a, b] of [[-4, -3], [4, -3], [0, 3]]) p.dot(x + a, y + b, 1.1, '#ffe39a');
    p.star(x, y - 11, 7, { f: '#6fa84a', w: 1.1 }, 5, 0.4);
  });
  if (on('macaron')) p.at(318, 342, { r: -0.1 }, () => {
    p.rect(-13, -10, 26, 8, { f: '#a98ad0', r: 4 });
    p.rect(-12, -3, 24, 4, { f: CREAM, d: 0, w: 1.1 });
    p.rect(-13, 0, 26, 8, { f: '#a98ad0', r: 4 });
  });
  tier(p, 186, 64, 56, '#9fd0c4', '#f0798f', 7);
  const rose = on('rose') ? '#f2a03c' : '#d83a5c';
  p.at(300, 282, {}, () => {
    for (let i = 0; i < 7; i++) p.ell(Math.cos(i * 0.898) * 15, Math.sin(i * 0.898) * 14, 11, 10, { f: rose, d: 2, hatch: false });
    p.ell(0, 0, 12, 12, { f: lighter(rose, 0.15) });
    p.line([[-6, 2], [0, -6], [6, 0], [1, 5], [-2, 1]], { curve: true, w: 1.6 });
    for (const k of [-1, 1]) p.blob([[k * 22, 8], [k * 34, 0], [k * 44, 10], [k * 32, 16]], { f: '#6fa84a' });
  });
  if (!on('topper')) p.at(300, 172, { s: 1.06 }, () => {
    p.blob([[-30, 2], [-38, -14], [-20, -12], [0, -20], [20, -10], [22, 4], [0, 10]], { f: '#fffdf4' });
    p.tube([[14, -4], [26, -22], [14, -38], [24, -50]], 8, '#fffdf4');
    p.ell(25, -50, 8, 7, { f: '#fffdf4' });
    p.poly([[32, -52], [44, -47], [32, -45]], { f: '#f2a03c', d: 0 });
    p.dot(27, -52, 1.8);
    p.blob([[-28, -8], [-8, -18], [8, -8], [-8, 0]], { f: '#efe9dc', d: 1 });
    p.poly([[19, -57], [21, -68], [26, -61], [32, -67], [32, -56]], { f: '#f2c14e', d: 0, w: 1.3 });
  });
  if (on('bite')) {
    p.blob([[474, 452], [452, 446], [444, 462], [430, 466], [434, 484], [426, 498], [444, 508], [450, 520], [474, 518]], { f: '#b0564a', d: 3 });
    p.blob([[476, 456], [458, 452], [452, 466], [440, 472], [444, 486], [438, 498], [452, 504], [458, 512], [476, 510]], { f: '#d9ece4', s: false, d: 0 });
  }
  if (on('bee')) p.at(228, 294, { r: -0.2 }, () => {
    for (const k of [-4, 5]) p.ell(k, -11, 6, 8, { f: '#eef7fb', w: 1.1, d: 0 });
    p.ell(0, 0, 12, 8.5, { f: '#f7c93c' });
    for (const k of [-4, 2]) p.line([[k, -7], [k, 7]], { w: 3 });
    p.dot(8, -2, 1.7);
  });
}

function scaffold(p, on) {
  // poles and planks on the right, a ladder on the left
  for (const x of [452, 500]) p.tube([[x, 550], [x, 232]], 6, PLANK, { straight: true });
  for (const y of [246, 366, 470]) p.rect(404 + (y > 300 ? 28 : 0) + (y > 400 ? 34 : 0), y, 120 - (y > 300 ? 20 : 0) - (y > 400 ? 34 : 0), 8, { f: PLANK });
  p.line([[452, 254], [500, 364]], { w: 3, s: '#8a6038' });
  p.line([[500, 376], [452, 468]], { w: 3, s: '#8a6038' });
  p.at(112, 424, { flip: on('ladder') }, () => {
    const t = (k) => [[-30 + k * 24, 116], [6 + k * 24, -48]];
    for (const k of [0, 1]) p.tube(t(k), 5, '#e0a860', { straight: true });
    for (let i = 1; i < 8; i++) p.line([[-30 + i * 4.6, 116 - i * 21], [-6 + i * 4.6, 116 - i * 21]], { w: 4, s: '#8a5a30' });
  });
}

function builders(p, on) {
  // foreman on the top plank with the plan
  folk(p, 474, 246, { sp: 'mouse', s: 0.82, coat: '#e0a43f', hat: 'cap', hatC: '#4fa59b', left: 'hold', specs: '#4a3038' });
  if (!on('lantern')) p.at(448, 208, { r: -0.12 }, () => {
    p.rect(-24, -20, 42, 34, { f: '#4f86b5' });
    p.rect(-16, -2, 26, 10, { s: '#e6f3fa', w: 1.4 });
    p.rect(-10, -12, 14, 10, { s: '#e6f3fa', w: 1.4 });
  });
  // painter on the middle plank
  folk(p, 470, 366, { sp: 'mouse', s: 0.82, coat: on('overalls') ? '#7fb557' : '#5f7fc0', left: 'out', right: 'down', hat: 'beret', hatC: '#e0627a', holdL: (q, x, y) => {
    q.line([[x + 4, y + 5], [x - 20, y - 12]], { w: 4, s: '#b5703c' });
    q.blob([[x - 18, y - 16], [x - 32, y - 20], [x - 28, y - 8], [x - 16, y - 8]], { f: '#f0798f' });
  } });
  // one on the bottom plank, eating the materials
  folk(p, 482, 470, { sp: 'mouse', s: 0.7, coat: '#c8483a', right: 'up', left: 'down', hold: (q, x, y) => q.ell(x, y - 8, 9, 9, { f: '#e0343f' }) });
  // the piping bag, on the cake board
  p.at(150, 540, { flip: on('pipingbag') }, () => folk(p, 0, 0, { sp: 'mouse', s: 0.98, coat: '#9a6ab0', apron: CREAM, hat: 'cook', right: 'out', left: 'down', hold: (q, x, y) => {
    q.poly([[x - 12, y - 16], [x - 10, y + 12], [x + 24, y + 2]], { f: '#fdf6e4' });
    q.poly([[x + 22, y - 2], [x + 32, y + 1], [x + 22, y + 5]], { f: '#9fb0b8', d: 0 });
    q.line([[x - 12, y - 16], [x - 20, y - 22]], { w: 3 });
  } }));
  // one riding the rope
  folk(p, 194, 404, { sp: 'mouse', s: 0.66, coat: '#4fa59b', left: 'up', right: 'up', scarf: '#f2c14e' });
}

function floor(p, on) {
  // mixing bowl
  const bowl = on('mixer') ? '#e0a43f' : '#5f8fb5';
  p.at(62, 592, {}, () => {
    p.blob([[-42, -26], [42, -26], [34, 8], [16, 24], [-16, 24], [-34, 8]], { f: bowl });
    p.ell(0, -26, 43, 11, { f: lighter(bowl, 0.25) });
    p.ell(0, -25, 35, 8, { f: '#f7dfa8', d: 1 });
    p.line([[8, -26], [30, -66]], { w: 8, s: '#2a1a22' });
    p.line([[8, -26], [30, -66]], { w: 4.6, s: '#d99a55' });
    p.line([[-34, -8], [0, 0], [34, -8]], { curve: true, s: CREAM, w: 4 });
  });
  // flour sack
  p.blob([[548, 560], [544, 520], [556, 498], [590, 500], [602, 530], [600, 566], [570, 572]], { f: '#f5ead0' });
  p.line([[554, 508], [572, 514], [592, 508]], { curve: true, w: 3.4, s: '#c8483a' });
  p.text('FLOUR', 573, 542, 14, { f: '#8a4a3a' });
  // a barrow of cherries
  p.at(420, 606, { flip: on('wheelbarrow') }, () => {
    for (const [x, y] of [[-24, -30], [-8, -35], [8, -34], [24, -29], [-15, -24], [0, -26], [16, -24]]) {
      p.ell(x, y, 10, 10, { f: '#d8304a', d: 2, hatch: false });
      p.dot(x - 3, y - 4, 2, '#ffd0d4');
    }
    p.poly([[-42, -22], [40, -22], [26, 6], [-26, 6]], { f: '#4fa59b' });
    p.line([[26, 2], [68, -12]], { w: 7, s: '#2a1a22' });
    p.line([[26, 2], [68, -12]], { w: 4, s: PLANK });
    p.line([[22, 6], [30, 24]], { w: 5 });
    p.ell(-28, 14, 13, 13, { f: '#e0a43f' });
    p.dot(-28, 14, 3);
  });
  // spilt flour, and whoever walked through it
  p.blob([[488, 612], [520, 596], [566, 594], [604, 606], [604, 630], [540, 634]], { f: '#fffaf0', s: '#cdb99a', w: 1.2, d: 0 });
  if (on('footprints')) for (const [x, y] of [[512, 616], [530, 606], [550, 617], [570, 606]]) {
    p.ell(x, y, 5, 3.6, { f: '#b98a78', s: false, d: 0 });
    for (const k of [-4, 0, 4]) p.dot(x + k, y - 6, 1.6, '#b98a78');
  }
  if (on('ant')) p.at(272, 606, {}, () => {
    for (const k of [-8, 0, 8]) for (const j of [-1, 1]) p.line([[k, 0], [k + 3, 7 * j + 3]], { w: 1.5 });
    for (const [x, r] of [[-12, 8], [0, 5.5], [11, 6.5]]) p.ell(x, 0, r, r * 0.8, { f: '#5a3038', d: 1 });
    p.line([[14, -4], [20, -11]], { w: 1.4 });
    p.poly([[-12, -8], [2, -24], [18, -10], [4, -6]], { f: '#f7d978' });
  });
}
