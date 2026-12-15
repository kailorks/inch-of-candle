// Screenshot scenes: ?shot=hunt&lot=4&seed=7&found=4&left=.6&look=300,400 plays a lot to a chosen moment with the game's own
// rules and drawing, then holds still. Used by tools/shoot.mjs; a normal visit never comes here.
import { LOTS } from './lots.js';
import { seeded } from './forgery.js';

export function stageShot(q, { game, input, openLot, drawFx, finish }) {
  const name = q.get('shot');
  if (!name) return;
  game.frozen = true;
  const num = (k, d) => Number(q.get(k) ?? d);
  if (name !== 'catalogue') {
    const seed = num('seed', 7);
    const lot = LOTS[num('lot', 4) - 1];
    const sale = openLot(lot, { mode: 'season', seed, purse: num('purse', 0) });
    const rnd = seeded(seed + 99);
    game.time = 10;
    document.getElementById('cry').hidden = !q.has('cry');
    const order = q.get('order')?.split(',').map((id) => sale.slips.find((s) => s.id === id)).filter(Boolean) || [...sale.slips];
    const burnt = sale.seconds * (1 - num('left', 0.6));
    sale.time = Math.max(0, burnt - num('found', 4) * 8); // the finds come in one run, ending about now
    for (const slip of order.slice(0, num('found', 4))) {
      sale.time += 5 + rnd() * 6;
      sale.stamp(slip.region.x, slip.region.y);
      Object.assign(slip, { markedAt: 0, markedPanel: sale.forgedSide });
    }
    const fresh = sale.found.at(-1);
    if (fresh) Object.assign(fresh, { markedAt: game.time - num('age', 0.62), markedPanel: num('side', 0) });
    sale.time = burnt;
    sale.left = sale.seconds - burnt;
    if (q.has('moth')) game.moths.send(sale.callMoth(() => num('moth', 0.5)), game.time - 3);
    if (q.has('accuse')) sale.guilty.forEach((kind) => sale.accuse(kind));
    const [x, y] = (q.get('look') || '').split(',').map(Number);
    if (y) input.spot = { panel: num('eye', 0), x, y };
    game.loupe = q.has('loupe');
    drawFx();
    if (name === 'sold') finish();
  }
  requestAnimationFrame(() => requestAnimationFrame(() => (window.__shotReady = true)));
}
