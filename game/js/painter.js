// Turns a scene and a set of forger's slips into a finished picture on a canvas.
import { Pen, paperGrain } from './pen.js';

export const PIC_W = 600;
export const PIC_H = 640;

/** Paint `scene` at `scale`, with every slip id in `slips` applied (none at all for the true picture). */
export function paintPicture(canvas, scene, slips = [], scale = 1, { grain = true } = {}) {
  canvas.width = Math.round(PIC_W * scale);
  canvas.height = Math.round(PIC_H * scale);
  const ctx = canvas.getContext('2d', { willReadFrequently: !grain });
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  const set = new Set(slips);
  scene.draw(new Pen(ctx), (id) => set.has(id));
  if (grain) paperGrain(ctx, PIC_W, PIC_H);
  return canvas;
}
