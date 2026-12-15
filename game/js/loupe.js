// Looking closely: the twin pointer that shows the same spot in both pictures, and the loupe that enlarges both.
import { Pen } from './pen.js';
import { PANELS, PIC_SCALE, onCanvas, toStage } from './layout.js';

const R = 84;
const ZOOM = 2.1;

/** A faint crosshair ring at the matching place in the other picture (and under the keyboard's eyeglass). */
export function drawTwin(ctx, spot, keyboard) {
  for (const panel of [0, 1]) {
    const here = panel === spot.panel;
    if (here && !keyboard) continue;
    const [x, y] = toStage(panel, spot.x, spot.y);
    ctx.save();
    for (const [c, w] of [['rgba(40,20,40,.8)', 4.6], [here ? '#ffd65e' : 'rgba(255,248,226,.95)', 2.2]]) {
      ctx.strokeStyle = c;
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.arc(x, y, 17, 0, Math.PI * 2);
      for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        ctx.moveTo(x + a * 11, y + b * 11);
        ctx.lineTo(x + a * 22, y + b * 22);
      }
      ctx.stroke();
    }
    ctx.restore();
  }
}

/** Both pictures enlarged around one spot, each through its own brass-rimmed glass. */
export function drawLoupe(ctx, spot, pictures) {
  const p = new Pen(ctx);
  for (const panel of [0, 1]) {
    const f = PANELS[panel];
    const [x, y] = toStage(panel, spot.x, spot.y);
    const pic = pictures[panel];
    const k = pic.width / f.w;
    p.tube([[x + R * 0.72, y + R * 0.72], [x + R * 1.25, y + R * 1.25]], 15, '#8a4f35', { straight: true });
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, R, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = '#2a1220';
    ctx.fillRect(x - R, y - R, R * 2, R * 2);
    const half = R / ZOOM;
    const [cx, cy] = onCanvas(panel, spot.x, spot.y);
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(f.flipX ? -1 : 1, f.flipY ? -1 : 1);
    ctx.drawImage(pic, (cx * PIC_SCALE - half) * k, (cy * PIC_SCALE - half) * k, half * 2 * k, half * 2 * k, -R, -R, R * 2, R * 2);
    ctx.restore();
    const g = ctx.createLinearGradient(x - R, y - R, x + R, y + R);
    g.addColorStop(0, 'rgba(255,255,255,.28)');
    g.addColorStop(0.4, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - R, y - R, R * 2, R * 2);
    ctx.restore();
    p.ell(x, y, R, R, { s: '#2a1a22', w: 12 });
    p.ell(x, y, R, R, { s: '#e3b04f', w: 7.5 });
    ctx.fillStyle = '#c8232c';
    ctx.fillRect(x - 1, y - 6 * PIC_SCALE, 2, 12 * PIC_SCALE);
    ctx.fillRect(x - 6 * PIC_SCALE, y - 1, 12 * PIC_SCALE, 2);
  }
}
