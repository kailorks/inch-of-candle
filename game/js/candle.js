// The candle that times the sale: wax, pins, flame and the light it throws. Redrawn every frame on the fx layer.
import { Pen, hash } from './pen.js';
import { PINS } from './sale.js';
import { CANDLE, STAGE_W, STAGE_H } from './layout.js';

const flutter = (t, k) => Math.sin(t * 7.3 + k) * 0.5 + Math.sin(t * 13.1 + k * 2.3) * 0.3 + Math.sin(t * 23.7 + k) * 0.2;

/** Height of the wick's foot above the dish for a share of candle left (0 to 1). */
export const waxHeight = (share) => 22 + CANDLE.full * share;

export const flamePoint = (share) => [CANDLE.x, CANDLE.base - waxHeight(share) - 24];

/** Warm light over the room, dimming and closing in as the candle goes down. */
export function drawLight(ctx, t, share, gust) {
  const [x, y] = flamePoint(share);
  const low = share < 0.28 ? (0.28 - share) / 0.28 : 0;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const r = 210 + flutter(t, 1) * 12 - low * 50;
  const g = ctx.createRadialGradient(x, y, 4, x, y, r);
  g.addColorStop(0, `rgba(255,190,90,${0.5 - gust * 0.3})`);
  g.addColorStop(0.3, 'rgba(255,150,60,.16)');
  g.addColorStop(1, 'rgba(255,130,50,0)');
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
  ctx.restore();
  // the room closes in: dark corners that breathe with the flame
  const dark = 0.1 + low * 0.5 + gust * 0.25;
  const inner = 560 - low * 190 + flutter(t, 4) * (6 + low * 12);
  const v = ctx.createRadialGradient(x, 380, inner, x, 380, inner + 330);
  v.addColorStop(0, 'rgba(18,6,26,0)');
  v.addColorStop(1, `rgba(18,6,26,${dark})`);
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, STAGE_W, STAGE_H);
}

export function drawCandle(ctx, t, sale, gust = 0) {
  const p = new Pen(ctx);
  const { x, base, width } = CANDLE;
  const daylight = sale.mode === 'daylight';
  const share = daylight ? 0.85 : sale.share;
  const h = waxHeight(share);
  const top = base - h;
  const r = width / 2;
  dish(p, x, base);
  // the length already burnt, as a ghost
  ctx.save();
  ctx.setLineDash([3, 6]);
  ctx.strokeStyle = 'rgba(255,226,170,.3)';
  ctx.lineWidth = 1.4;
  ctx.strokeRect(x - r, base - waxHeight(1), width, waxHeight(1) - h);
  ctx.restore();
  // what is left
  const wax = p.curvePath([[x - r, base], [x - r, top + 6], [x - r + 7, top - 3], [x, top + 3], [x + r - 8, top - 4], [x + r, top + 6], [x + r, base], [x, base + 5]]);
  const g = ctx.createLinearGradient(0, top, 0, top + 130);
  g.addColorStop(0, '#ffd78a');
  g.addColorStop(0.35, '#fbeecb');
  g.addColorStop(1, '#efdcb4');
  p.put(wax, { f: g, d: 7, hatch: true, box: [x - r, top, width, h], w: 2 }, 60);
  for (const [k, l] of [[-0.62, 46], [-0.18, 24], [0.34, 62], [0.74, 34]]) {
    const len = Math.min(l, h - 14);
    if (len > 6) p.tube([[x + r * k, top + 5], [x + r * k + 1, top + 5 + len]], 6, '#fdf2d4', { ow: 2 });
  }
  if (!daylight) pins(p, sale.share);
  if (sale.phase === 'out') smoke(p, t, x, top);
  else flame(p, t, x, top, gust, share);
}

function dish(p, x, base) {
  p.ell(x, base + 4, 50, 13, { f: '#b9822f' });
  p.ell(x, base + 1, 40, 8.5, { f: '#e3b04f', d: 0 });
}

/** Three pins stand in the wax; when the flame reaches one it drops into the dish with a ping. */
function pins(p, share) {
  const { x, base, width } = CANDLE;
  const edge = x + width / 2;
  PINS.forEach((at, i) => {
    const y = base - waxHeight(at);
    if (share > at) {
      p.line([[edge - 4, y], [edge + 17, y - 3]], { w: 3.4, s: '#2a1a22' });
      p.line([[edge - 3, y], [edge + 17, y - 3]], { w: 1.8, s: '#e6edf0' });
      p.ell(edge + 20, y - 4, 6.8, 6.8, { f: '#d4332f', d: 1.6, w: 1.6 });
    } else {
      p.at(x - 32 + i * 30, base + 3, { r: 0.4 + i * 0.9 }, () => {
        p.line([[-9, 0], [7, 0]], { w: 2, s: '#8c8f99' });
        p.ell(9, 0, 4, 4, { f: '#8a2f2c', d: 1, w: 1.2 });
      });
    }
  });
}

function flame(p, t, x, top, gust, share) {
  p.line([[x, top + 2], [x + 1.5, top - 6], [x + 0.5, top - 12]], { w: 3.2, s: '#2a1a22', curve: true });
  const low = share < 0.1 ? 0.7 : 1;
  const lean = flutter(t, 2) * 3 + gust * 13;
  const h = (46 + flutter(t, 5) * 5) * (1 - gust * 0.5) * low;
  const w = 11 * low * (1 + gust * 0.2);
  const y = top - 6;
  const tongue = (k, f, s) => p.blob([[x - w * k, y - h * 0.2], [x - w * 0.6 * k + lean * 0.4, y - h * 0.55 * k], [x + lean, y - h * k], [x + w * 0.66 * k + lean * 0.5, y - h * 0.5 * k], [x + w * k, y - h * 0.18], [x, y + 3]], { f, s, d: 0, w: 1.8 });
  tongue(1.06, '#ff9a3c', '#7a2f1a');
  tongue(0.74, '#ffd65e', false);
  tongue(0.44, '#fffbe2', false);
  for (let i = 0; i < 3; i++) {
    const k = (t * 0.6 + hash(i, 3)) % 1;
    p.dot(x + lean + Math.sin(t * 3 + i * 2) * 8, y - h - k * 40, 1.5 * (1 - k) + 0.3, `rgba(255,196,110,${0.8 * (1 - k)})`);
  }
}

function smoke(p, t, x, top) {
  const s = flutter(t * 0.25, 0) * 6;
  p.ctx.globalAlpha = 0.6;
  p.line([[x, top - 6], [x + 6 + s, top - 30], [x - 6 - s, top - 56], [x + 8, top - 88]], { curve: true, s: '#cfc3d6', w: 4 });
  p.ctx.globalAlpha = 1;
}
