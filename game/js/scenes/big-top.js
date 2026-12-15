// Lot: "Saturday at the Big Top". Every act at once, because the ringmaster has lost the running order.
import { lighter, darker, hash } from '../pen.js';
import { folk } from '../folk.js';
import { bunting } from '../props.js';

const RED = '#c8403a';
const CREAM = '#fbe9c4';

export default {
  id: 'big-top',
  title: 'Saturday at the Big Top',
  by: 'Florian Tumble',
  slips: [
    { id: 'ball', kind: 'taken', tier: 1, name: "one of the juggler's balls" },
    { id: 'parasol', kind: 'taken', tier: 1, name: "the rope walker's parasol" },
    { id: 'bulb', kind: 'taken', tier: 3, name: 'a lamp over the ring' },
    { id: 'drum', kind: 'taken', tier: 1, name: 'the drum by the band' },
    { id: 'popcorn', kind: 'taken', tier: 2, name: 'the popcorn in the front row' },
    { id: 'balloon', kind: 'added', tier: 1, name: 'a third balloon' },
    { id: 'pigeon', kind: 'added', tier: 2, name: 'a pigeon on the rigging' },
    { id: 'seal-hat', kind: 'added', tier: 2, name: 'a hat on the seal' },
    { id: 'patch', kind: 'added', tier: 3, name: 'a patch in the canvas' },
    { id: 'mouse', kind: 'added', tier: 2, name: 'a mouse under the curtain' },
    { id: 'coat', kind: 'dyed', tier: 1, name: "the ringmaster's coat" },
    { id: 'podium', kind: 'dyed', tier: 1, name: 'the star podium' },
    { id: 'saddle', kind: 'dyed', tier: 2, name: "the elephant's blanket" },
    { id: 'nose', kind: 'dyed', tier: 3, name: "the clown's nose" },
    { id: 'flag', kind: 'dyed', tier: 3, name: 'a flag on the line' },
    { id: 'elephant', kind: 'turned', tier: 1, name: 'the elephant' },
    { id: 'star', kind: 'turned', tier: 3, name: 'the star on the cannon' },
    { id: 'trumpet', kind: 'turned', tier: 2, name: "the bandsman's trumpet" },
    { id: 'cycle', kind: 'turned', tier: 2, name: 'the bear on the unicycle' },
    { id: 'ladder', kind: 'turned', tier: 2, name: 'the rope ladder' },
  ],
  draw(p, on) {
    canvasTop(p, on);
    crowd(p, on);
    highWire(p, on);
    bandstand(p, on);
    ring(p);
    elephant(p, on);
    cannon(p, on);
    seal(p, on);
    clown(p, on);
    ringmaster(p, on);
    unicycle(p, on);
    frontRow(p, on);
  },
};

function canvasTop(p, on) {
  p.wash(0, 0, 600, 640, [[0, '#6a2a48'], [0.4, '#8a3a4c'], [1, '#54304c']]);
  const apex = [300, -60];
  for (let i = 0; i < 12; i++) {
    const a = -80 + i * 64;
    p.poly([apex, [a, 206 + (i % 2) * 6], [a + 64, 206 + ((i + 1) % 2) * 6]], { f: i % 2 ? CREAM : RED, w: 1.5, d: 6, hatch: false });
  }
  p.glow(300, 60, 300, '#ffdf8f', 0.42);
  if (on('patch')) p.at(108, 148, { r: -0.25 }, () => {
    p.rect(-13, -12, 26, 24, { f: '#6f9fc0', d: 1 });
    for (const k of [-8, 0, 8]) {
      p.line([[k, -15], [k, -9]], { w: 1.5 });
      p.line([[k, 9], [k, 15]], { w: 1.5 });
    }
  });
  // scalloped valance
  for (let i = 0; i < 16; i++) p.blob([[i * 40 - 18, 200], [i * 40 + 22, 200], [i * 40 + 20, 220], [i * 40 + 2, 232], [i * 40 - 16, 220]], { f: i % 2 ? '#e7b04a' : '#3f7f8a', w: 1.4, d: 3, hatch: false });
  p.rect(-6, 192, 612, 11, { f: '#e7b04a', d: 3, hatch: false });
  // two king poles with spirals
  for (const x of [66, 534]) {
    p.rect(x - 8, -10, 16, 500, { f: '#f1dcae' });
    for (let k = 0; k < 13; k++) p.poly([[x - 8, k * 38], [x + 8, k * 38 - 16], [x + 8, k * 38 - 2], [x - 8, k * 38 + 14]], { f: '#b5473c', d: 0, w: 1 });
  }
}

function crowd(p, on) {
  // three banks of faces in the dark
  for (let row = 0; row < 3; row++) {
    const y = 262 + row * 34;
    p.rect(-6, y + 12, 612, 40, { f: ['#4a2b4a', '#553052', '#60365a'][row], d: 0 });
    for (let i = 0; i < 17; i++) {
      const x = 8 + i * 37 + (row % 2) * 17;
      if (Math.abs(x - 300) < 76 && row > 0) continue;
      const c = ['#b98a62', '#8c7a8c', '#c9b49a', '#8a5a3c', '#d08a54', '#7f9a5a'][Math.floor(hash(i, row, 4) * 6)];
      const ear = hash(i, row, 7);
      for (const k of [-1, 1]) {
        if (ear < 0.4) p.ell(x + k * 8, y - 7, 5, 5, { f: c, w: 1.2, d: 0 });
        else if (ear < 0.75) p.poly([[x + k * 11, y - 3], [x + k * 10, y - 17], [x + k * 2, y - 9]], { f: c, w: 1.2, d: 0 });
        else p.blob([[x + k * 3, y - 7], [x + k * 4, y - 24], [x + k * 10, y - 22], [x + k * 9, y - 6]], { f: c, w: 1.2, d: 0 });
      }
      p.ell(x, y, 13, 12, { f: c, w: 1.4, d: 2, hatch: false });
      p.dot(x - 4.5, y - 1, 1.7);
      p.dot(x + 4.5, y - 1, 1.7);
      if (hash(i, row, 9) > 0.5) p.ell(x, y + 5, 3, 2.6, { f: '#7a3040', d: 0, w: 0.9 });
      else p.line([[x - 4, y + 4], [x, y + 7], [x + 4, y + 4]], { curve: true, w: 1.2 });
      p.blob([[x - 14, y + 22], [x - 10, y + 12], [x + 10, y + 12], [x + 14, y + 22]], { f: ['#3f7f8a', '#b5473c', '#e7b04a', '#6a5a9a', '#7a9a52'][Math.floor(hash(i, row, 5) * 5)], w: 1.2, d: 0 });
    }
  }
  // balloons over the crowd
  const balloon = (x, y, c) => {
    p.line([[x, y + 20], [x + 4, y + 40], [x - 2, y + 62]], { curve: true, w: 1.4 });
    p.blob([[x, y - 22], [x + 17, y - 10], [x + 13, y + 10], [x, y + 20], [x - 13, y + 10], [x - 17, y - 10]], { f: c });
    p.ell(x - 6, y - 9, 3.4, 5, { f: '#fff', s: false, d: 0 });
  };
  balloon(122, 252, '#e0527a');
  balloon(480, 258, '#4a90c0');
  if (on('balloon')) balloon(444, 268, '#7fb557');
}

function highWire(p, on) {
  p.line([[66, 128], [300, 140], [534, 128]], { curve: true, w: 3.4 });
  for (const x of [66, 534]) p.rect(x - 24, 124, 48, 9, { f: '#8b5a3c' });
  // rope ladder, hung to one side of the pole or the other
  p.at(66, 132, { flip: on('ladder') }, () => {
    for (const k of [14, 34]) p.line([[k, 0], [k + 5, 84]], { w: 2.4, s: '#6b3f2a' });
    for (let i = 0; i < 6; i++) p.line([[15 + i, 10 + i * 14], [35 + i, 10 + i * 14]], { w: 3.4, s: '#e0b070' });
  });
  // lamps on the ridge line
  const bulbs = [[196, 46], [230, 60], [266, 68], [302, 71], [338, 68], [374, 60], [408, 46]];
  p.line([[164, 20], ...bulbs, [440, 20]], { curve: true, w: 1.6 });
  bulbs.forEach(([x, y], i) => {
    if (i === 1 && on('bulb')) return;
    p.glow(x, y + 10, 26, '#ffe08a', 0.8);
    p.rect(x - 4, y, 8, 5, { f: '#5b4a5a', d: 0, w: 1.2 });
    p.ell(x, y + 12, 7.5, 8.5, { f: '#fff0ac', d: 1, w: 1.4 });
  });
  bunting(p, 76, 160, 524, 160, 15, ['#e7b04a', '#3f7f8a', '#fbe9c4', '#e0527a'], 22, on('flag') ? { 10: '#7fb557' } : {});
  // the cat on the wire
  folk(p, 322, 136, { sp: 'cat', s: 0.72, coat: '#e9b8cc', skirt: true, left: 'out', right: 'up', boots: '#e9b8cc', hold: on('parasol') ? undefined : (q, x, y) => {
    q.line([[x, y + 8], [x + 6, y - 46]], { w: 3 });
    q.blob([[x - 34, y - 34], [x - 22, y - 58], [x + 6, y - 66], [x + 36, y - 56], [x + 46, y - 30], [x + 26, y - 38], [x + 6, y - 32], [x - 14, y - 40]], { f: '#f2c14e' });
    for (const k of [-18, 6, 28]) q.line([[x + 6, y - 66], [x + k, y - 37]], { w: 1.3 });
  } });
  if (on('pigeon')) p.at(478, 127, { s: 0.95, flip: true }, () => {
    p.line([[-3, 0], [-3, 5]], { w: 1.6 });
    p.line([[4, 0], [4, 5]], { w: 1.6 });
    p.blob([[-24, -4], [-10, -16], [4, -22], [8, -32], [18, -32], [18, -20], [12, -4], [-4, 0]], { f: '#a9b4c4' });
    p.blob([[-14, -8], [0, -14], [6, -7], [-6, -3]], { f: '#7f8ba0', d: 0, w: 1.2 });
    p.poly([[18, -28], [25, -25], [18, -23]], { f: '#e8a33a', d: 0, w: 1 });
    p.dot(13, -27, 1.8);
  });
}

function bandstand(p, on) {
  // the artistes' curtain, with the band squeezed above it
  p.rect(222, 296, 156, 100, { f: '#3a2138', d: 0 });
  for (let i = 0; i < 6; i++) for (const k of [-1, 1]) p.blob([[300 + k * (28 + i * 9), 296], [300 + k * (38 + i * 9), 296], [300 + k * (46 + i * 7), 396], [300 + k * (34 + i * 7), 396]], { f: i % 2 ? '#a8343a' : '#c8483f', w: 1.2, d: 2, hatch: false });
  p.rect(212, 284, 176, 16, { f: '#e7b04a' });
  for (let i = 0; i < 8; i++) p.blob([[214 + i * 22, 299], [235 + i * 22, 299], [232 + i * 22, 310], [224 + i * 22, 315], [216 + i * 22, 310]], { f: '#e7b04a', w: 1.2, d: 2, hatch: false });
  folk(p, 262, 288, { sp: 'frog', s: 0.6, coat: '#3f7f8a', buttons: '#f2c14e', hat: 'cap', hatC: '#3f7f8a', left: 'hold' });
  p.at(246, 252, { flip: on('trumpet') }, () => {
    p.tube([[18, 2], [-14, -4]], 4, '#f2c14e', { straight: true });
    p.poly([[-13, -8], [-27, -17], [-27, 5], [-13, 0]], { f: '#f2c14e' });
    p.line([[8, 0], [8, 9], [-4, 7], [-4, -2]], { w: 2.4, s: '#b5702c' });
  });
  folk(p, 336, 288, { sp: 'badger', s: 0.6, coat: '#3f7f8a', buttons: '#f2c14e', hat: 'cap', hatC: '#3f7f8a', right: 'out', left: 'out' });
  if (!on('drum')) {
    p.ell(336, 268, 22, 20, { f: '#f5ead0' });
    p.ell(336, 268, 22, 20, { s: '#c8403a', w: 5 });
    p.star(336, 268, 9, { f: '#3f7f8a', w: 1.1 });
  }
  if (on('mouse')) p.at(300, 394, { s: 0.36 }, () => folk(p, 0, 0, { sp: 'mouse', coat: '#e7b04a', left: 'up' }));
}

function ring(p) {
  p.ell(300, 530, 340, 148, { f: '#d9a766', d: 0 });
  p.dabs(20, 420, 560, 200, 90, (x, y, k) => p.line([[x, y], [x + 7 + k * 9, y + 1]], { s: k > 0.5 ? '#b98450' : '#efc88c', w: 2 }), 6);
  p.glow(300, 500, 250, '#fff2c0', 0.5);
  for (let i = 0; i < 15; i++) {
    const t = Math.PI + 0.1 + (i / 14) * (Math.PI - 0.2);
    const [x, y] = [300 + Math.cos(t) * 322, 520 + Math.sin(t) * 124];
    if (y < 404 && Math.abs(x - 300) < 70) continue;
    p.rect(x - 20, y - 12, 40, 24, { f: i % 2 ? '#c8403a' : '#f5e3b8', r: 6 });
    p.star(x, y, 6.5, { f: i % 2 ? '#f2c14e' : '#3f7f8a', w: 1 });
  }
}

function elephant(p, on) {
  const pod = on('podium') ? '#7a5aa6' : '#3f7f8a';
  p.poly([[92, 498], [196, 498], [208, 548], [80, 548]], { f: pod });
  p.ell(144, 498, 53, 11, { f: lighter(pod, 0.3) });
  for (const x of [108, 144, 180]) p.star(x, 526, 10, { f: '#f2c14e', w: 1.2 });
  p.at(146, 494, { flip: on('elephant'), s: 0.96 }, () => {
    const G = '#9aa0b4';
    p.tube([[46, -50], [58, -36], [54, -22]], 4, G);
    for (const [x, c] of [[-22, darker(G, 0.12)], [22, darker(G, 0.12)], [-6, G], [38, G]]) p.rect(x - 10, -32, 20, 36, { f: c, r: 6 });
    p.blob([[-34, -62], [-6, -86], [34, -80], [52, -54], [46, -20], [0, -14], [-32, -26]], { f: G });
    const rug = on('saddle') ? '#e7b04a' : '#e0527a';
    p.blob([[-8, -86], [30, -82], [36, -40], [10, -34], [-12, -42]], { f: rug });
    p.line([[-11, -47], [12, -40], [35, -46]], { curve: true, s: '#fbe9c4', w: 4 });
    p.star(12, -62, 10, { f: '#fbe9c4', w: 1.2 });
    p.tube([[-58, -56], [-78, -40], [-82, -66], [-74, -96]], 12, G);
    p.blob([[-70, -74], [-56, -96], [-30, -94], [-22, -70], [-34, -48], [-60, -48]], { f: G });
    p.blob([[-40, -88], [-18, -98], [-4, -74], [-14, -50], [-32, -56]], { f: lighter(G, 0.16) });
    p.dot(-54, -74, 3);
    p.blob([[-66, -54], [-74, -42], [-60, -46]], { f: '#fff8e4', d: 0, w: 1.2 });
    p.poly([[-62, -94], [-48, -118], [-34, -95]], { f: '#f2c14e' });
    p.ell(-48, -119, 5, 5, { f: '#e0527a' });
  });
}

function cannon(p, on) {
  p.at(476, 470, {}, () => {
    p.poly([[-42, -34], [46, -78], [64, -44], [-24, 4]], { f: '#4a5f8f' });
    p.ell(54, -61, 13, 20, { f: '#2c3350', rot: -0.46 });
    p.poly([[-12, -50], [2, -57], [20, -22], [6, -14]], { f: '#f2c14e', d: 1 });
    p.ell(-32, -15, 18, 20, { f: '#4a5f8f' });
    p.star(26, -48, 11, { f: '#fbe9c4', w: 1.2 }, 5, 0.45, on('star') ? Math.PI / 2 : -Math.PI / 2);
    for (const x of [-18, 26]) {
      p.ell(x, 12, 20, 20, { f: '#c8403a' });
      p.ell(x, 12, 11, 11, { f: '#f5e3b8', d: 1 });
      for (let i = 0; i < 4; i++) p.line([[x + Math.cos(i * 0.785) * 11, 12 + Math.sin(i * 0.785) * 11], [x - Math.cos(i * 0.785) * 11, 12 - Math.sin(i * 0.785) * 11]], { w: 1.6 });
      p.dot(x, 12, 3.6);
    }
  });
  // the hedgehog in the barrel, having second thoughts
  p.at(548, 406, { s: 0.6, r: 0.5 }, () => {
    p.star(0, -8, 33, { f: '#5c4234' }, 15, 0.76);
    p.ell(0, -4, 22, 20, { f: '#ecd1a6' });
    p.blob([[-24, -12], [-18, -32], [0, -36], [18, -32], [24, -12], [0, -18]], { f: '#e7b04a' });
    for (const k of [-1, 1]) p.ell(k * 8, -5, 7, 7, { f: '#fff', d: 0 });
    p.dot(-7, -3, 3);
    p.dot(9, -3, 3);
    p.ell(0, 6, 4, 3, { f: '#2a1a22', d: 0 });
    p.ell(0, 13, 4, 4, { f: '#7a3040', d: 0, w: 1 });
  });
}

function seal(p, on) {
  p.poly([[430, 548], [514, 548], [524, 584], [420, 584]], { f: '#e7b04a' });
  p.ell(472, 548, 43, 9, { f: '#f7d078' });
  for (const x of [446, 472, 498]) p.poly([[x - 9, 574], [x, 558], [x + 9, 574]], { f: '#c8403a', d: 0, w: 1.2 });
  p.blob([[440, 546], [446, 520], [462, 500], [458, 478], [468, 462], [486, 464], [494, 480], [490, 504], [498, 528], [520, 534], [530, 546], [508, 550]], { f: '#5f6f8f' });
  p.blob([[456, 544], [460, 516], [474, 500], [478, 524], [474, 546]], { f: '#c9d3df', d: 1, w: 1.2 });
  p.blob([[486, 520], [504, 534], [500, 548], [486, 540]], { f: '#4c5a78' });
  p.dot(470, 474, 2.7);
  p.dot(485, 474, 2.7);
  p.ell(477, 464, 4, 3, { f: '#2a1a22', d: 0 });
  for (const k of [-1, 1]) for (const j of [0, 3]) p.line([[477 + k * 4, 482 + j], [477 + k * 17, 480 + j * 2]], { w: 0.9 });
  p.ell(478, 440, 21, 21, { f: '#fbe9c4' });
  p.blob([[478, 419], [488, 440], [478, 461], [468, 440]], { f: '#c8403a', d: 0, w: 1.2 });
  p.blob([[460, 430], [466, 440], [460, 451], [457, 440]], { f: '#3f7f8a', d: 0, w: 1.2 });
  p.blob([[496, 430], [490, 440], [496, 451], [499, 440]], { f: '#e7b04a', d: 0, w: 1.2 });
  if (on('seal-hat')) p.at(504, 468, { r: 0.75 }, () => {
    p.poly([[-11, 4], [0, -26], [11, 4]], { f: '#7fb557' });
    p.ell(0, -27, 4.5, 4.5, { f: '#f2c14e' });
  });
}

function clown(p, on) {
  // juggling, and one ball always in the air
  const balls = [['#e0527a', -44, -100], ['#f2c14e', -22, -128], ['#3f7f8a', 10, -134], ['#7fb557', 38, -112]];
  balls.forEach(([c, x, y], i) => {
    if (i === 2 && on('ball')) return;
    p.ell(52 + x + 22, 604 + y * 0.96, 9.5, 9.5, { f: c });
  });
  folk(p, 70, 618, { sp: 'fox', s: 0.96, coat: '#f2c14e', stripes: '#e0527a', left: 'up', right: 'up', boots: '#c8403a', trousers: '#3f7f8a', scarf: undefined });
  p.at(70, 618, { s: 0.96 }, () => {
    for (const k of [-1, 1]) p.blob([[0, -50], [k * 22, -62], [k * 24, -42]], { f: '#3f7f8a' });
    p.ell(0, -50, 5, 5, { f: '#f2c14e' });
    p.ell(0, -66, 7.5, 7, { f: on('nose') ? '#4a90d0' : '#e03a34' });
    p.poly([[-9, -96], [4, -124], [14, -95]], { f: '#7a5aa6' });
    p.ell(4, -125, 5, 5, { f: '#fbe9c4' });
  });
}

function ringmaster(p, on) {
  const red = on('coat') ? '#3b5fa0' : '#c8302f';
  folk(p, 300, 560, { sp: 'rabbit', s: 1.28, coat: red, left: 'out', right: 'up', buttons: '#f2c14e', hat: 'top', hatC: '#2c2438', band: '#c8403a', trousers: '#fbe9c4', boots: '#2c2438', hold: (q, x, y) => {
    q.line([[x - 6, y + 14], [x + 8, y - 22]], { w: 5 });
    q.line([[x + 8, y - 22], [x + 30, y - 40], [x + 50, y - 22], [x + 40, y - 6]], { curve: true, w: 1.8 });
  } });
  p.at(300, 560, { s: 1.28 }, () => {
    for (const k of [-1, 1]) p.blob([[0, -50], [k * 11, -57], [k * 12, -43]], { f: '#fbe9c4' });
    for (const k of [-1, 1]) p.blob([[0, -63], [k * 10, -65], [k * 19, -71], [k * 12, -59]], { f: '#4a2f2a', d: 0, w: 1 });
  });
}

function unicycle(p, on) {
  p.at(388, 604, { flip: on('cycle') }, () => {
    p.ell(0, -22, 21, 21, { s: '#2a1a22', w: 6 });
    for (let i = 0; i < 4; i++) p.line([[Math.cos(i * 0.785) * 20, -22 + Math.sin(i * 0.785) * 20], [-Math.cos(i * 0.785) * 20, -22 - Math.sin(i * 0.785) * 20]], { w: 1.1, s: '#8a7a88' });
    p.line([[0, -22], [0, -56]], { w: 4.6, s: '#c8403a' });
    folk(p, 0, -44, { sp: 'bear', s: 0.66, coat: '#7a5aa6', left: 'out', right: 'up', boots: '#f2c14e', trousers: '#f2c14e', look: 3, hat: 'cap', hatC: '#e0527a' });
  });
}

function frontRow(p, on) {
  // three small backs at the ringside, and their snacks
  p.rect(-6, 626, 612, 20, { f: '#8a3a3a', d: 2 });
  const back = (x, c, coat, ear) => p.at(x, 650, {}, () => {
    for (const k of [-1, 1]) {
      if (ear === 'long') p.blob([[k * 4, -44], [k * 6, -74], [k * 14, -76], [k * 15, -44]], { f: c });
      else p.ell(k * 15, -48, 9, 9, { f: c });
    }
    p.ell(0, -34, 22, 20, { f: c });
    p.blob([[-28, 4], [-22, -16], [22, -16], [28, 4]], { f: coat });
  });
  back(186, '#a99a98', '#7fb557', 'round');
  back(244, '#8a5a3c', '#e7b04a', 'round');
  if (!on('popcorn')) p.at(215, 634, { r: 0.08 }, () => {
    for (const [x, y] of [[-9, -30], [0, -35], [9, -30], [-5, -27], [5, -27]]) p.ell(x, y, 6, 5.4, { f: '#fff4cf', w: 1.2, d: 1 });
    p.poly([[-14, -26], [14, -26], [10, 6], [-10, 6]], { f: '#fbf2d8' });
    for (const x of [-7, 1]) p.poly([[x - 2, -26], [x + 4, -26], [x + 3, 6], [x - 1, 6]], { f: '#c8403a', d: 0, w: 0.8 });
  });
  back(560, '#cdb79c', '#e0527a', 'long');
}
