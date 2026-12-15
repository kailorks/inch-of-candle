// What the saleroom remembers between visits: best result for each lot, the casebook of slips
// and forgers, the lot of the day, the longest candle, the sound switch.
const KEY = 'inch-of-candle/1';
const blank = () => ({ lots: {}, known: {}, caught: {}, daily: { last: 0, run: 0, guineas: 0 }, long: { pictures: 0, slips: 0 }, sound: true });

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

/** Write a sealed slip into the casebook; true the first time it is ever found. */
export function keepSlip(sceneId, slipId) {
  const page = (record.known[sceneId] ||= []);
  if (page.includes(slipId)) return false;
  page.push(slipId);
  keep();
  return true;
}

export function keepForger(kind) {
  record.caught[kind] = (record.caught[kind] || 0) + 1;
  keep();
}

/** Remember today's lot, and how many days in a row it makes. */
export function keepDaily(day, run, guineas) {
  const again = record.daily.last === day;
  record.daily = { last: day, run: again ? run : run + 1, guineas: again ? Math.max(guineas, record.daily.guineas) : guineas };
  keep();
}

export function keepLong(pictures, slips) {
  const better = slips > record.long.slips;
  if (better) record.long = { pictures, slips };
  keep();
  return better;
}
