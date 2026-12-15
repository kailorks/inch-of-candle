// The lot of the day: the date alone picks the picture, the hang and the slips, so everyone hunts the same forgery.
import { LOTS } from './lots.js';
import { TWISTS } from './hangs.js';

const DAY = 86400000;

export function dailyLot(now = new Date()) {
  const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / DAY);
  const { scene } = LOTS[(day * 5) % LOTS.length]; // 5 and 24 share no factor: a new picture every day for 24 days
  const hang = day % 2 ? TWISTS[((day - 1) / 2) % TWISTS.length] : 'plain';
  const label = now.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' });
  return { day, label, seed: day * 7919, lot: { scene, hang, number: 0, count: 9, sly: 2, seconds: 185 } };
}

/** Days in a row, given the last day sold and today. */
export const runOfDays = (daily, today) => (daily.last === today || daily.last === today - 1 ? daily.run : 0);
