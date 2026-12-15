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

/** Cut a painted picture into quarters and put each one where `places` says, with a dark gap along the cuts. */
export function cutInFour(canvas, places) {
  const [w, h] = [canvas.width / 2, canvas.height / 2];
  const whole = document.createElement('canvas');
  [whole.width, whole.height] = [canvas.width, canvas.height];
  whole.getContext('2d').drawImage(canvas, 0, 0);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  places.forEach((to, from) => ctx.drawImage(whole, (from & 1) * w, (from >> 1) * h, w, h, (to & 1) * w, (to >> 1) * h, w, h));
  const gap = canvas.width / 90;
  for (const [colour, wide] of [['#fdf1d0', gap * 1.7], ['#2a1220', gap]]) {
    ctx.fillStyle = colour;
    ctx.fillRect(w - wide / 2, 0, wide, h * 2);
    ctx.fillRect(0, h - wide / 2, w * 2, wide);
  }
}
