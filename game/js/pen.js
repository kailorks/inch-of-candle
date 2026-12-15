// Pen and gouache: every picture in the sale is drawn with this one hand.
// All wobble comes from a hash of the shape's own coordinates, so a shape that is the same in both pictures
// is the same to the pixel, and only a forger's slip can make the two differ.

export const INK = '#2a1a22';

export function hash(a, b = 0, c = 0) {
  let h = (Math.round(a * 8) * 374761393 + Math.round(b * 8) * 668265263 + Math.round(c * 8) * 2147483647) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h = Math.imul(h ^ (h >>> 16), 2246822519);
  return ((h ^ (h >>> 15)) >>> 0) / 4294967296;
}

const toRgb = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

export function mix(a, b, t) {
  const A = toRgb(a);
  const B = toRgb(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('');
}
export const lighter = (c, t = 0.25) => mix(c, '#fff6df', t);
export const darker = (c, t = 0.25) => mix(c, '#23142b', t);

const wob = (x, y, k, amt) => (hash(x, y, k) - 0.5) * 2 * amt;

export class Pen {
  constructor(ctx) {
    this.ctx = ctx;
    this.ink = INK;
  }

  /** Draw a group in its own coordinates: placed at x,y, scaled, turned (radians) and perhaps mirrored. */
  at(x, y, opt, draw) {
    const c = this.ctx;
    const { s = 1, r = 0, flip = false, a = 1 } = opt || {};
    c.save();
    c.translate(x, y);
    if (r) c.rotate(r);
    c.scale(flip ? -s : s, s);
    if (a !== 1) c.globalAlpha *= a;
    draw(this);
    c.restore();
  }

  clip(path, draw) {
    this.ctx.save();
    this.ctx.clip(path);
    draw(this);
    this.ctx.restore();
  }

  // ---- path makers -------------------------------------------------------------------------------------------

  polyPath(pts, closed = true, j = 0.7) {
    const p = new Path2D();
    const n = pts.length;
    p.moveTo(pts[0][0], pts[0][1]);
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const [x0, y0] = pts[i];
      const [x1, y1] = pts[(i + 1) % n];
      const len = Math.hypot(x1 - x0, y1 - y0) || 1;
      const k = wob(x0 + x1, y0 + y1, i, Math.min(j * 1.6, len * 0.02 + 0.2));
      p.quadraticCurveTo((x0 + x1) / 2 - ((y1 - y0) / len) * k, (y0 + y1) / 2 + ((x1 - x0) / len) * k, x1, y1);
    }
    if (closed) p.closePath();
    return p;
  }

  curvePath(pts, closed = true) {
    const p = new Path2D();
    const n = pts.length;
    const at = (i) => (closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
    p.moveTo(pts[0][0], pts[0][1]);
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
      p.bezierCurveTo(b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6, c[0], c[1]);
    }
    if (closed) p.closePath();
    return p;
  }

  ellPath(x, y, rx, ry, r = 0) {
    const pts = [];
    const n = 10;
    for (let i = 0; i < n; i++) {
      const t = (i / n) * Math.PI * 2;
      const k = 1 + wob(x + i * 3, y - i, rx, 0.014);
      const px = Math.cos(t) * rx * k;
      const py = Math.sin(t) * ry * k;
      pts.push([x + px * Math.cos(r) - py * Math.sin(r), y + px * Math.sin(r) + py * Math.cos(r)]);
    }
    return this.curvePath(pts);
  }

  roundPath(x, y, w, h, r) {
    const p = new Path2D();
    p.roundRect(x, y, w, h, r);
    return p;
  }

  // ---- the one way a shape reaches the paper -----------------------------------------------------------------
  // f fill, s stroke colour (false for none), w line width, d depth of the shaded rim (0 for flat),
  // hatch true for pen hatching inside the shaded rim.

  put(path, o = {}, size = 40) {
    const c = this.ctx;
    const { f, s = this.ink, w = 1.7, d = Math.min(9, size * 0.13), hatch = size > 46 } = o;
    if (f) {
      c.fillStyle = f;
      c.fill(path);
      if (d > 0.6) {
        c.save();
        c.clip(path);
        const rim = new Path2D();
        rim.rect(-2000, -2000, 5000, 5000);
        rim.addPath(path, new DOMMatrix([1, 0, 0, 1, -d, -d * 0.9]));
        c.save();
        c.clip(rim, 'evenodd');
        c.fillStyle = 'rgba(52,18,60,.2)';
        c.fill(path);
        if (hatch) this.hatch(o.box, d);
        c.restore();
        const lit = new Path2D();
        lit.rect(-2000, -2000, 5000, 5000);
        lit.addPath(path, new DOMMatrix([1, 0, 0, 1, d * 0.55, d * 0.5]));
        c.fillStyle = 'rgba(255,246,214,.26)';
        c.fill(lit, 'evenodd');
        c.restore();
      }
    }
    if (s) {
      c.strokeStyle = s;
      c.lineWidth = w;
      c.lineJoin = 'round';
      c.lineCap = 'round';
      c.stroke(path);
    }
    return path;
  }

  hatch(box, d) {
    if (!box) return;
    const c = this.ctx;
    const [x, y, w, h] = box;
    c.strokeStyle = 'rgba(42,20,40,.3)';
    c.lineWidth = 0.8;
    c.beginPath();
    const gap = 5;
    for (let k = -h; k < w; k += gap) {
      c.moveTo(x + k + wob(k, x, 1, 0.8), y + h);
      c.lineTo(x + k + h * 0.9, y + wob(k, y, 2, 2));
    }
    c.stroke();
  }

  // ---- shapes ------------------------------------------------------------------------------------------------

  poly(pts, o = {}) {
    const box = bounds(pts);
    return this.put(this.polyPath(pts), { box, ...o }, Math.min(box[2], box[3]));
  }

  blob(pts, o = {}) {
    const box = bounds(pts);
    return this.put(this.curvePath(pts), { box, ...o }, Math.min(box[2], box[3]));
  }

  rect(x, y, w, h, o = {}) {
    if (o.r) return this.put(this.roundPath(x, y, w, h, o.r), { box: [x, y, w, h], ...o }, Math.min(w, h));
    return this.poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], o);
  }

  ell(x, y, rx, ry = rx, o = {}) {
    return this.put(this.ellPath(x, y, rx, ry, o.rot || 0), { box: [x - rx, y - ry, rx * 2, ry * 2], ...o }, Math.min(rx, ry) * 2);
  }

  line(pts, o = {}) {
    const path = o.curve ? this.curvePath(pts, false) : this.polyPath(pts, false);
    const c = this.ctx;
    c.lineCap = o.cap || 'round';
    c.lineJoin = 'round';
    c.strokeStyle = o.s || this.ink;
    c.lineWidth = o.w || 1.7;
    c.stroke(path);
    return path;
  }

  /** A tube: a thick coloured stroke with an ink edge, for limbs, pipes, ropes and stems. */
  tube(pts, w, f, o = {}) {
    const path = o.straight ? this.polyPath(pts, false) : this.curvePath(pts, false);
    const c = this.ctx;
    c.lineCap = o.cap || 'round';
    c.lineJoin = 'round';
    c.strokeStyle = this.ink;
    c.lineWidth = w + (o.ow ?? 3.2);
    c.stroke(path);
    c.strokeStyle = f;
    c.lineWidth = w;
    c.stroke(path);
    if (w > 5) {
      c.save();
      c.translate(-w * 0.16, -w * 0.18);
      c.strokeStyle = 'rgba(255,246,214,.28)';
      c.lineWidth = w * 0.32;
      c.stroke(path);
      c.restore();
    }
    return path;
  }

  /** A limb that thins from width w0 to w1 along a smooth line: tails, necks, tentacles, ribbons of smoke. */
  taper(pts, w0, w1, o = {}) {
    const n = pts.length;
    const at = (i) => pts[Math.max(0, Math.min(n - 1, i))];
    const spine = [];
    for (let i = 0; i < n - 1; i++) for (let k = 0; k < 6; k++) {
      const t = k / 6;
      const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
      spine.push([0, 1].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t * t * t)));
    }
    spine.push(pts[n - 1]);
    const left = [];
    const right = [];
    spine.forEach(([x, y], i) => {
      const [x0, y0] = spine[Math.max(0, i - 1)];
      const [x1, y1] = spine[Math.min(spine.length - 1, i + 1)];
      const len = Math.hypot(x1 - x0, y1 - y0) || 1;
      const half = (w0 + ((w1 - w0) * i) / (spine.length - 1)) / 2;
      left.push([x - ((y1 - y0) / len) * half, y + ((x1 - x0) / len) * half]);
      right.unshift([x + ((y1 - y0) / len) * half, y - ((x1 - x0) / len) * half]);
    });
    return this.put(this.curvePath([...left, ...right]), { d: Math.min(w0, w1) * 0.3 + 2, hatch: false, ...o });
  }

  dot(x, y, r, f = this.ink) {
    const c = this.ctx;
    c.fillStyle = f;
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
  }

  star(x, y, r, o = {}, n = 5, inner = 0.45, rot = -Math.PI / 2) {
    const pts = [];
    for (let i = 0; i < n * 2; i++) {
      const k = i % 2 ? r * inner : r;
      const t = rot + (i * Math.PI) / n;
      pts.push([x + Math.cos(t) * k, y + Math.sin(t) * k]);
    }
    return this.poly(pts, { d: 0, ...o });
  }

  text(str, x, y, size, o = {}) {
    const c = this.ctx;
    c.font = `${o.style || 'bold'} ${size}px "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif`;
    c.textAlign = o.align || 'center';
    c.textBaseline = 'middle';
    c.fillStyle = o.f || this.ink;
    c.fillText(str, x, y);
  }

  // ---- washes, for skies, walls and water --------------------------------------------------------------------

  wash(x, y, w, h, stops) {
    const g = this.ctx.createLinearGradient(0, y, 0, y + h);
    stops.forEach(([t, col]) => g.addColorStop(t, col));
    this.ctx.fillStyle = g;
    this.ctx.fillRect(x, y, w, h);
  }

  glow(x, y, r, col, a = 0.6) {
    const [R, G, B] = toRgb(col);
    const g = this.ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${R},${G},${B},${a})`);
    g.addColorStop(0.45, `rgba(${R},${G},${B},${a * 0.38})`);
    g.addColorStop(1, `rgba(${R},${G},${B},0)`);
    this.ctx.fillStyle = g;
    this.ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  /** Loose brush dabs inside a box: foliage, snow, stones, anything that should look worked by hand. */
  dabs(x, y, w, h, n, draw, seed = 1) {
    for (let i = 0; i < n; i++) {
      const u = hash(i * 3.1, seed, x);
      const v = hash(i * 7.7, seed + 5, y);
      draw(x + u * w, y + v * h, hash(i, seed, 9), i);
    }
  }
}

function bounds(pts) {
  let [x0, y0, x1, y1] = [1e9, 1e9, -1e9, -1e9];
  for (const [x, y] of pts) {
    x0 = Math.min(x0, x);
    y0 = Math.min(y0, y);
    x1 = Math.max(x1, x);
    y1 = Math.max(y1, y);
  }
  return [x0, y0, x1 - x0, y1 - y0];
}

/** Paper tooth and a warm edge laid over the finished picture; the same sheet on both sides. */
export function paperGrain(ctx, w, h) {
  const t = document.createElement('canvas');
  t.width = t.height = 220;
  const g = t.getContext('2d');
  const img = g.createImageData(220, 220);
  for (let i = 0; i < 220 * 220; i++) {
    const v = hash(i % 220, (i / 220) | 0, 77);
    const fibre = hash(((i % 220) / 9) | 0, (i / 220) | 0, 31);
    const k = v * 0.7 + fibre * 0.3;
    img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = k > 0.5 ? 255 : 40;
    img.data[i * 4 + 3] = Math.abs(k - 0.5) * 46;
  }
  g.putImageData(img, 0, 0);
  ctx.save();
  ctx.fillStyle = ctx.createPattern(t, 'repeat');
  ctx.globalCompositeOperation = 'soft-light';
  ctx.fillRect(0, 0, w, h);
  ctx.globalCompositeOperation = 'multiply';
  const v = ctx.createRadialGradient(w / 2, h / 2, h * 0.42, w / 2, h / 2, h * 0.78);
  v.addColorStop(0, 'rgba(255,255,255,0)');
  v.addColorStop(1, 'rgba(120,72,60,.34)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}
