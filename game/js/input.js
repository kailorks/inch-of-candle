// Mouse and keyboard, turned into the few things a player can do.
import { PANELS, toPicture, toStage } from './layout.js';

const ARROWS = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], KeyW: [0, -1], KeyS: [0, 1], KeyA: [-1, 0], KeyD: [1, 0] };

export class Input {
  /** `act` holds the callbacks: press(spot), moth(), loupe(), accuse(index), pause(), mute(). */
  constructor(stage, toStagePoint, act) {
    this.spot = null; // where the player is looking: {panel, x, y} in picture coordinates
    this.keyboard = false;
    this.glass = false; // loupe held down with the right button or Shift
    this.held = new Map();
    const at = (e) => toPicture(...toStagePoint(e));

    stage.addEventListener('pointermove', (e) => {
      this.spot = at(e);
      this.keyboard = false;
    });
    stage.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      this.spot = at(e);
      this.keyboard = false;
      if (e.button === 2) this.glass = true;
      else if (e.button === 0 && this.spot) act.press(this.spot);
    });
    addEventListener('pointerup', (e) => e.button === 2 && (this.glass = false));
    stage.addEventListener('pointerleave', () => !this.keyboard && (this.spot = null));
    stage.addEventListener('contextmenu', (e) => e.preventDefault());

    addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (ARROWS[e.code]) {
        if (!this.held.has(e.code)) this.held.set(e.code, 0);
        this.keyboard = true;
        this.spot ||= { panel: 0, x: 300, y: 320 };
        e.preventDefault();
      }
      if (e.key === 'Shift') this.glass = true;
      if (e.repeat) return;
      const onButton = document.activeElement?.tagName === 'BUTTON' && !this.keyboard;
      if ((e.code === 'Space' || e.code === 'Enter') && !onButton) {
        e.preventDefault();
        if (this.spot) act.press(this.spot);
      } else if (e.code === 'KeyH') act.moth();
      else if (e.code === 'KeyL') act.loupe();
      else if (e.code === 'KeyP' || e.code === 'Escape') act.pause();
      else if (e.code === 'KeyM') act.mute();
      else if (/^Digit[1-4]$/.test(e.code)) act.accuse(Number(e.code[5]) - 1);
    });
    addEventListener('keyup', (e) => {
      this.held.delete(e.code);
      if (e.key === 'Shift') this.glass = false;
    });
    addEventListener('blur', () => {
      this.held.clear();
      this.glass = false;
      act.away();
    });
  }

  /** Glide the eyeglass while arrows are held, gathering speed; off one picture's edge it enters the other. */
  step(dt) {
    if (!this.held.size || !this.spot) return;
    let { panel } = this.spot;
    let [x, y] = toStage(panel, this.spot.x, this.spot.y); // steer by what is seen, whichever way the picture hangs
    for (const [code, t] of this.held) {
      this.held.set(code, t + dt);
      const v = Math.min(430, 110 + t * 520) * dt;
      x += ARROWS[code][0] * v;
      y += ARROWS[code][1] * v;
    }
    if (x < PANELS[panel].x && panel) [panel, x] = [0, PANELS[0].x + PANELS[0].w - 2];
    else if (x > PANELS[panel].x + PANELS[panel].w && !panel) [panel, x] = [1, PANELS[1].x + 2];
    const f = PANELS[panel];
    x = Math.max(f.x, Math.min(f.x + f.w - 0.5, x));
    y = Math.max(f.y, Math.min(f.y + f.h - 0.5, y));
    this.spot = toPicture(x, y);
  }
}
