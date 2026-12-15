// Making a forgery: pick the guilty hand, pick its slips, and measure where each one shows.
import { paintPicture, PIC_W, PIC_H } from './painter.js';
import { HANGS } from './hangs.js';

export const KINDS = ['taken', 'added', 'dyed', 'turned'];

export function seeded(seed) {
  let s = (seed * 2654435761) >>> 0 || 1;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const shuffle = (list, rnd) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/** How many slips each kind gets: whoever is guilty, one forger or two, always leaves clearly the most. */
export function shareOut(count, guilty, rnd) {
  const most = Math.min(5, guilty.length > 1 ? Math.round(count * 0.38) : Math.ceil(count * 0.42) + (count < 9 ? 1 : 0));
  const shares = Object.fromEntries(guilty.map((k) => [k, most]));
  const others = shuffle(KINDS.filter((k) => !guilty.includes(k)), rnd);
  others.forEach((k) => (shares[k] = 0));
  let left = count - most * guilty.length;
  for (let i = 0; left > 0; i = (i + 1) % others.length) {
    if (shares[others[i]] < most - 1) {
      shares[others[i]]++;
      left--;
    }
  }
  return shares;
}

/**
 * Draw one forgery for a lot. Early lots favour slips that show (tier 1), late ones the sly kind (tier 3).
 * A slip is only used if the ground it changes does not overlap another's, so every find is its own.
 */
export function forge(scene, { count, sly, hang = 'plain' }, rnd) {
  const { hands = 1, cut } = HANGS[hang];
  const guilty = [KINDS[Math.floor(rnd() * 4)]];
  if (hands > 1) guilty.push(KINDS.filter((k) => k !== guilty[0])[Math.floor(rnd() * 3)]);
  const shares = shareOut(count, guilty, rnd);
  const order = scene.slips
    .map((s) => ({ s, k: Math.abs(s.tier - sly) + rnd() * 1.1 }))
    .sort((a, b) => a.k - b.k)
    .map((e) => e.s);
  const chosen = [];
  const clear = (r) => chosen.every(({ region: c }) => Math.abs(c.x - r.x) > c.rx + r.rx - 4 || Math.abs(c.y - r.y) > c.ry + r.ry - 4);
  // a picture cut in four keeps its slips off the cuts, so each is whole in both pictures
  const whole = (r) => !cut || (Math.abs(r.x - PIC_W / 2) > r.rx - 6 && Math.abs(r.y - PIC_H / 2) > r.ry - 6);
  const draft = (kind, wanted) => {
    for (const s of order) {
      if (wanted < 1) break;
      if (s.kind !== kind || chosen.some((c) => c.id === s.id)) continue;
      const region = measureSlip(scene, s.id);
      if (!clear(region) || !whole(region)) continue;
      chosen.push({ ...s, region });
      wanted--;
    }
  };
  for (const kind of guilty) draft(kind, shares[kind]);
  const innocent = KINDS.filter((k) => !guilty.includes(k));
  for (const kind of innocent) draft(kind, shares[kind]);
  // a kind that ran out of clear ground lends its turn to another, so long as the guilty hand still stands out
  const tally = (kind) => chosen.filter((c) => c.kind === kind).length;
  const least = Math.min(...guilty.map(tally));
  for (const kind of innocent) draft(kind, Math.min(count - chosen.length, least - 1 - tally(kind)));
  return { guilty, slips: shuffle(chosen, rnd), forgedSide: rnd() < 0.5 ? 0 : 1 };
}

// ---- where a slip shows: found by comparing pixels, so the mark always fits what really changed -------------

const SCALE = 0.4;
const measured = new Map();
const trueCopies = new Map();
let bench;

function pixels(scene, ids) {
  bench ||= document.createElement('canvas');
  paintPicture(bench, scene, ids, SCALE, { grain: false });
  return bench.getContext('2d').getImageData(0, 0, bench.width, bench.height);
}

export function measureSlip(scene, id) {
  const key = `${scene.id}/${id}`;
  if (measured.has(key)) return measured.get(key);
  if (!trueCopies.has(scene.id)) trueCopies.set(scene.id, pixels(scene, []));
  const a = trueCopies.get(scene.id);
  const b = pixels(scene, [id]);
  let [x0, y0, x1, y1, n] = [1e9, 1e9, -1, -1, 0];
  for (let i = 0; i < a.data.length; i += 4) {
    const d = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]);
    if (d < 40) continue;
    const x = (i / 4) % a.width;
    const y = Math.floor(i / 4 / a.width);
    n++;
    x0 = Math.min(x0, x);
    x1 = Math.max(x1, x);
    y0 = Math.min(y0, y);
    y1 = Math.max(y1, y);
  }
  const region = {
    x: (x0 + x1 + 1) / 2 / SCALE,
    y: (y0 + y1 + 1) / 2 / SCALE,
    rx: Math.max(17, (x1 - x0 + 1) / 2 / SCALE + 5),
    ry: Math.max(17, (y1 - y0 + 1) / 2 / SCALE + 5),
    changed: Math.round(n / (SCALE * SCALE)),
  };
  measured.set(key, region);
  return region;
}
