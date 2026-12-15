// Tansy and her sisters: moths that circle the flame until called, then go and look at a slip for you.
import { Pen, hash } from './pen.js';
import { PANELS, toStage } from './layout.js';
import { flamePoint } from './candle.js';

const FLIGHT = 0.9; // seconds from the candle to the picture
const STAY = 6;

export class Moths {
  constructor() {
    this.errand = null;
  }

  /** Send one out. The first visit circles loosely, off-centre; an exact one lands on the slip itself. */
  send({ slip, exact }, time) {
    const { x, y } = slip.region;
    const a = hash(x, y) * Math.PI * 2;
    const off = exact ? 0 : 34;
    this.errand = { x: x + Math.cos(a) * off, y: y + Math.sin(a) * off, r: exact ? 12 : 74, exact, slip, from: time };
  }

  recall(slip) {
    if (this.errand?.slip === slip) this.errand = null;
  }

  draw(ctx, time, sale) {
    const [fx, fy] = flamePoint(sale.mode === 'daylight' ? 0.85 : sale.share);
    for (let i = 0; i < sale.moths; i++) {
      const t = time * (1.5 + i * 0.22) + i * 2.1;
      moth(ctx, fx + Math.cos(t) * (34 + i * 5), fy - 8 + Math.sin(t * 1.3) * 25, 0.62, time + i, Math.cos(t) * 0.5);
    }
    const e = this.errand;
    if (!e) return;
    const age = time - e.from;
    if (age > FLIGHT + STAY) {
      this.errand = null;
      return;
    }
    for (const panel of [0, 1]) this.visit(ctx, panel, e, age, time, fx, fy);
  }

  visit(ctx, panel, e, age, time, fx, fy) {
    const [cx, cy] = toStage(panel, e.x, e.y);
    const k = Math.min(1, age / FLIGHT);
    const s = k * k * (3 - 2 * k);
    const spin = time * 2.2;
    const tx = cx + Math.cos(spin) * e.r * 0.8;
    const ty = cy + Math.sin(spin) * e.r * 0.66;
    if (k === 1) {
      const fade = Math.min(1, (FLIGHT + STAY - age) / 0.8);
      const R = e.r + 26;
      const f = PANELS[panel];
      ctx.save();
      ctx.beginPath();
      ctx.rect(f.x, f.y, f.w, f.h);
      ctx.clip();
      const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, R);
      g.addColorStop(0, `rgba(255,244,180,${0.26 * fade})`);
      g.addColorStop(0.7, `rgba(255,226,130,${0.22 * fade})`);
      g.addColorStop(1, 'rgba(255,226,130,0)');
      ctx.fillStyle = g;
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
      ctx.strokeStyle = `rgba(255,236,160,${0.9 * fade})`;
      ctx.lineWidth = 2.2;
      ctx.setLineDash([3, 8]);
      ctx.beginPath();
      ctx.arc(cx, cy, e.r + 8, 0, 7);
      ctx.stroke();
      ctx.setLineDash([]);
      for (let i = 0; i < 9; i++) {
        const q = spin - i * 0.17;
        ctx.fillStyle = `rgba(255,250,214,${(0.95 - i * 0.1) * fade})`;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(q) * e.r * 0.8, cy + Math.sin(q) * e.r * 0.66, 3.6 - i * 0.3, 0, 7);
        ctx.fill();
      }
      ctx.restore();
    }
    moth(ctx, fx + (tx - fx) * s, fy + (ty - fy) * s - Math.sin(k * Math.PI) * 60, 1.15, time, 0.3);
  }
}

export function moth(ctx, x, y, s, time, tilt = 0) {
  const p = new Pen(ctx);
  const beat = 0.35 + Math.abs(Math.sin(time * 15)) * 0.65;
  p.at(x, y, { s, r: tilt }, () => {
    for (const k of [-1, 1]) {
      p.blob([[0, -3], [k * 14 * beat, -15], [k * 25 * beat, -8], [k * 17 * beat, 4], [k * 2, 4]], { f: '#fbe9bd', w: 1.5, d: 2, hatch: false });
      p.blob([[0, 3], [k * 13 * beat, 5], [k * 12 * beat, 16], [k * 3, 10]], { f: '#e9b56a', w: 1.3, d: 1, hatch: false });
      p.dot(k * 15 * beat, -6, 2.8, '#b5473c');
      p.line([[0, -8], [k * 7, -17]], { w: 1.2 });
    }
    p.ell(0, 1, 3.6, 9, { f: '#c98f5a', w: 1.4, d: 1 });
  });
}
