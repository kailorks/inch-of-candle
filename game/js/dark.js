// A lot shown by lantern: both pictures in the dark, with one pool of light at the same spot in each.
import { PANELS, PIC_SCALE, toStage } from './layout.js';

const POOL = 118;
const sheet = document.createElement('canvas');

/** Lay darkness over both pictures. `lights` are picture spots {x, y, r}; the candle always lights the inner edge. */
export function drawDark(ctx, time, lights, depth = 1) {
  if (depth <= 0) return;
  const c = sheet.getContext('2d');
  PANELS.forEach((f, panel) => {
    sheet.width = f.w;
    sheet.height = f.h;
    c.fillStyle = `rgba(13,7,30,${0.94 * depth})`;
    c.fillRect(0, 0, f.w, f.h);
    c.globalCompositeOperation = 'destination-out';
    hole(c, panel ? -20 : f.w + 20, 330, 210, 0.42);
    for (const l of lights) {
      const [x, y] = toStage(panel, l.x, l.y);
      hole(c, x - f.x, y - f.y, l.r + Math.sin(time * 7 + l.x) * 2, l.a ?? 1);
    }
    ctx.drawImage(sheet, f.x, f.y);
  });
}

function hole(c, x, y, r, a) {
  const g = c.createRadialGradient(x, y, r * 0.45, x, y, r);
  g.addColorStop(0, `rgba(0,0,0,${a})`);
  g.addColorStop(0.72, `rgba(0,0,0,${a * 0.72})`);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = g;
  c.fillRect(x - r, y - r, r * 2, r * 2);
}

/** What shines in the dark: the player's lantern, a moth on its errand, and every slip already sealed. */
export function lightsFor(sale, spot, errand) {
  const lights = sale.found.map(({ region: r }) => ({ x: r.x, y: r.y, r: Math.max(r.rx, r.ry) * PIC_SCALE + 26, a: 0.8 }));
  if (spot) lights.push({ ...spot, r: POOL });
  if (errand) lights.push({ x: errand.x, y: errand.y, r: errand.r + 46, a: 0.8 });
  return lights;
}
