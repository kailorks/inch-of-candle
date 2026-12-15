// Lot: "Wet Day, Puddle Lane". It has rained since Tuesday and the market has decided not to mind.
import { lighter, darker, hash } from '../pen.js';
import { folk } from '../folk.js';
import { lantern, flower, pot } from '../props.js';

export default {
  id: 'rain-market',
  title: 'Wet Day, Puddle Lane',
  by: 'Wilhelmina Drizzle',
  slips: [
    { id: 'weathercock', kind: 'taken', tier: 1, name: 'the weathercock' },
    { id: 'boat', kind: 'taken', tier: 1, name: 'the paper boat in the puddle' },
    { id: 'cheese', kind: 'taken', tier: 2, name: 'a cheese on the stall' },
    { id: 'lamp', kind: 'taken', tier: 2, name: 'the lamp over the bookshop' },
    { id: 'button', kind: 'taken', tier: 3, name: "the pattern on the hedgehog's umbrella" },
    { id: 'duck', kind: 'added', tier: 1, name: 'a duckling in the lane' },
    { id: 'cat', kind: 'added', tier: 2, name: 'a cat at the upstairs window' },
    { id: 'kite', kind: 'added', tier: 1, name: 'a kite caught on the chimney' },
    { id: 'loaf', kind: 'added', tier: 2, name: 'a loaf in the basket' },
    { id: 'drain', kind: 'added', tier: 3, name: 'a fish in the gutter spout' },
    { id: 'umbrella', kind: 'dyed', tier: 1, name: "the toad's umbrella" },
    { id: 'door', kind: 'dyed', tier: 2, name: 'the bookshop door' },
    { id: 'boots', kind: 'dyed', tier: 3, name: "the fox's boots" },
    { id: 'awning', kind: 'dyed', tier: 2, name: 'a stripe on the cheese awning' },
    { id: 'tulips', kind: 'dyed', tier: 2, name: 'the bucket of tulips' },
    { id: 'sign', kind: 'turned', tier: 2, name: 'the teapot sign' },
    { id: 'snail', kind: 'turned', tier: 1, name: 'the snail' },
    { id: 'bicycle', kind: 'turned', tier: 1, name: 'the bicycle' },
    { id: 'badger', kind: 'turned', tier: 3, name: 'the way the rabbit is walking' },
    { id: 'shutter', kind: 'turned', tier: 3, name: 'the heart in the shutter' },
  ],
  draw(p, on) {
    sky(p);
    street(p, on);
    bookshop(p, on);
    teahouse(p, on);
    lane(p);
    cheeseStall(p, on);
    flowerStall(p, on);
    walkers(p, on);
    puddles(p, on);
    rain(p);
  },
};

function sky(p) {
  p.wash(0, 0, 600, 640, [[0, '#7a86b0'], [0.35, '#a9b3cf'], [0.6, '#d9cfd6'], [1, '#8f8fae']]);
  for (const [x, y, s] of [[110, 44, 1.2], [300, 30, 1.5], [490, 50, 1.2], [400, 92, 0.8], [210, 88, 0.8]]) p.at(x, y, { s }, () => p.blob([[-62, 10], [-50, -8], [-26, -10], [-12, -26], [14, -24], [26, -10], [50, -10], [62, 8], [24, 16], [-24, 16]], { f: '#97a0c2', s: '#6d779f', w: 1.6, hatch: false }));
}

function house(p, x, y, w, h, wall, roof) {
  p.poly([[x - 10, y], [x + w / 2, y - 62], [x + w + 10, y]], { f: roof });
  p.rect(x, y, w, h, { f: wall, d: 7 });
}

function street(p, on) {
  // the far end of the lane, with the clock tower the pigeons own
  for (const [x, y, w, c, r] of [[212, 230, 60, '#b7a2b8', '#7f6a92'], [330, 238, 62, '#a9aec4', '#6f6f98']]) {
    house(p, x, y, w, 190, c, r);
    for (let i = 0; i < 4; i++) p.rect(x + 10 + (i % 2) * 26, y + 18 + (i >> 1) * 44, 14, 20, { f: i === 1 ? '#ffd98a' : '#6d779f', w: 1.2, d: 1 });
  }
  p.rect(274, 152, 54, 270, { f: '#c9b4ae', d: 6 });
  p.poly([[266, 154], [301, 84], [336, 154]], { f: '#5f6f98' });
  p.ell(301, 190, 18, 18, { f: '#f7ecd0' });
  for (let i = 0; i < 12; i++) p.dot(301 + Math.cos(i * 0.5236) * 14, 190 + Math.sin(i * 0.5236) * 14, 1.2);
  p.line([[301, 190], [301, 178]], { w: 2 });
  p.line([[301, 190], [310, 194]], { w: 2.8 });
  if (!on('weathercock')) p.at(301, 84, {}, () => {
    p.line([[0, 4], [0, -26]], { w: 2.4 });
    p.line([[-13, -10], [13, -10]], { w: 2 });
    p.blob([[-20, -30], [-14, -46], [-6, -36], [6, -38], [10, -50], [17, -44], [14, -30], [2, -23], [-10, -24]], { f: '#e0a43f' });
    p.poly([[9, -50], [14, -57], [17, -46]], { f: '#c8403a', d: 0, w: 1.2 });
  });
}

function windowAt(p, x, y, w, h, lit = true) {
  p.rect(x, y, w, h, { f: '#f5e6c8', d: 1 });
  p.rect(x + 4, y + 4, w - 8, h - 8, { f: lit ? '#ffd27a' : '#6d779f', d: 0, w: 1.3 });
  p.line([[x + w / 2, y + 4], [x + w / 2, y + h - 4]], { w: 1.8 });
  p.line([[x + 4, y + h / 2], [x + w - 4, y + h / 2]], { w: 1.8 });
}

function bookshop(p, on) {
  p.poly([[-20, 154], [70, 70], [206, 166], [206, 178], [-20, 178]], { f: '#8b4f5f' });
  for (let r = 0; r < 4; r++) for (let i = 0; i < 12; i++) {
    const [x, y] = [-14 + i * 20 + (r % 2) * 10, 106 + r * 18];
    if (y > 70 + Math.abs(x + 8 - 70) * 0.72 + 10 && x < 186) p.line([[x, y], [x + 8, y + 7], [x + 16, y]], { curve: true, w: 1.6, s: '#693845' });
  }
  p.rect(120, 78, 24, 46, { f: '#a5605a' });
  p.rect(116, 72, 32, 9, { f: '#c98a78' });
  if (on('kite')) {
    p.line([[144, 84], [160, 92], [168, 108], [180, 112]], { curve: true, w: 1.5, s: '#c8403a' });
    p.poly([[150, 48], [174, 62], [158, 90], [138, 70]], { f: '#f2c14e' });
    p.line([[150, 48], [158, 90]], { w: 1.5 });
    p.line([[138, 70], [174, 62]], { w: 1.5 });
    for (const [x, y] of [[165, 103], [180, 112]]) p.poly([[x - 6, y - 4], [x + 6, y + 4], [x + 6, y - 4], [x - 6, y + 4]], { f: '#5fa8a0', d: 0, w: 1.1 });
  }
  p.rect(-5, 174, 200, 270, { f: '#e2b48a', d: 8 });
  for (const [x, y] of [[10, 200], [160, 226], [90, 198], [14, 284], [170, 190]]) {
    p.rect(x, y, 20, 9, { f: '#c98f6a', w: 1.1, d: 0 });
    p.rect(x + 12, y + 10, 20, 9, { f: '#c98f6a', w: 1.1, d: 0 });
  }
  windowAt(p, 34, 214, 46, 54);
  windowAt(p, 116, 214, 46, 54, !on('cat'));
  if (on('cat')) {
    p.rect(120, 218, 38, 46, { f: '#ffd27a', d: 0, w: 1.3 });
    for (const k of [-1, 1]) p.poly([[139 + k * 14, 240], [139 + k * 13, 225], [139 + k * 3, 234]], { f: '#3a3040', d: 0 });
    p.ell(139, 246, 15, 13, { f: '#3a3040', d: 0 });
    for (const k of [-1, 1]) p.ell(139 + k * 6, 244, 3.4, 3.8, { f: '#b8e05a', d: 0, w: 0.8 });
    p.blob([[122, 264], [128, 254], [150, 254], [156, 264]], { f: '#3a3040', d: 0 });
  }
  p.rect(30, 268, 54, 12, { f: '#8b5a3c' });
  for (const x of [38, 50, 62, 74]) flower(p, x, 264, 7, ['#e0627a', '#fff3d0'][(x / 12 | 0) % 2]);
  // shopfront
  p.rect(-5, 298, 190, 26, { f: '#3f5f7a' });
  p.text('SECOND-HAND BOOKS', 92, 312, 15, { f: '#fbe9c4' });
  p.rect(6, 330, 104, 84, { f: '#f5e6c8' });
  p.rect(12, 336, 92, 72, { f: '#ffdf9a', d: 0, w: 1.3 });
  for (let i = 0; i < 11; i++) p.rect(16 + i * 8, 372 - hash(i, 3) * 12, 8, 34 + hash(i, 3) * 12, { f: ['#b5473c', '#2f6f73', '#d9a441', '#5b4a7a', '#7a9a52'][Math.floor(hash(i, 8) * 5)], w: 1.1, d: 1, hatch: false });
  p.rect(22, 342, 30, 18, { f: '#c8483a', d: 1 });
  p.rect(60, 344, 34, 14, { f: '#5fa8a0', d: 1 });
  const door = on('door') ? '#7a9a3f' : '#c8483a';
  p.rect(124, 336, 50, 104, { f: door });
  p.rect(132, 344, 34, 34, { f: '#ffdf9a', d: 0, w: 1.3 });
  p.rect(132, 386, 34, 42, { f: darker(door, 0.12), d: 1 });
  p.ell(168, 394, 3.4, 3.4, { f: '#f2c14e', d: 0 });
  if (!on('lamp')) {
    p.line([[190, 300], [212, 296], [212, 306]], { w: 3 });
    lantern(p, 212, 312, { s: 1, c: '#3f5f7a', glow: 60 });
  }
}

function teahouse(p, on) {
  p.poly([[392, 168], [520, 78], [620, 150], [620, 180], [392, 180]], { f: '#5f7a6a' });
  p.rect(404, 176, 210, 268, { f: '#c3cfb4', d: 8 });
  for (const x of [404, 470, 540]) p.rect(x, 176, 9, 268, { f: '#7a5a48', d: 1 });
  p.rect(404, 286, 210, 9, { f: '#7a5a48', d: 1 });
  windowAt(p, 424, 206, 36, 58);
  windowAt(p, 492, 206, 36, 58);
  // a shutter with a heart cut in it
  p.rect(556, 200, 34, 70, { f: '#c8605a' });
  p.at(573, 232, { r: on('shutter') ? Math.PI : 0 }, () => p.blob([[0, 12], [-12, -2], [-9, -11], [0, -6], [9, -11], [12, -2]], { f: '#fbe9c4', d: 0, w: 1.3 }));
  // gutter and spout
  p.tube([[396, 180], [396, 280], [384, 296]], 8, '#8fa4b0');
  p.line([[382, 300], [378, 330], [380, 372]], { curve: true, s: '#d6ecf6', w: 4 });
  if (on('drain')) p.at(377, 384, { r: 1.5 }, () => {
    p.poly([[-12, 0], [-22, -8], [-22, 8]], { f: '#f29a2e', d: 0 });
    p.ell(0, 0, 13, 8, { f: '#f29a2e' });
    p.dot(7, -2, 1.8);
  });
  // hanging sign
  p.line([[404, 312], [360, 312]], { w: 4 });
  p.line([[370, 312], [370, 322]], { w: 1.8 });
  p.line([[394, 312], [394, 322]], { w: 1.8 });
  // door and window of the tea-house
  p.rect(424, 306, 92, 80, { f: '#f5e6c8' });
  p.rect(430, 312, 80, 68, { f: '#ffdf9a', d: 0, w: 1.3 });
  p.rect(440, 352, 60, 5, { f: '#8b5a3c', d: 0 });
  for (const [x, c] of [[450, '#c8483a'], [470, '#5fa8a0'], [490, '#8b3f87']]) p.blob([[x - 8, 340], [x + 8, 340], [x + 5, 352], [x - 5, 352]], { f: c, d: 1 });
  signTeapot(p, on);
}

function signTeapot(p, on) {
  p.at(382, 340, { flip: on('sign'), s: 0.8 }, () => {
    p.ell(0, 0, 34, 24, { f: '#3f5f4f' });
    p.ell(0, 0, 28, 19, { s: '#e0a43f', w: 2 });
    p.blob([[-13, -2], [-9, -11], [9, -11], [13, -2], [9, 10], [-9, 10]], { f: '#fbe9c4', d: 1 });
    p.line([[12, -2], [22, -10]], { w: 4, s: '#fbe9c4' });
    p.line([[-12, -5], [-20, -3], [-12, 5]], { curve: true, w: 2.6, s: '#fbe9c4' });
    p.dot(0, -13, 2.6, '#fbe9c4');
  });
}

function lane(p) {
  p.poly([[-10, 440], [210, 420], [400, 420], [610, 440], [610, 650], [-10, 650]], { f: '#8a86a6', d: 0 });
  p.ctx.save();
  p.ctx.clip(p.polyPath([[-10, 441], [210, 421], [400, 421], [610, 441], [610, 650], [-10, 650]]));
  for (let r = 0; r < 11; r++) for (let c = -1; c < 22; c++) {
    const y = 426 + r * 11 + r * r * 1.1;
    const w = 21 + r * 2.8;
    const x = 300 + (c - 10) * w + (r % 2) * w * 0.5;
    p.rect(x, y, w - 3, 9 + r * 2.1, { f: ['#9b97b6', '#a6a2be', '#918dae', '#b0a9c0'][Math.floor(hash(r, c, 2) * 4)], r: 4, s: '#6b6790', w: 1.1, d: 1.6, hatch: false });
  }
  p.ctx.restore();
  for (const [x, y, w] of [[70, 470, 70], [470, 470, 80], [300, 440, 60]]) p.glow(x, y, w, '#ffd98a', 0.35);
}

function awning(p, x, y, w, h, n, a, b, odd = -1, oddC = a) {
  const k = w / n;
  for (let i = 0; i < n; i++) p.poly([[x + 10 + i * (k - 20 / n), y], [x + 10 + (i + 1) * (k - 20 / n), y], [x + (i + 1) * k, y + h], [x + i * k, y + h]], { f: i === odd ? oddC : i % 2 ? b : a, w: 1.5, d: 4, hatch: false });
  for (let i = 0; i < n; i++) p.blob([[x + i * k, y + h], [x + (i + 1) * k, y + h], [x + (i + 0.9) * k, y + h + 8], [x + (i + 0.5) * k, y + h + 12], [x + (i + 0.1) * k, y + h + 8]], { f: i === odd ? oddC : i % 2 ? b : a, w: 1.4, d: 2, hatch: false });
}

function cheeseStall(p, on) {
  for (const x of [20, 178]) p.rect(x, 440, 7, 104, { f: '#8b5a3c', d: 2 });
  folk(p, 70, 530, { sp: 'badger', s: 0.86, coat: '#f5e6c8', apron: '#5fa8a0', left: 'down', right: 'out', hat: 'cap', hatC: '#c8483a' });
  awning(p, 4, 408, 200, 36, 9, '#f2c14e', '#fff3d6', 4, on('awning') ? '#e0627a' : '#f2c14e');
  p.rect(12, 506, 184, 14, { f: '#c98f5a' });
  p.rect(18, 518, 172, 34, { f: '#a56a3f' });
  p.text('CHEESE', 104, 536, 18, { f: '#fbe9c4' });
  const wheel = (x, y, r, c) => {
    p.rect(x - r, y - 14, r * 2, 14, { f: c, r: 4 });
    p.ell(x, y - 14, r, r * 0.32, { f: lighter(c, 0.35), d: 1 });
  };
  wheel(112, 506, 19, '#f2b23c');
  if (!on('cheese')) p.at(148, 506, {}, () => {
    p.poly([[-15, 0], [17, 0], [17, -16], [-15, -5]], { f: '#ffe07a' });
    p.ell(8, -6, 3, 2.6, { f: '#e0a83a', d: 0, w: 1 });
    p.ell(-2, -3.5, 2, 1.8, { f: '#e0a83a', d: 0, w: 1 });
  });
  wheel(178, 506, 14, '#d8403a');
  wheel(34, 506, 16, '#e8e0c0');
}

function flowerStall(p, on) {
  // buckets on steps under the tea-house window
  p.rect(424, 440, 170, 12, { f: '#b5805a' });
  p.rect(414, 474, 186, 12, { f: '#b5805a' });
  p.rect(430, 452, 8, 24, { f: '#8b5a3c', d: 1 });
  p.rect(580, 452, 8, 24, { f: '#8b5a3c', d: 1 });
  const bucket = (x, y, c, draw) => {
    draw(x, y - 22);
    pot(p, x, y, 32, 24, c);
  };
  const stems = (x, y, n, top) => {
    for (let i = 0; i < n; i++) {
      const t = (i - (n - 1) / 2) * 0.3;
      p.line([[x, y + 4], [x + Math.sin(t) * 26, y - Math.cos(t) * 24]], { w: 2.6, s: '#4f8a4a' });
      top(x + Math.sin(t) * 28, y - Math.cos(t) * 26, i);
    }
  };
  bucket(450, 440, '#8fa4b0', (x, y) => stems(x, y, 4, (a, b) => flower(p, a, b, 9, '#fff6e0', { eye: '#f2a03c' })));
  const tulip = on('tulips') ? '#f2a03c' : '#c8306a';
  bucket(500, 440, '#5f7fa5', (x, y) => stems(x, y, 4, (a, b) => p.blob([[a - 7, b - 8], [a - 3, b - 4], [a, b - 11], [a + 3, b - 4], [a + 7, b - 8], [a + 6, b + 4], [a, b + 7], [a - 6, b + 4]], { f: tulip, d: 1, w: 1.3 })));
  bucket(552, 440, '#c98a5a', (x, y) => stems(x, y, 3, (a, b) => {
    p.star(a, b, 14, { f: '#f2c14e', w: 1.2 }, 11, 0.66);
    p.ell(a, b, 6, 6, { f: '#6b3a24', d: 0 });
  }));
  for (const [x, c] of [[440, '#b06a9a'], [486, '#e0627a'], [532, '#8a7ad0'], [576, '#f2f0e0']]) {
    p.blob([[x - 18, 464], [x - 12, 450], [x, 447], [x + 12, 450], [x + 18, 464], [x, 470]], { f: '#5f9a5a', hatch: false });
    for (const [a, b] of [[-9, 457], [0, 453], [9, 457], [-4, 462], [5, 462]]) p.ell(x + a, b, 4.4, 4.2, { f: c, w: 1, d: 0 });
    pot(p, x, 474, 24, 10);
  }
}

function brolly(p, x, y, r, c, o = {}) {
  // canopy of five panels, with the handle drawn by whoever holds it
  p.at(x, y, { r: o.r || 0 }, () => {
    p.line([[0, -r * 0.86], [0, r * 0.94]], { w: 3.4 });
    const pts = [[-r, 0], [-r * 0.82, -r * 0.46], [-r * 0.42, -r * 0.78], [0, -r * 0.9], [r * 0.42, -r * 0.78], [r * 0.82, -r * 0.46], [r, 0], [r * 0.68, -r * 0.09], [r * 0.4, 0], [r * 0.14, -r * 0.09], [-r * 0.14, 0], [-r * 0.4, -r * 0.09], [-r * 0.68, 0]];
    p.blob(pts, { f: c, d: 6 });
    for (const k of [-0.4, 0.14, 0.4]) p.line([[0, -r * 0.89], [r * k * 0.95, -r * 0.5], [r * k, -r * 0.05]], { curve: true, w: 1.4 });
    if (o.dots) for (const [a, b] of [[-0.6, -0.34], [-0.2, -0.58], [0.26, -0.34], [0.64, -0.3], [-0.16, -0.24], [0.34, -0.66]]) p.dot(a * r, b * r, r * 0.07, o.dots);
    p.line([[0, -r * 0.9], [0, -r * 1.04]], { w: 3.4 });
  });
}

function walkers(p, on) {
  // the bicycle, leaning where its owner left it
  p.at(336, 452, { flip: on('bicycle'), s: 0.86 }, () => {
    for (const x of [-30, 30]) {
      p.ell(x, 0, 21, 21, { s: '#2a1a22', w: 5 });
      for (let i = 0; i < 4; i++) p.line([[x + Math.cos(i * 0.785) * 20, Math.sin(i * 0.785) * 20], [x - Math.cos(i * 0.785) * 20, -Math.sin(i * 0.785) * 20]], { w: 0.9 });
    }
    for (const l of [[[-30, 0], [-12, -32]], [[-12, -32], [20, -32]], [[20, -32], [0, 2]], [[0, 2], [-12, -32]], [[-30, 0], [0, 2]], [[30, 0], [18, -42]]]) {
      p.line(l, { w: 6 });
      p.line(l, { w: 3.2, s: '#c8403a' });
    }
    p.blob([[-22, -38], [-4, -38], [-6, -33], [-20, -33]], { f: '#6b3a24', d: 0 });
    p.line([[18, -42], [28, -46], [32, -40]], { w: 3.4, curve: true });
    p.poly([[24, -38], [46, -38], [42, -22], [28, -22]], { f: '#d9a05f' });
  });
  // the toad, who is enormous, and whose umbrella is larger
  const big = on('umbrella') ? '#3f7fb5' : '#d8403a';
  brolly(p, 262, 470, 88, big);
  folk(p, 246, 610, { sp: 'frog', s: 1.32, coat: '#8a6a3f', buttons: '#f2c14e', right: 'up', left: 'hip', scarf: '#f2c14e', boots: '#3f6f4a', trousers: '#5a5a7a', hat: undefined });
  // fox with a basket
  folk(p, 136, 620, { sp: 'fox', s: 0.96, coat: '#f2c94c', left: 'up', right: 'out', boots: on('boots') ? '#7a5aa6' : '#d8403a', trousers: '#4a5f7a', hold: (q, x, y) => {
    if (on('loaf')) q.blob([[x - 4, y + 2], [x + 2, y - 26], [x + 10, y - 28], [x + 12, y + 2]], { f: '#e0a25a' });
    q.line([[x - 10, y + 10], [x + 2, y - 8], [x + 16, y + 10]], { curve: true, w: 3.4 });
    q.poly([[x - 14, y + 6], [x + 20, y + 6], [x + 15, y + 26], [x - 9, y + 26]], { f: '#c98f5a' });
    for (const [a, c] of [[-6, '#d8403a'], [4, '#7fb557'], [13, '#f29a2e']]) q.ell(x + a, y + 5, 5.4, 5, { f: c, d: 1, w: 1.2 });
  } });
  brolly(p, 98, 544, 46, '#5fa8a0', { r: -0.06 });
  // hedgehog and rabbit under dotted ones
  folk(p, 474, 596, { sp: 'hedgehog', s: 0.88, coat: '#5f7fb5', left: 'up', right: 'down', boots: '#f2c14e' });
  brolly(p, 440, 530, 50, '#f2a03c', { r: -0.06, dots: on('button') ? undefined : '#fff3d6' });
  p.at(556, 604, { flip: !on('badger') }, () => {
    folk(p, 0, 0, { sp: 'rabbit', s: 0.82, coat: '#b5508a', skirt: true, right: 'out', left: 'down', look: 3, boots: '#3f5f7a', hat: 'bobble', hatC: '#fbe9c4', band: '#b5508a', hold: (q, x, y) => {
      q.rect(x - 8, y, 18, 22, { f: '#e7d3a2' });
      q.line([[x - 4, y], [x + 1, y - 8], [x + 6, y]], { curve: true, w: 1.8 });
    } });
  });
}

function puddles(p, on) {
  const puddle = (x, y, rx, ry) => {
    p.ell(x, y, rx, ry, { f: '#b9d3ea', s: '#6b6790', w: 1.6, d: 0 });
    p.ell(x - rx * 0.2, y - ry * 0.1, rx * 0.5, ry * 0.4, { s: '#eef8ff', w: 1.6 });
  };
  puddle(360, 618, 58, 15);
  puddle(56, 622, 38, 10);
  puddle(330, 516, 34, 8);
  if (!on('boat')) p.at(362, 612, {}, () => {
    p.poly([[-9, -4], [0, -24], [10, -4]], { f: '#fffaf0' });
    p.poly([[-25, -8], [-13, 5], [13, 5], [25, -8], [8, -3], [-8, -3]], { f: '#fffaf0' });
  });
  if (on('duck')) p.at(336, 508, {}, () => {
    p.blob([[-15, -2], [-18, -11], [-7, -9], [3, -13], [11, -5], [8, 3], [-8, 4]], { f: '#f7d23c' });
    p.ell(9, -16, 8, 7.5, { f: '#f7d23c' });
    p.poly([[16, -17], [24, -14], [16, -12]], { f: '#f2852e', d: 0 });
    p.dot(11, -18, 1.8);
  });
  // the snail, out for the weather
  p.at(426, 628, { flip: on('snail') }, () => {
    p.blob([[-22, 2], [-10, -6], [14, -4], [22, -18], [30, -15], [28, 2]], { f: '#e8c48a' });
    p.ell(-2, -13, 15, 14, { f: '#8b5fa5' });
    p.line([[-2, -13], [4, -16], [0, -22], [-10, -17], [-7, -6], [5, -5]], { curve: true, w: 1.7 });
    p.line([[24, -17], [22, -28]], { w: 1.7 });
    p.line([[28, -16], [33, -26]], { w: 1.7 });
    p.dot(22, -29, 2.3);
    p.dot(33, -27, 2.3);
  });
}

function rain(p) {
  const c = p.ctx;
  c.save();
  c.globalAlpha = 0.42;
  p.dabs(0, -10, 600, 640, 120, (x, y, k) => p.line([[x, y], [x - 4, y + 12 + k * 9]], { s: '#eaf4ff', w: 1.5 }), 21);
  c.restore();
}
