// The sale catalogue: twenty-four lots that ask for more slips, slyer ones, hung in stranger ways.
import burrow from './scenes/burrow-kitchen.js';
import cake from './scenes/cake-works.js';
import train from './scenes/slow-train.js';
import frost from './scenes/frost-fair.js';
import rain from './scenes/rain-market.js';
import hats from './scenes/hat-shop.js';
import glass from './scenes/glasshouse.js';
import dragon from './scenes/dragon-tea.js';
import whale from './scenes/whale-village.js';
import ship from './scenes/marmalade-ship.js';
import band from './scenes/mushroom-band.js';
import potions from './scenes/potion-shop.js';
import pumpkin from './scenes/prize-pumpkin.js';
import circus from './scenes/big-top.js';
import snail from './scenes/snail-inn.js';
import tide from './scenes/tide-library.js';
import balloons from './scenes/balloon-regatta.js';
import clocks from './scenes/clockmender.js';
import moon from './scenes/moon-dairy.js';
import honey from './scenes/honey-palace.js';
import roof from './scenes/star-roof.js';
import light from './scenes/lighthouse.js';
import oak from './scenes/oak-house.js';
import last from './scenes/last-lot.js';
import { TWISTS } from './hangs.js';

// count: slips to find · sly: 1 favours bold slips, 3 the quiet ones · seconds: length of the candle
export const LOTS = [
  { scene: burrow, hang: 'plain', count: 6, sly: 1, seconds: 150 },
  { scene: cake, hang: 'plain', count: 7, sly: 1.3, seconds: 155 },
  { scene: train, hang: 'plain', count: 7, sly: 1.5, seconds: 155 },
  { scene: frost, hang: 'plain', count: 8, sly: 1.6, seconds: 160 },
  { scene: rain, hang: 'wet', count: 8, sly: 1.5, seconds: 170 },
  { scene: hats, hang: 'plain', count: 8, sly: 1.8, seconds: 160 },
  { scene: glass, hang: 'plain', count: 9, sly: 2, seconds: 165 },
  { scene: dragon, hang: 'lantern', count: 8, sly: 1.5, seconds: 190 },
  { scene: whale, hang: 'plain', count: 9, sly: 2, seconds: 170 },
  { scene: ship, hang: 'mirrored', count: 9, sly: 1.7, seconds: 190 },
  { scene: band, hang: 'cut', count: 8, sly: 1.6, seconds: 200 },
  { scene: potions, hang: 'wet', count: 10, sly: 2, seconds: 185 },
  { scene: pumpkin, hang: 'pair', count: 10, sly: 1.9, seconds: 190 },
  { scene: circus, hang: 'plain', count: 10, sly: 2.3, seconds: 175 },
  { scene: snail, hang: 'lantern', count: 9, sly: 2, seconds: 210 },
  { scene: tide, hang: 'wet', count: 10, sly: 2.2, seconds: 190 },
  { scene: balloons, hang: 'mirrored', count: 10, sly: 2.2, seconds: 200 },
  { scene: clocks, hang: 'pair', count: 11, sly: 2.3, seconds: 205 },
  { scene: moon, hang: 'inverted', count: 10, sly: 2.2, seconds: 215 },
  { scene: honey, hang: 'cut', count: 10, sly: 2.2, seconds: 220 },
  { scene: roof, hang: 'lantern', count: 10, sly: 2.2, seconds: 220 },
  { scene: light, hang: 'wet', count: 13, sly: 2.4, seconds: 230 },
  { scene: oak, hang: 'inverted', count: 12, sly: 2.6, seconds: 230 },
  { scene: last, hang: 'pair', count: 12, sly: 2.5, seconds: 240 },
].map((lot, i) => ({ ...lot, number: i + 1 }));

export const TOTAL_SLIPS = LOTS.reduce((n, l) => n + l.scene.slips.length, 0);

/** The Long Candle: one flame, random pictures, one more slip every second one and a strange hang every third. */
export function longCandleLot(round, rnd, lastId) {
  const pool = LOTS.filter((l) => l.scene.id !== lastId);
  const { scene } = pool[Math.floor(rnd() * pool.length)];
  const hang = round % 3 ? 'plain' : TWISTS[Math.floor(rnd() * TWISTS.length)];
  return { scene, hang, number: round, count: Math.min(12, 5 + Math.floor(round / 2)), sly: Math.min(3, 1 + round * 0.3), seconds: 120 };
}
