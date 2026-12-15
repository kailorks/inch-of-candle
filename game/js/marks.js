// What a press of the seal leaves behind: an ink ring and a numbered wax seal for a find, soot for a miss.
import { Pen, hash, darker } from './pen.js';
import { forgerOf } from './forgers.js';
import { PIC_SCALE, PANELS, toStage } from './layout.js';

const WAX = '#c8232c';
const ease = (k) => 1 - (1 - k) ** 3;
const clamp = (v) => Math.max(0, Math.min(1, v));

/** Every find, on both pictures. A fresh mark draws its ring, then the seal comes down. */
export function drawFinds(ctx, sale, time) {
  sale.found.forEach((slip, i) => {
    for (const panel of [0, 1]) drawFind(ctx, panel, slip, i + 1, time - (slip.markedAt ?? -9));
  });
}

function drawFind(ctx, panel, slip, number, age) {
  const [x, y] = toStage(panel, slip.region.x, slip.region.y);
  const rx = slip.region.rx * PIC_SCALE + 3;
  const ry = slip.region.ry * PIC_SCALE + 3;
  ring(ctx, x, y, rx, ry, ease(clamp(age / 0.35)), WAX);
  const k = clamp((age - 0.12) / 0.22);
  if (k <= 0) return;
  const [sx, sy] = sealSpot(panel, x, y, rx, ry);
  seal(ctx, sx, sy, 15 * (2.4 - 1.4 * ease(k)), number, k);
  if (age < 0.9) splash(ctx, sx, sy, (age - 0.2) / 0.7, number);
}

/** The seal sits on the ring's shoulder, nudged to stay inside the picture. */
function sealSpot(panel, x, y, rx, ry) {
  const f = PANELS[panel];
  let sx = x + rx * 0.76 + 5;
  if (sx > f.x + f.w - 16) sx = x - rx * 0.76 - 5;
  return [Math.max(f.x + 16, sx), Math.max(f.y + 16, y - ry * 0.76 - 5)];
}

function ring(ctx, x, y, rx, ry, k, colour, dash) {
  if (k <= 0) return;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (dash) ctx.setLineDash(dash);
  for (const [c, w] of [['rgba(255,248,226,.95)', 7.5], [colour, 3.8]]) {
    ctx.strokeStyle = c;
    ctx.lineWidth = w;
    ctx.beginPath();
    for (let i = 0; i <= 40; i++) {
      const t = -2.2 + (i / 40) * Math.PI * 2.06 * k;
      const wob = 1 + (hash(x + i, y) - 0.5) * 0.016 + (i / 40) * 0.03;
      ctx.lineTo(x + Math.cos(t) * rx * wob, y + Math.sin(t) * ry * wob);
    }
    ctx.stroke();
  }
  ctx.restore();
}

export function seal(ctx, x, y, r, label, alpha = 1) {
  const p = new Pen(ctx);
  const pts = [];
  for (let i = 0; i < 14; i++) {
    const t = (i / 14) * Math.PI * 2;
    const k = r * (1 + (hash(i, label, 3) - 0.4) * 0.16);
    pts.push([x + Math.cos(t) * k, y + Math.sin(t) * k]);
  }
  ctx.save();
  ctx.globalAlpha = alpha;
  p.blob(pts, { f: WAX, w: 1.8, d: r * 0.2, hatch: false });
  p.ell(x, y, r * 0.7, r * 0.7, { f: '#dd3f3f', s: darker(WAX, 0.4), w: 1.2, d: 0 });
  p.text(String(label), x, y + r * 0.07, r * 1.08, { f: '#fff3d6' });
  ctx.restore();
}

function splash(ctx, x, y, k, seed) {
  if (k <= 0 || k >= 1) return;
  const p = new Pen(ctx);
  for (let i = 0; i < 12; i++) {
    const t = hash(i, seed, 1) * Math.PI * 2;
    const d = (18 + hash(i, seed, 2) * 34) * ease(k);
    p.dot(x + Math.cos(t) * d, y + Math.sin(t) * d + k * k * 12, (3.4 * hash(i, seed, 4) + 1.2) * (1 - k * 0.8), WAX);
  }
}

/** Slips the player never found, shown once the candle is out. */
export function drawMissed(ctx, sale, time) {
  const b = 1 + Math.sin(time * 4) * 0.03;
  for (const { region } of sale.hidden()) {
    for (const panel of [0, 1]) {
      const [x, y] = toStage(panel, region.x, region.y);
      ring(ctx, x, y, (region.rx * PIC_SCALE + 3) * b, (region.ry * PIC_SCALE + 3) * b, 1, '#3f7fd0', [9, 8]);
    }
  }
}

/** A wrong press: a cross in a puff of soot on both pictures, gone in a moment. */
export function drawMisses(ctx, sale, time) {
  const p = new Pen(ctx);
  for (const m of sale.misses) {
    const age = time - (m.markedAt ?? -9);
    if (age > 1.5) continue;
    for (const panel of [0, 1]) {
      const [x, y] = toStage(panel, m.x, m.y);
      ctx.globalAlpha = (1 - age / 1.5) * 0.8;
      for (let i = 0; i < 7; i++) p.dot(x + (hash(i, m.x) - 0.5) * 34 * (0.6 + age), y + (hash(i, m.y) - 0.5) * 26 - age * 14, 8 + hash(i, 2) * 7, 'rgba(50,38,56,.5)');
      ctx.globalAlpha = 1 - age / 1.5;
      for (const [s, w] of [['#fff8e2', 8], ['#3b2a40', 4.4]]) {
        p.line([[x - 11, y - 11], [x + 11, y + 11]], { s, w });
        p.line([[x + 11, y - 11], [x - 11, y + 11]], { s, w });
      }
      ctx.globalAlpha = 1;
    }
  }
}

/** The ribbon that names a fresh find and what it paid. */
export function drawRibbon(ctx, sale, time) {
  const slip = sale.found.at(-1);
  const age = slip ? time - (slip.markedAt ?? -9) : 9;
  if (age < 0.15 || age > 2.4) return;
  const p = new Pen(ctx);
  const panel = slip.markedPanel ?? 0;
  const f = PANELS[panel];
  const label = `${forgerOf(slip.kind).verb}: ${slip.name}`;
  ctx.font = 'bold 17px "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif';
  const w = ctx.measureText(label).width + 78;
  const [cx, cy] = toStage(panel, slip.region.x, slip.region.y);
  const x = Math.max(f.x + w / 2 + 4, Math.min(f.x + f.w - w / 2 - 4, cx));
  const half = slip.region.ry * PIC_SCALE;
  let y = cy + half + 27 - age * 3;
  if (y > f.y + f.h - 18) y = cy - half - 30 - age * 3;
  ctx.save();
  ctx.globalAlpha = clamp((age - 0.15) / 0.15) * clamp((2.4 - age) / 0.4);
  p.poly([[x - w / 2, y - 15], [x + w / 2, y - 15], [x + w / 2 - 7, y], [x + w / 2, y + 15], [x - w / 2, y + 15], [x - w / 2 + 7, y]], { f: '#fdf1d0', w: 2, d: 2, hatch: false });
  p.text(label, x - w / 2 + 16, y + 1, 17, { align: 'left', f: '#3b2030' });
  p.text(`+${slip.paid}`, x + w / 2 - 16, y + 1, 19, { align: 'right', f: '#b5202a' });
  ctx.restore();
}
