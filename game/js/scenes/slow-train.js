// Lot: "The Slow Train to Nettle End". Nobody aboard is in any hurry, least of all the driver.
import { lighter, darker } from '../pen.js';
import { folk } from '../folk.js';
import { lantern } from '../props.js';

const STONE = '#b99a86';
const GREEN = '#2f6f5a';
const PLUM = '#8b3f57';
const BRASS = '#e3b04f';

export default {
  id: 'slow-train',
  title: 'The Slow Train to Nettle End',
  by: 'Humphrey Coble',
  slips: [
    { id: 'kite', kind: 'taken', tier: 1, name: 'the kite over the hill' },
    { id: 'sheep', kind: 'taken', tier: 2, name: 'a sheep in the high field' },
    { id: 'headlamp', kind: 'taken', tier: 2, name: "the engine's headlamp" },
    { id: 'trunk', kind: 'taken', tier: 1, name: 'the trunk on the carriage roof' },
    { id: 'chimney', kind: 'taken', tier: 3, name: 'the cottage chimney' },
    { id: 'duck', kind: 'added', tier: 2, name: 'a duck on the river' },
    { id: 'swallow', kind: 'added', tier: 2, name: 'a third swallow' },
    { id: 'pennant', kind: 'added', tier: 1, name: 'a flag on the last carriage' },
    { id: 'ivy', kind: 'added', tier: 2, name: 'ivy on the viaduct' },
    { id: 'plate', kind: 'added', tier: 3, name: "a star on the engine's cab" },
    { id: 'sail', kind: 'dyed', tier: 1, name: "the little boat's sail" },
    { id: 'roof', kind: 'dyed', tier: 2, name: 'the cottage roof' },
    { id: 'scarf', kind: 'dyed', tier: 2, name: "the driver's scarf" },
    { id: 'door', kind: 'dyed', tier: 1, name: 'a carriage door' },
    { id: 'blind', kind: 'dyed', tier: 3, name: "the blind in the owl's window" },
    { id: 'mill', kind: 'turned', tier: 2, name: 'the windmill sails' },
    { id: 'signal', kind: 'turned', tier: 2, name: 'the signal arm' },
    { id: 'cow', kind: 'turned', tier: 1, name: 'the cow by the river' },
    { id: 'heron', kind: 'turned', tier: 2, name: 'the heron in the shallows' },
    { id: 'rod', kind: 'turned', tier: 3, name: "the bar on the engine's wheels" },
  ],
  draw(p, on) {
    evening(p, on);
    hills(p, on);
    river(p);
    viaduct(p, on);
    carriages(p, on);
    engine(p, on);
    waterside(p, on);
  },
};

function evening(p, on) {
  p.wash(0, 0, 600, 400, [[0, '#6fa6b8'], [0.4, '#f0cf9a'], [0.75, '#f2a57c'], [1, '#e88f7a']]);
  p.glow(448, 190, 150, '#fff0b8', 0.8);
  p.ell(448, 190, 34, 34, { f: '#ffe9a0', hatch: false });
  for (const [x, y, s] of [[90, 70, 1], [300, 46, 0.8], [520, 88, 0.9]]) p.at(x, y, { s }, () => p.blob([[-52, 8], [-38, -8], [-16, -10], [0, -24], [22, -12], [44, -8], [56, 8], [0, 12]], { f: '#fbe9d0', w: 1.3, hatch: false }));
  for (const [x, y, s, id] of [[224, 84, 0.75], [262, 108, 0.6], [214, 138, 0.8, 'swallow']]) {
    if (id && !on(id)) continue;
    p.at(x, y, { s }, () => p.blob([[0, 0], [-14, -12], [-32, -10], [-16, -4], [-4, 6], [0, 14], [4, 6], [16, -4], [32, -10], [14, -12]], { f: '#3b3350', d: 0, w: 1.2 }));
  }
  if (!on('kite')) {
    p.poly([[392, 58], [416, 84], [396, 122], [372, 86]], { f: '#c8483a' });
    p.line([[392, 58], [396, 122]], { w: 1.4 });
    p.line([[372, 86], [416, 84]], { w: 1.4 });
    p.line([[396, 122], [404, 140], [392, 156], [402, 172]], { curve: true, w: 1.6 });
    for (const [x, y] of [[402, 138], [394, 158]]) p.poly([[x - 7, y - 5], [x + 7, y + 5], [x + 7, y - 5], [x - 7, y + 5]], { f: BRASS, d: 0, w: 1.1 });
  }
}

function hills(p, on) {
  p.blob([[-30, 300], [60, 232], [170, 214], [290, 262], [420, 236], [540, 206], [640, 250], [640, 460], [-30, 460]], { f: '#8fae74' });
  p.blob([[-30, 350], [90, 296], [230, 300], [380, 320], [520, 282], [640, 300], [640, 480], [-30, 480]], { f: '#6f9a5f' });
  for (const [x, y, r] of [[26, 272, 17], [50, 262, 22], [582, 250, 20], [560, 258, 14]]) {
    p.rect(x - 2.5, y + r * 0.6, 5, 14, { f: '#6b402c', d: 0 });
    p.ell(x, y, r, r * 1.05, { f: '#4f8a55' });
  }
  p.poly([[126, 244], [134, 178], [166, 178], [174, 244]], { f: '#f3e4c6' });
  p.blob([[128, 180], [136, 158], [150, 150], [164, 158], [172, 180]], { f: '#a6473f' });
  p.rect(142, 216, 16, 28, { f: '#6b402c', r: 7 });
  p.at(150, 170, { r: on('mill') ? 0.78 : 0.12 }, () => {
    for (let i = 0; i < 4; i++) p.at(0, 0, { r: i * 1.5708 }, () => {
      p.line([[0, 0], [0, -52]], { w: 3 });
      p.poly([[1, -14], [15, -16], [15, -50], [1, -50]], { f: '#fdf4dc', d: 1 });
      for (const y of [-26, -38]) p.line([[1, y], [15, y]], { w: 1 });
    });
    p.ell(0, 0, 5, 5, { f: BRASS, d: 0 });
  });
  // a cottage
  if (!on('chimney')) {
    p.rect(526, 176, 13, 26, { f: '#a56a4a' });
    p.rect(523, 173, 19, 6, { f: '#c98a6a', d: 0 });
  }
  p.rect(484, 216, 64, 36, { f: '#f5e3c0' });
  p.poly([[474, 220], [490, 192], [544, 192], [558, 220]], { f: on('roof') ? '#4f7f9a' : '#b5573c' });
  p.rect(508, 228, 14, 24, { f: '#5b7a4a', r: 3 });
  for (const x of [490, 528]) p.rect(x, 228, 12, 11, { f: '#ffe39a', w: 1.3, d: 0 });
  for (const [x, y, id] of [[214, 242], [258, 258], [430, 254, 'sheep']]) {
    if (id && on(id)) continue;
    for (const k of [-7, 7]) p.line([[x + k, y + 6], [x + k, y + 15]], { w: 2.6 });
    p.blob([[x - 16, y], [x - 10, y - 11], [x, y - 13], [x + 11, y - 11], [x + 16, y], [x + 10, y + 9], [x - 10, y + 9]], { f: '#fdf6e4' });
    p.ell(x - 16, y - 5, 6, 7, { f: '#4b3a48', d: 0 });
  }
}

function river(p) {
  p.rect(-5, 452, 610, 200, { f: '#6a9a62', d: 0 });
  p.wash(0, 520, 600, 130, [[0, '#5fa3a8'], [1, '#2f6f86']]);
  p.line([[0, 520], [150, 516], [320, 522], [600, 516]], { curve: true, w: 2 });
  for (const [x, y, w] of [[40, 548, 36], [190, 540, 30], [330, 556, 46], [470, 546, 30], [96, 606, 40], [268, 618, 50], [420, 604, 36], [560, 590, 30]]) p.line([[x, y], [x + w / 2, y - 4], [x + w, y]], { curve: true, s: '#cdeae0', w: 2 });
}

function viaduct(p, on) {
  const deck = 418;
  for (let i = 0; i < 4; i++) {
    const x = 30 + i * 150;
    p.poly([[x - 2, deck], [x + 42, deck], [x + 46, 560], [x - 6, 560]], { f: STONE });
    for (let r = 0; r < 5; r++) p.rect(x + (r % 2 ? 4 : 18), deck + 34 + r * 20, 18, 11, { f: lighter(STONE, 0.18), s: darker(STONE, 0.2), w: 1, d: 0 });
    p.blob([[x - 12, 566], [x - 4, 552], [x + 44, 552], [x + 54, 566], [x + 20, 574]], { f: darker(STONE, 0.15) });
  }
  for (let i = -1; i < 4; i++) {
    const x = 74 + i * 150;
    const arch = new Path2D();
    arch.moveTo(x - 6, deck - 2);
    arch.lineTo(x + 112, deck - 2);
    arch.lineTo(x + 112, deck + 76);
    arch.quadraticCurveTo(x + 104, deck + 22, x + 53, deck + 20);
    arch.quadraticCurveTo(x + 2, deck + 22, x - 6, deck + 76);
    arch.closePath();
    p.put(arch, { f: STONE, s: false, hatch: false }, 40);
    p.line([[x - 5, deck + 76], [x + 8, deck + 40], [x + 53, deck + 20], [x + 98, deck + 40], [x + 111, deck + 76]], { curve: true, w: 1.8 });
  }
  p.rect(-5, deck - 10, 610, 13, { f: lighter(STONE, 0.25) });
  for (let x = 6; x < 600; x += 22) p.rect(x, deck - 16, 12, 6, { f: '#6b402c', d: 0, w: 1.1 });
  p.rect(-5, deck - 20, 610, 4, { f: '#8a97a0', d: 0, w: 1.2 });
  if (on('ivy')) {
    p.tube([[346, 470], [352, 494], [342, 520], [350, 548]], 3, '#4f7a3a', { ow: 2 });
    for (const [x, y] of [[340, 480], [358, 488], [338, 504], [354, 512], [336, 530], [354, 538]]) p.ell(x, y, 8, 7, { f: '#5f9a4a', d: 1, w: 1.3 });
  }
}

const RAIL = 400;
function wheel(p, x, r, c = '#a6473f') {
  p.ell(x, RAIL - r, r, r, { f: '#3a3040' });
  p.ell(x, RAIL - r, r * 0.72, r * 0.72, { f: c, d: 0, w: 1.3 });
  for (let i = 0; i < 3; i++) {
    const [a, b] = [Math.cos(i * 1.05) * r * 0.7, Math.sin(i * 1.05) * r * 0.7];
    p.line([[x - a, RAIL - r - b], [x + a, RAIL - r + b]], { w: 2 });
  }
  p.dot(x, RAIL - r, r * 0.22, BRASS);
}

/** One carriage: windows with passengers in them, or a door. */
function carriage(p, x, w, c, riders) {
  p.line([[x - 12, 384], [x + 4, 384]], { w: 5 });
  p.rect(x, 298, w, 88, { f: c, r: 6 });
  p.rect(x + 1, 346, w - 2, 7, { f: BRASS, d: 0, w: 1.2 });
  p.blob([[x - 6, 300], [x + 4, 284], [x + w / 2, 278], [x + w - 4, 284], [x + w + 6, 300]], { f: darker(c, 0.3) });
  riders.forEach((r, i) => {
    const step = (w - 18) / riders.length;
    const [wx, ww] = [x + 12 + i * step, step - 8];
    if (r.door) {
      p.rect(wx, 306, ww, 78, { f: r.door });
      p.rect(wx + 5, 312, ww - 10, 24, { f: '#ffe9ac', d: 0, w: 1.4 });
      p.ell(wx + ww - 7, 354, 3, 3, { f: BRASS, d: 0, w: 1.1 });
      return;
    }
    const pane = p.roundPath(wx, 307, ww, 36, 5);
    p.put(pane, { f: '#ffe4a0', d: 0 });
    p.clip(pane, () => {
      folk(p, wx + ww / 2, 372, { s: 0.56, ...r });
      if (r.blind) p.rect(wx - 2, 304, ww + 4, 12, { f: r.blind, d: 0, w: 1.3 });
    });
    p.put(pane, { w: 2.2 });
  });
  for (const k of [0.2, 0.8]) wheel(p, x + w * k, 12);
}

function carriages(p, on) {
  if (!on('trunk')) {
    p.line([[308, 250], [315, 242], [322, 250]], { curve: true, w: 3 });
    p.rect(290, 250, 50, 32, { f: '#a9683f', r: 4 });
    for (const x of [300, 324]) p.rect(x, 250, 6, 32, { f: BRASS, d: 0, w: 1.1 });
  }
  p.rect(354, 262, 26, 20, { f: '#4f7f9a', r: 4 });
  if (on('pennant')) {
    p.line([[548, 284], [548, 226]], { w: 3 });
    p.poly([[549, 227], [588, 238], [549, 250]], { f: '#e5694f' });
  }
  carriage(p, 236, 164, PLUM, [{ sp: 'rabbit', coat: '#5f8fb5' }, { door: on('door') ? '#4f8fa8' : '#d9a441' }, { sp: 'badger', coat: '#c98f3c', specs: BRASS }]);
  carriage(p, 420, 190, GREEN, [{ sp: 'owl', coat: '#7a5a8a', blind: on('blind') ? '#d0607a' : '#6fa86a' }, { sp: 'mouse', coat: '#c8483a' }, { sp: 'tabby', coat: '#3f7f8a' }]);
}

function engine(p, on) {
  for (const [x, y, r] of [[72, 250, 15], [94, 226, 19], [30, 214, 12], [60, 196, 18], [26, 176, 15]]) p.ell(x, y, r * 1.2, r * 0.9, { f: '#fbf3e4', w: 1.4, hatch: false });
  p.line([[222, 384], [238, 384]], { w: 5 });
  p.rect(160, 284, 64, 102, { f: '#a6473f' });
  const pane = p.roundPath(170, 296, 44, 48, 6);
  p.put(pane, { f: '#ffe4a0', d: 0 });
  p.clip(pane, () => folk(p, 192, 372, { sp: 'mole', s: 0.66, coat: '#3c4f6a', scarf: on('scarf') ? '#7fb54a' : '#f2c14e' }));
  p.put(pane, { w: 2.2 });
  p.rect(150, 274, 84, 13, { f: '#6b2f35' });
  if (on('plate')) p.star(192, 362, 12, { f: '#ffd65e', w: 1.4 });
  p.rect(48, 318, 118, 50, { f: '#c8483a', r: 12 });
  for (const x of [78, 112, 144]) p.rect(x, 318, 7, 50, { f: BRASS, d: 0, w: 1.2 });
  p.ell(48, 343, 13, 25, { f: '#3a3040' });
  p.poly([[62, 320], [56, 280], [94, 280], [88, 320]], { f: '#3a3040' });
  p.rect(50, 270, 50, 12, { f: BRASS });
  p.blob([[108, 320], [110, 302], [124, 294], [138, 302], [140, 320]], { f: BRASS });
  if (!on('headlamp')) {
    p.glow(36, 304, 44, '#fff0a8', 0.9);
    p.rect(28, 290, 26, 29, { f: '#4b3040', r: 4 });
    p.ell(38, 304, 9, 10, { f: '#fff3b5', d: 0 });
  }
  p.rect(36, 366, 190, 12, { f: '#6b2f35' });
  p.poly([[40, 376], [12, 402], [58, 402], [60, 376]], { f: '#4b3a48' });
  for (const x of [26, 38, 50]) p.line([[x + 8, 380], [x, 401]], { w: 1.6, s: '#9a8a90' });
  for (const x of [88, 136, 190]) wheel(p, x, 18, '#d9744a');
  const y = on('rod') ? 373 : 391;
  p.line([[88, y], [136, y], [190, y]], { w: 8 });
  p.line([[88, y], [136, y], [190, y]], { w: 4.6, s: '#cfd6d8' });
}

function waterside(p, on) {
  p.rect(258, 438, 7, 112, { f: '#f5ead0' });
  for (const y of [470, 492, 514]) p.line([[255, y], [268, y]], { w: 2.4 });
  p.at(261, 450, { r: on('signal') ? -0.7 : 0.12 }, () => {
    p.rect(-4, -6, 48, 13, { f: '#c8483a' });
    p.rect(32, -6, 5, 13, { f: '#fdf4dc', d: 0, w: 1 });
  });
  p.ell(261, 440, 6, 6, { f: BRASS, d: 0 });
  // a small boat
  p.at(408, 604, {}, () => {
    p.line([[0, -8], [0, -86]], { w: 4 });
    p.poly([[4, -84], [44, -24], [4, -20]], { f: on('sail') ? '#5fa86a' : '#f2c14e' });
    folk(p, -22, 4, { sp: 'mouse', s: 0.5, coat: '#c8483a', hat: 'straw', hatC: '#e7c86a', band: '#3f7f8a' });
    p.blob([[-50, -10], [50, -10], [36, 14], [-34, 14]], { f: '#8b4a35' });
    p.line([[-46, -3], [46, -3]], { s: '#f5ead0', w: 3 });
  });
  if (on('duck')) p.at(296, 596, { s: 1.1 }, () => {
    p.blob([[-20, 0], [-28, -12], [-12, -12], [2, -10], [2, -24], [12, -30], [20, -22], [16, -8], [12, 4], [-8, 8]], { f: '#fdf6e4' });
    p.poly([[19, -23], [31, -20], [19, -16]], { f: '#f2a23c', d: 0, w: 1.2 });
    p.dot(13, -23, 2);
  });
  // the near bank, a cow and a heron
  p.blob([[-30, 590], [40, 566], [130, 572], [200, 602], [214, 660], [-30, 660]], { f: '#5f8f4f' });
  p.at(94, 604, { flip: on('cow') }, () => {
    for (const x of [-30, -16, 20, 32]) p.rect(x - 4, -8, 8, 30, { f: '#f5ead6', d: 1 });
    p.line([[42, -34], [54, -22], [50, -4]], { curve: true, w: 3 });
    p.blob([[-38, -42], [34, -44], [44, -30], [40, -6], [-34, -4], [-42, -20]], { f: '#f9f0de' });
    p.blob([[-6, -43], [18, -43], [20, -26], [4, -20], [-8, -30]], { f: '#7a4a3a', s: false, d: 0 });
    p.blob([[26, -22], [40, -20], [38, -8], [26, -8]], { f: '#7a4a3a', s: false, d: 0 });
    for (const k of [-1, 1]) p.poly([[-48 + k * 12, -52], [-48 + k * 20, -66], [-48 + k * 6, -58]], { f: '#e8d9b0', d: 0 });
    p.blob([[-64, -50], [-48, -60], [-32, -50], [-36, -28], [-48, -20], [-60, -28]], { f: '#f9f0de' });
    p.ell(-48, -27, 13, 9, { f: '#eeb0a6', d: 0 });
    for (const k of [-1, 1]) {
      p.dot(-48 + k * 8, -44, 2.8);
      p.dot(-48 + k * 5, -27, 1.8);
    }
  });
  for (const [x, y] of [[168, 606], [22, 616], [180, 626]]) for (const k of [-5, 0, 5]) p.line([[x, y + 8], [x + k, y - 8]], { w: 2, s: '#35663a' });
  p.at(528, 600, { flip: on('heron') }, () => {
    p.line([[-2, 0], [-4, 34]], { w: 2.6 });
    p.line([[6, 0], [8, 34]], { w: 2.6 });
    p.blob([[-14, -4], [-8, -26], [10, -30], [34, -8], [22, 2], [0, 6]], { f: '#8fa9b8' });
    p.taper([[-6, -20], [-18, -42], [-4, -60], [-10, -78]], 11, 7, { f: '#dfe8ea' });
    p.ell(-12, -82, 10, 8, { f: '#dfe8ea' });
    p.poly([[-20, -85], [-46, -76], [-19, -78]], { f: '#f2a23c', d: 0, w: 1.3 });
    p.line([[-6, -88], [10, -92]], { w: 2.6 });
    p.dot(-14, -83, 1.9);
  });
  lantern(p, 574, 470, { s: 1, c: '#4b3040' });
  p.line([[574, 440], [574, 458]], { w: 2.4 });
}
