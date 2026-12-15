// Where everything hangs on the 1280 by 800 stage, and which way round each picture hangs.
import { PIC_W, PIC_H } from './painter.js';

export const STAGE_W = 1280;
export const STAGE_H = 800;
export const PIC_SCALE = 0.9;
const w = PIC_W * PIC_SCALE;
const h = PIC_H * PIC_SCALE;

/** The two pictures, left and right of the candle. flipX / flipY: hung back to front, hung upside down. */
export const PANELS = [
  { x: 25, y: 79, w, h, flipX: false, flipY: false },
  { x: STAGE_W - 25 - w, y: 79, w, h, flipX: false, flipY: false },
];

export const CANDLE = { x: 640, base: 606, full: 268, width: 46 };

/** Turn the right-hand picture; the left always hangs straight. */
export const turnRight = ({ flipX = false, flipY = false } = {}) => Object.assign(PANELS[1], { flipX, flipY });

/** Where a point of the picture shows on the stage. Slips, marks and moths all think in picture coordinates. */
export function toStage(panel, x, y) {
  const p = PANELS[panel];
  return [p.x + (p.flipX ? PIC_W - x : x) * PIC_SCALE, p.y + (p.flipY ? PIC_H - y : y) * PIC_SCALE];
}

/** Which picture, and where on it, a stage point falls; null outside both. */
export function toPicture(sx, sy) {
  for (let panel = 0; panel < 2; panel++) {
    const p = PANELS[panel];
    if (sx < p.x || sx >= p.x + p.w || sy < p.y || sy >= p.y + p.h) continue;
    const [x, y] = [(sx - p.x) / PIC_SCALE, (sy - p.y) / PIC_SCALE];
    return { panel, x: p.flipX ? PIC_W - x : x, y: p.flipY ? PIC_H - y : y };
  }
  return null;
}
