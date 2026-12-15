// The sale catalogue: six lots, each asking for more slips, slyer ones, from a candle that barely grows.
import burrow from './scenes/burrow-kitchen.js';
import frost from './scenes/frost-fair.js';
import glass from './scenes/glasshouse.js';
import tide from './scenes/tide-library.js';
import roof from './scenes/star-roof.js';
import oak from './scenes/oak-house.js';

export const LOTS = [
  { scene: burrow, count: 6, sly: 1, seconds: 150 },
  { scene: frost, count: 7, sly: 1.4, seconds: 155 },
  { scene: glass, count: 8, sly: 1.8, seconds: 160 },
  { scene: tide, count: 9, sly: 2.1, seconds: 160 },
  { scene: roof, count: 10, sly: 2.5, seconds: 165 },
  { scene: oak, count: 12, sly: 3, seconds: 170 },
].map((lot, i) => ({ ...lot, number: i + 1 }));

export const TOTAL_SLIPS = LOTS.reduce((n, l) => n + l.scene.slips.length, 0);

/** The Long Candle: one flame, random lots, one more slip every second picture. */
export function longCandleLot(round, rnd, lastId) {
  const pool = LOTS.filter((l) => l.scene.id !== lastId);
  const lot = pool[Math.floor(rnd() * pool.length)];
  return { ...lot, number: round, count: Math.min(12, 5 + Math.floor(round / 2)), sly: Math.min(3, 1 + round * 0.3), seconds: 120 };
}
