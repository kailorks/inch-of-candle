// Screenshot scenes: ?shot=hunt&lot=4&seed=7&found=4&left=.6 plays a lot to a chosen moment with the game's own
// rules and drawing, then holds still. Used by tools/shoot.mjs; a normal visit never comes here.
import { LOTS } from './lots.js';
import { seeded } from './forgery.js';

export function stageShot(q, { game, input, openLot, drawFx }) {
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
    const order = q.get('order')?.split(',').map((id) => sale.slips.find((s) => s.id === id)).filter(Boolean) || sale.slips;
    for (const slip of order.slice(0, num('found', 4))) {
      sale.time += 5 + rnd() * 6;
      sale.stamp(slip.region.x, slip.region.y);
      Object.assign(slip, { markedAt: 0, markedPanel: sale.forgedSide });
    }
    const fresh = sale.found.at(-1);
    if (fresh) Object.assign(fresh, { markedAt: game.time - num('age', 0.62), markedPanel: num('side', 0) });
    sale.left = sale.seconds * num('left', 0.6);
    if (name === 'moth') {
      const errand = sale.callMoth(() => num('pick', 0.5));
      game.moths.send(errand, game.time - 3);
    }
    if (name === 'loupe') {
      const s = sale.slips.find((x) => x.id === q.get('at')) || sale.hidden()[0];
      input.spot = { panel: 0, x: s.region.x, y: s.region.y };
      game.loupe = true;
    }
    if (name === 'accuse') sale.accuse(sale.guilty);
    drawFx();
  }
  requestAnimationFrame(() => requestAnimationFrame(() => (window.__shotReady = true)));
}
