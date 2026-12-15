// Where everything hangs on the 1280 by 800 stage.
import { PIC_W, PIC_H } from './painter.js';

export const STAGE_W = 1280;
export const STAGE_H = 800;
export const PIC_SCALE = 0.9;
const w = PIC_W * PIC_SCALE;
const h = PIC_H * PIC_SCALE;

/** The two pictures, left and right of the candle. */
export const PANELS = [
  { x: 25, y: 79, w, h },
  { x: STAGE_W - 25 - w, y: 79, w, h },
];

export const CANDLE = { x: 640, base: 620, full: 282, width: 46 };

export const toStage = (panel, x, y) => [PANELS[panel].x + x * PIC_SCALE, PANELS[panel].y + y * PIC_SCALE];

/** Which picture, and where on it, a stage point falls; null outside both. */
export function toPicture(sx, sy) {
  for (let i = 0; i < 2; i++) {
    const p = PANELS[i];
    if (sx >= p.x && sx < p.x + p.w && sy >= p.y && sy < p.y + p.h) return { panel: i, x: (sx - p.x) / PIC_SCALE, y: (sy - p.y) / PIC_SCALE };
  }
  return null;
}
