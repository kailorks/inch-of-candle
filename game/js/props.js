// Things that turn up in more than one picture: lamps, jars, books, birds, plants, bunting, food.
import { lighter, darker, hash } from './pen.js';

export function lantern(p, x, y, o = {}) {
  const { s = 1, c = '#c8483a', lit = true, glass = '#ffd772', glow = 42 } = o;
  p.at(x, y, { s }, () => {
    if (lit) p.glow(0, 14, glow, '#ffcf6a', 0.7);
    p.line([[-7, 2], [-6, -7], [0, -11], [6, -7], [7, 2]], { curve: true, w: 1.8 });
    p.poly([[-9, 4], [9, 4], [12, 24], [-12, 24]], { f: lit ? glass : '#6f6a78' });
    p.line([[0, 4], [0, 24]], { w: 1.2 });
    p.poly([[-12, 4], [0, -5], [12, 4]], { f: c });
    p.rect(-14, 23, 28, 6, { f: c });
    if (lit) p.blob([[-3, 20], [0, 8], [3, 20], [0, 22]], { f: '#fff6cf', s: false, d: 0 });
  });
}

export function paperLantern(p, x, y, r, c, o = {}) {
  if (o.lit !== false) p.glow(x, y, r * 2.4, '#ffc765', 0.55);
  p.ell(x, y, r, r * 0.86, { f: c });
  for (const k of [-0.5, 0, 0.5]) p.ell(x, y, Math.max(1, r * Math.abs(k)), r * 0.86, { w: 0.9, s: darker(c, 0.35) });
  p.rect(x - r * 0.4, y - r * 1.02, r * 0.8, r * 0.22, { f: '#3d2735', d: 0 });
  p.rect(x - r * 0.4, y + r * 0.8, r * 0.8, r * 0.22, { f: '#3d2735', d: 0 });
  p.line([[x, y + r], [x, y + r * 1.5]], { s: '#d9a441', w: 2.4 });
}

export function jar(p, x, y, w, h, c, o = {}) {
  p.rect(x - w / 2, y - h, w, h, { f: '#dfeae0', r: 4 });
  const fill = o.fill ?? 0.7;
  p.rect(x - w / 2 + 2, y - h * fill, w - 4, h * fill - 2, { f: c, r: 3, s: false });
  p.rect(x - w * 0.42, y - h - 5, w * 0.84, 7, { f: o.lid || '#b98646', r: 2 });
  if (o.label) p.rect(x - w * 0.3, y - h * 0.56, w * 0.6, h * 0.28, { f: '#fbf2d8', d: 0, w: 1 });
}

const SPINES = ['#b5473c', '#2f6f73', '#d9a441', '#5b4a7a', '#7a9a52', '#c9744a', '#385a84', '#e7d3a2', '#8b3f57'];
/** A run of books standing on a shelf at y; change maps book number to another colour. */
export function books(p, x, y, w, h, seed = 1, change = {}) {
  let k = 0;
  for (let cx = x; cx < x + w - 5; k++) {
    const bw = Math.min(6 + hash(k, seed, 1) * 8, x + w - cx);
    const bh = h * (0.68 + hash(k, seed, 2) * 0.3);
    const col = change[k] || SPINES[Math.floor(hash(k, seed, 3) * SPINES.length)];
    p.rect(cx, y - bh, bw, bh, { f: col, w: 1.2, d: 1.4, hatch: false });
    if (hash(k, seed, 4) > 0.35) p.line([[cx + 1.5, y - bh * 0.78], [cx + bw - 1.5, y - bh * 0.78]], { s: lighter(col, 0.6), w: 1.4 });
    if (hash(k, seed, 5) > 0.5) p.line([[cx + 1.5, y - bh * 0.2], [cx + bw - 1.5, y - bh * 0.2]], { s: lighter(col, 0.6), w: 1.4 });
    cx += bw;
  }
}

export function bird(p, x, y, o = {}) {
  const { s = 1, c = '#3f6f9a', flip = false, breast = '#f1c27a', sing = false } = o;
  p.at(x, y, { s, flip }, () => {
    p.line([[-2, 0], [-3, 7]], { w: 1.4 });
    p.line([[3, 0], [3, 7]], { w: 1.4 });
    p.poly([[-9, -8], [-25, -13], [-23, -5], [-8, -2]], { f: darker(c, 0.15) });
    p.blob([[-11, -7], [-4, -16], [6, -22], [13, -17], [12, -6], [3, 1], [-6, 0]], { f: c });
    p.blob([[4, -8], [12, -12], [11, -4], [3, 0]], { f: breast, s: false, d: 0 });
    p.blob([[-9, -7], [0, -11], [4, -6], [-4, -2]], { f: darker(c, 0.2), w: 1.1, d: 0 });
    p.poly(sing ? [[13, -18], [21, -20], [15, -14], [20, -12], [12, -12]] : [[13, -17], [21, -14], [12, -12]], { f: '#e8a33a', w: 1.1, d: 0 });
    p.dot(8, -16, 1.8);
  });
}

export function bunting(p, x0, y0, x1, y1, n, cols, sag = 20, change = {}) {
  const at = (t) => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * sag];
  for (let i = 0; i < n; i++) {
    if (change[i] === null) continue;
    const a = at((i + 0.12) / n);
    const b = at((i + 0.88) / n);
    p.poly([a, b, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + Math.abs(b[0] - a[0]) * 1.05]], { f: change[i] || cols[i % cols.length], w: 1.3, d: 2, hatch: false });
  }
  p.line(Array.from({ length: 13 }, (_, i) => at(i / 12)), { curve: true, w: 1.6 });
}

export function pot(p, x, y, w, h, c = '#c9744a') {
  p.poly([[x - w * 0.42, y - h], [x + w * 0.42, y - h], [x + w * 0.3, y], [x - w * 0.3, y]], { f: c });
  p.rect(x - w / 2, y - h - 3, w, h * 0.28, { f: lighter(c, 0.12) });
}

export function leaf(p, x, y, len, w, r, c, o = {}) {
  p.at(x, y, { r }, () => {
    p.blob([[0, 0], [len * 0.35, -w / 2], [len * 0.75, -w * 0.36], [len, 0], [len * 0.75, w * 0.36], [len * 0.35, w / 2]], { f: c, d: Math.min(3, w * 0.2), ...o });
    p.line([[2, 0], [len * 0.88, 0]], { w: 1, s: darker(c, 0.45) });
  });
}

export function flower(p, x, y, r, c, o = {}) {
  const n = o.n || 5;
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2 - Math.PI / 2;
    p.ell(x + Math.cos(t) * r * 0.62, y + Math.sin(t) * r * 0.62, r * 0.46, r * 0.46, { f: c, w: 1.1, d: 1, hatch: false });
  }
  p.ell(x, y, r * 0.36, r * 0.36, { f: o.eye || '#f4c64c', w: 1.1, d: 0 });
}

export function butterfly(p, x, y, s, c, o = {}) {
  p.at(x, y, { s, r: o.r || 0 }, () => {
    for (const k of [-1, 1]) {
      p.blob([[0, -2], [k * 8, -16], [k * 19, -14], [k * 15, -1], [k * 3, 1]], { f: c, d: 1.5 });
      p.blob([[0, 1], [k * 12, 2], [k * 13, 11], [k * 5, 12]], { f: lighter(c, 0.35), d: 1 });
      p.dot(k * 13, -10, 2.2, lighter(c, 0.75));
    }
    p.line([[0, -7], [0, 10]], { w: 3 });
    p.line([[0, -7], [-4, -14]], { w: 1 });
    p.line([[0, -7], [4, -14]], { w: 1 });
  });
}

export function mushroom(p, x, y, s, c, o = {}) {
  p.at(x, y, { s }, () => {
    p.blob([[-6, 0], [-4, -16], [4, -16], [6, 0]], { f: '#f3e4c6' });
    p.blob([[-19, -13], [-13, -27], [0, -32], [13, -27], [19, -13], [0, -10]], { f: c });
    if (o.spots !== false) for (const [a, b, r] of [[-8, -21, 3], [2, -26, 2.6], [10, -18, 2.8]]) p.dot(a, b, r, '#fff4dc');
  });
}

/** A mechanical clock face showing hours:minutes; the hands are the forger's favourite. */
export function clockFace(p, x, y, r, h, m, o = {}) {
  p.ell(x, y, r, r, { f: o.rim || '#c98f3c' });
  p.ell(x, y, r * 0.8, r * 0.8, { f: o.f || '#fbf2da', w: 1.2, d: 2, hatch: false });
  for (let i = 0; i < 12; i++) {
    const t = (i / 12) * Math.PI * 2;
    p.line([[x + Math.cos(t) * r * 0.62, y + Math.sin(t) * r * 0.62], [x + Math.cos(t) * r * 0.72, y + Math.sin(t) * r * 0.72]], { w: i % 3 ? 1 : 2 });
  }
  const hand = (t, l, w) => p.line([[x, y], [x + Math.sin(t) * l, y - Math.cos(t) * l]], { w });
  hand(((h + m / 60) / 12) * Math.PI * 2, r * 0.4, 3);
  hand((m / 60) * Math.PI * 2, r * 0.6, 1.8);
  p.dot(x, y, 2.4, '#b5473c');
}

export function moon(p, x, y, r, o = {}) {
  p.glow(x, y, r * 3.2, '#ffeebb', 0.5);
  if (o.crescent) {
    const a = [];
    for (let i = 0; i <= 10; i++) a.push([x + Math.cos(-1.9 + i * 0.38) * r * (o.flip ? -1 : 1), y + Math.sin(-1.9 + i * 0.38) * r]);
    for (let i = 10; i >= 0; i--) a.push([x + (Math.cos(-1.9 + i * 0.38) * r * 0.55 - r * 0.12) * (o.flip ? -1 : 1), y + Math.sin(-1.9 + i * 0.38) * r * 0.86]);
    p.blob(a, { f: '#ffedb5', d: 2, hatch: false });
  } else {
    p.ell(x, y, r, r, { f: '#ffedb5', hatch: false });
    for (const [a, b, k] of [[-0.35, -0.2, 0.2], [0.3, 0.25, 0.26], [-0.15, 0.45, 0.14], [0.35, -0.4, 0.12]]) p.ell(x + a * r, y + b * r, k * r, k * r * 0.85, { f: '#eecf8a', s: false, d: 0 });
  }
}

export function teapot(p, x, y, s, c, o = {}) {
  p.at(x, y, { s, flip: o.flip }, () => {
    p.tube([[20, -20], [36, -26], [34, -8], [19, -7]], 4, c);
    p.poly([[-20, -14], [-38, -28], [-33, -32], [-17, -22]], { f: c });
    p.blob([[-22, -14], [-14, -30], [14, -30], [22, -14], [14, 0], [-14, 0]], { f: c });
    p.blob([[-13, -29], [0, -37], [13, -29]], { f: lighter(c, 0.15) });
    p.ell(0, -39, 4, 4, { f: o.knob || '#d9a441' });
    if (o.band) p.line([[-22, -15], [0, -11], [22, -15]], { s: o.band, w: 4, curve: true });
  });
}
