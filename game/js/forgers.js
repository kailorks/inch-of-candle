// The four suspects. Each forger has one habit, and the habit is what gives them away.
import { Pen, lighter, darker } from './pen.js';

export const FORGERS = [
  { kind: 'taken', name: 'Magda Pye', habit: 'takes things away', verb: 'Taken', colour: '#4f7fc0', draw: magpie },
  { kind: 'added', name: 'Nan Cuckoo', habit: 'slips extras in', verb: 'Added', colour: '#e0903a', draw: cuckoo },
  { kind: 'dyed', name: 'Vesper Hue', habit: 'changes colours', verb: 'Recoloured', colour: '#6fae4e', draw: chameleon },
  { kind: 'turned', name: 'Harlan Skip', habit: 'turns things round', verb: 'Turned', colour: '#c8507a', draw: hare },
];

export const forgerOf = (kind) => FORGERS.find((f) => f.kind === kind);

/** Paint a suspect's portrait, 100 by 100 units, onto a canvas. */
export function paintPortrait(canvas, forger, scale) {
  canvas.width = canvas.height = Math.round(100 * scale);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  const p = new Pen(ctx);
  p.rect(0, 0, 100, 100, { f: lighter(forger.colour, 0.45), s: false, d: 0 });
  for (let i = 0; i < 7; i++) p.line([[i * 18 - 10, 0], [i * 18 - 30, 100]], { s: lighter(forger.colour, 0.6), w: 5 });
  forger.draw(p);
}

function bust(p, coat, collar) {
  p.blob([[10, 112], [16, 84], [34, 74], [66, 74], [84, 84], [90, 112]], { f: coat });
  for (const k of [-1, 1]) p.poly([[50, 84], [50 + k * 18, 72], [50 + k * 22, 90]], { f: collar });
}

function eye(p, x, y, r, look = 0.8) {
  p.ell(x, y, r, r, { f: '#fff8e2', d: 0, w: 1.6 });
  p.dot(x + look, y + 0.6, r * 0.52);
  p.dot(x + look + r * 0.2, y - r * 0.2, r * 0.2, '#fff');
}

function magpie(p) {
  bust(p, '#2b3350', '#fdf6ea');
  p.blob([[24, 50], [28, 26], [50, 14], [72, 26], [77, 50], [68, 72], [50, 80], [32, 72]], { f: '#2b3350' });
  p.blob([[34, 66], [50, 60], [66, 66], [62, 80], [38, 80]], { f: '#fdf6ea', d: 0 });
  p.blob([[30, 30], [50, 18], [66, 26], [50, 30]], { f: '#4f7fc0', s: false, d: 0 });
  p.poly([[40, 50], [61, 50], [53, 72]], { f: '#4b4558' });
  eye(p, 36, 43, 8, 1.5);
  eye(p, 64, 43, 8, 1.5);
  p.ell(64, 43, 12, 12, { s: '#f2c14e', w: 3 });
  p.line([[75, 48], [82, 74]], { s: '#f2c14e', w: 1.8, curve: true });
}

function cuckoo(p) {
  bust(p, '#7a4632', '#f2c14e');
  p.blob([[24, 52], [28, 28], [50, 17], [72, 28], [77, 52], [68, 72], [50, 78], [32, 72]], { f: '#b9a08c' });
  p.poly([[41, 50], [60, 50], [52, 68]], { f: '#e8a33a' });
  p.line([[43, 56], [58, 56]], { w: 1.4 });
  eye(p, 36, 44, 8, -1.5);
  eye(p, 64, 44, 8, -1.5);
  for (const [x, y] of [[34, 68], [44, 73], [56, 73], [66, 68]]) p.line([[x - 4, y], [x, y + 3], [x + 4, y]], { s: darker('#b9a08c', 0.4), w: 2, curve: true });
  p.ell(50, 24, 29, 6, { f: '#8a3f3a' });
  p.blob([[30, 24], [32, 8], [50, 3], [68, 8], [70, 24]], { f: '#8a3f3a' });
  p.line([[31, 20], [50, 24], [69, 20]], { s: '#f2c14e', w: 5, curve: true });
  p.blob([[66, 20], [78, 6], [84, 10], [72, 22]], { f: '#6fae8b', d: 1 });
}

function chameleon(p) {
  bust(p, '#8a4f9a', '#f5e3b8');
  p.blob([[18, 54], [22, 30], [44, 10], [58, 12], [78, 32], [84, 54], [70, 72], [50, 78], [30, 72]], { f: '#7fbf5a' });
  for (const [x, y, c] of [[40, 24, '#f2c14e'], [52, 20, '#e98a5a'], [62, 28, '#5fb0b8']]) p.ell(x, y, 5, 4, { f: c, s: false, d: 0 });
  for (const x of [30, 70]) {
    p.ell(x, 44, 13, 13, { f: '#a5d277' });
    p.ell(x, 44, 8, 8, { w: 1.2 });
  }
  p.dot(26, 42, 4.2);
  p.dot(75, 47, 4.2);
  p.dot(27, 40.6, 1.4, '#fff');
  p.dot(76, 45.6, 1.4, '#fff');
  p.line([[28, 64], [50, 69], [72, 63]], { curve: true, w: 2.4 });
  // a little paint-box pinned to the lapel
  p.ell(20, 86, 12, 9, { f: '#e7c9a0', d: 1 });
  for (const [x, y, c] of [[14, 84, '#c8443c'], [21, 81, '#f2c14e'], [27, 86, '#4f7fc0']]) p.dot(x, y, 2.8, c);
}

function hare(p) {
  bust(p, '#2f7f83', '#fdf6ea');
  for (const k of [-1, 1]) {
    p.blob([[50 + k * 6, 30], [50 + k * 10, 4], [50 + k * 20, -6], [50 + k * 27, 6], [50 + k * 20, 32]], { f: '#c9a27c' });
    p.blob([[50 + k * 12, 26], [50 + k * 15, 6], [50 + k * 21, 4], [50 + k * 18, 26]], { f: '#eeb0a6', s: false, d: 0 });
  }
  p.blob([[24, 54], [30, 32], [50, 24], [70, 32], [76, 54], [66, 72], [50, 78], [34, 72]], { f: '#c9a27c' });
  p.ell(50, 64, 15, 10, { f: '#f8ead4', s: false, d: 0 });
  eye(p, 37, 48, 7);
  eye(p, 63, 48, 7);
  p.line([[28, 39], [43, 36]], { w: 3 });
  p.line([[57, 38], [72, 42]], { w: 3 });
  p.ell(50, 59, 5, 3.6, { f: '#8a4f4f', d: 0 });
  p.line([[42, 66], [47, 69], [50, 64], [53, 69], [60, 64]], { curve: true, w: 2 });
  p.poly([[34, 84], [50, 89], [66, 84], [66, 96], [50, 91], [34, 96]], { f: '#c8443c' });
}
