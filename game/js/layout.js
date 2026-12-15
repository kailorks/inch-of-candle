// Where everything hangs on the 1280 by 800 stage, and which way round each picture hangs.
import { PIC_W, PIC_H } from './painter.js';

export const STAGE_W = 1280;
export const STAGE_H = 800;
export const PIC_SCALE = 0.9;
const w = PIC_W * PIC_SCALE;
const h = PIC_H * PIC_SCALE;

/**
 * The two pictures, left and right of the candle. flipX / flipY: hung back to front, hung upside down.
 * quarters: for a picture cut in four, the place each piece now hangs in; otherwise null.
 */
export const PANELS = [
  { x: 25, y: 79, w, h, flipX: false, flipY: false, quarters: null },
  { x: STAGE_W - 25 - w, y: 79, w, h, flipX: false, flipY: false, quarters: null },
];

export const CANDLE = { x: 640, base: 606, full: 268, width: 46 };

/** Turn or cut the right-hand picture; the left always hangs straight. */
export const turnRight = ({ flipX = false, flipY = false } = {}, quarters = null) => Object.assign(PANELS[1], { flipX, flipY, quarters });

/** Move a point with its quarter: `places` says where the quarter it lies in should go. */
function withQuarter(x, y, places) {
  const from = (x >= PIC_W / 2 ? 1 : 0) + (y >= PIC_H / 2 ? 2 : 0);
  const to = places[from];
  return [x + (((to & 1) - (from & 1)) * PIC_W) / 2, y + (((to >> 1) - (from >> 1)) * PIC_H) / 2];
}

/** Where a point of the scene lies on its own canvas, which differs only when the canvas was cut up. */
export function onCanvas(panel, x, y) {
  const { quarters } = PANELS[panel];
  return quarters ? withQuarter(x, y, quarters) : [x, y];
}

/** Where a point of the picture shows on the stage. Slips, marks and moths all think in picture coordinates. */
export function toStage(panel, sceneX, sceneY) {
  const p = PANELS[panel];
  const [x, y] = onCanvas(panel, sceneX, sceneY);
  return [p.x + (p.flipX ? PIC_W - x : x) * PIC_SCALE, p.y + (p.flipY ? PIC_H - y : y) * PIC_SCALE];
}

/** Which picture, and where on it, a stage point falls; null outside both. */
export function toPicture(sx, sy) {
  for (let panel = 0; panel < 2; panel++) {
    const p = PANELS[panel];
    if (sx < p.x || sx >= p.x + p.w || sy < p.y || sy >= p.y + p.h) continue;
    const [x, y] = [(sx - p.x) / PIC_SCALE, (sy - p.y) / PIC_SCALE];
    if (p.quarters) {
      const [a, b] = withQuarter(x, y, [0, 1, 2, 3].map((place) => p.quarters.indexOf(place)));
      return { panel, x: a, y: b };
    }
    return { panel, x: p.flipX ? PIC_W - x : x, y: p.flipY ? PIC_H - y : y };
  }
  return null;
}
