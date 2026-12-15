// What the saleroom remembers between visits: best result for each lot, the longest candle, the sound switch.
const KEY = 'inch-of-candle/1';
const blank = () => ({ lots: {}, long: { pictures: 0, slips: 0 }, sound: true });

export const record = load();

function load() {
  try {
    if (new URLSearchParams(location.search).has('fresh')) return blank();
    return { ...blank(), ...JSON.parse(localStorage.getItem(KEY) || '{}') };
  } catch {
    return blank();
  }
}

export function keep() {
  try {
    localStorage.setItem(KEY, JSON.stringify(record));
  } catch {
    // a private window keeps nothing, and the game plays on
  }
}

/** Remember a sold lot if it beat the last one; true when it is a new best. */
export function keepLot(id, pins, guineas) {
  const old = record.lots[id];
  const better = !old || guineas > old.guineas;
  record.lots[id] = { pins: Math.max(pins, old?.pins || 0), guineas: Math.max(guineas, old?.guineas || 0) };
  keep();
  return better;
}

export function keepLong(pictures, slips) {
  const better = slips > record.long.slips;
  if (better) record.long = { pictures, slips };
  keep();
  return better;
}
