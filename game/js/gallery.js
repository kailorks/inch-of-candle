// The saleroom itself: wallpaper, picture rail, gilt frames and the bench under them. Painted once per resize.
import { Pen, lighter, darker, hash } from './pen.js';
import { STAGE_W, STAGE_H, PANELS } from './layout.js';

const WALL = '#4a2342';
const GILT = '#d9a441';

export function paintRoom(canvas, scale) {
  const p = open(canvas, scale);
  wallpaper(p);
  p.rect(-8, -8, STAGE_W + 16, 66, { f: '#2c1430', s: false, d: 0 });
  p.rect(-8, 54, STAGE_W + 16, 9, { f: '#8a5638', d: 2 });
  drapes(p);
  PANELS.forEach((f) => frame(p, f.x, f.y, f.w, f.h));
  // the auctioneer's bench
  p.rect(-8, 674, STAGE_W + 16, 150, { f: '#5b332c', d: 0 });
  for (let i = 0; i < 34; i++) {
    const [x, y] = [hash(i, 3) * 1280, 690 + hash(i, 5) * 106];
    p.line([[x, y], [x + 60 + hash(i, 7) * 160, y + 2]], { s: '#6f4136', w: 1.6 });
  }
  p.rect(-8, 671, STAGE_W + 16, 10, { f: '#a5633f', d: 3 });
}

/** The same room for the catalogue page: a whole wall, with a frame around every lot. */
export function paintHall(canvas, scale, frames) {
  const p = open(canvas, scale);
  wallpaper(p);
  p.rect(-8, -8, STAGE_W + 16, 24, { f: '#2c1430', s: false, d: 0 });
  p.rect(-8, 14, STAGE_W + 16, 8, { f: '#8a5638', d: 2 });
  p.rect(-8, 742, STAGE_W + 16, 70, { f: '#5b332c', d: 0 });
  p.rect(-8, 738, STAGE_W + 16, 11, { f: '#a5633f', d: 3 });
  for (const f of frames) frame(p, f.x, f.y, f.w, f.h, 10);
}

function open(canvas, scale) {
  canvas.width = Math.round(STAGE_W * scale);
  canvas.height = Math.round(STAGE_H * scale);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  return new Pen(ctx);
}

function wallpaper(p) {
  p.wash(0, 0, STAGE_W, STAGE_H, [[0, '#3a1a38'], [0.5, WALL], [1, '#381a36']]);
  const tone = { f: lighter(WALL, 0.09), s: darker(WALL, 0.22), w: 1, d: 0 };
  for (let r = 0; r < 12; r++) {
    for (let c = 0; c < 17; c++) {
      p.at(c * 80 + (r % 2) * 40, r * 72 + 10, { s: 0.9 }, () => {
        for (const k of [-1, 1]) {
          p.blob([[0, -26], [k * 12, -14], [k * 8, 2], [k * 18, 10], [k * 7, 18], [0, 8]], tone);
          p.blob([[k * 4, 22], [k * 22, 20], [k * 26, 34], [k * 12, 30]], tone);
        }
        p.ell(0, -32, 4, 5, tone);
      });
    }
  }
}

/** Dark curtains behind the candle, so the flame is the brightest thing in the room. */
function drapes(p) {
  p.rect(584, 62, 112, 612, { f: '#2f1634', d: 0, s: false });
  for (let i = 0; i < 7; i++) p.poly([[584 + i * 16, 63], [600 + i * 16, 63], [602 + i * 16, 360], [600 + i * 16, 674], [584 + i * 16, 674], [586 + i * 16, 360]], { f: i % 2 ? '#3b1c40' : '#33183a', s: '#200d26', w: 1.2, d: 3, hatch: false });
}

function frame(p, x, y, w, h, t = 14) {
  const c = p.ctx;
  c.save();
  c.shadowColor = 'rgba(10,2,14,.7)';
  c.shadowBlur = 22;
  c.shadowOffsetY = 9;
  c.fillStyle = GILT;
  c.fillRect(x - t, y - t, w + t * 2, h + t * 2);
  c.restore();
  const [X, Y] = [x + w, y + h];
  p.poly([[x - t, y - t], [X + t, y - t], [X, y], [x, y]], { f: lighter(GILT, 0.3), d: 0, w: 2 });
  p.poly([[X + t, y - t], [X + t, Y + t], [X, Y], [X, y]], { f: darker(GILT, 0.1), d: 0, w: 2 });
  p.poly([[X + t, Y + t], [x - t, Y + t], [x, Y], [X, Y]], { f: darker(GILT, 0.22), d: 0, w: 2 });
  p.poly([[x - t, Y + t], [x - t, y - t], [x, y], [x, Y]], { f: GILT, d: 0, w: 2 });
  const m = t / 2;
  beads(p, t, x, y - m, X, y - m);
  beads(p, t, x, Y + m, X, Y + m);
  beads(p, t, x - m, y, x - m, Y);
  beads(p, t, X + m, y, X + m, Y);
  for (const [cx, cy] of [[x - m, y - m], [X + m, y - m], [x - m, Y + m], [X + m, Y + m]]) {
    p.star(cx, cy, t, { f: '#f2c765', w: 1.6 }, 8, 0.72);
    p.ell(cx, cy, t * 0.36, t * 0.36, { f: '#c8443c', w: 1.2, d: 1 });
  }
  p.rect(x, y, w, h, { s: '#2a1220', w: 2 });
}

function beads(p, t, x0, y0, x1, y1) {
  const n = Math.round(Math.hypot(x1 - x0, y1 - y0) / 15);
  for (let i = 0; i <= n; i++) p.ell(x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n, t * 0.19, t * 0.19, { f: '#f7dc94', w: 0.8, d: 0, s: '#7a4f1c' });
}
