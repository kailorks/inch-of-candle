// The folk who live in the pictures: one small figure rig, many species, coats and hats.
// Origin is between the feet, about 100 units tall. Everything is optional, so a forger can change any part.
import { lighter, darker } from './pen.js';

const SPECIES = {
  fox: { fur: '#d9702f', face: '#fbe9cf', ears: 'point', inner: '#4a2a2e', tail: 'brush', muzzle: 'point' },
  cat: { fur: '#7d7a8c', face: '#efe7dc', ears: 'point', inner: '#e8a59a', tail: 'curl', muzzle: 'small', whiskers: true },
  tabby: { fur: '#d9a04c', face: '#fbeccb', ears: 'point', inner: '#e8a59a', tail: 'curl', muzzle: 'small', whiskers: true },
  rabbit: { fur: '#cdb79c', face: '#f8eedd', ears: 'long', inner: '#eeb0a6', tail: 'puff', muzzle: 'small' },
  snowhare: { fur: '#efe9e2', face: '#ffffff', ears: 'long', inner: '#eeb0a6', tail: 'puff', muzzle: 'small' },
  bear: { fur: '#8a5a3c', face: '#dcb487', ears: 'round', inner: '#c98d6b', tail: 'puff', muzzle: 'wide' },
  badger: { fur: '#5d5a66', face: '#f5eee2', ears: 'round', inner: '#d8c9bd', tail: 'puff', muzzle: 'wide', stripes: '#332c38' },
  mouse: { fur: '#a99a98', face: '#e9dcd2', ears: 'dish', inner: '#f0b3ab', tail: 'string', muzzle: 'small', whiskers: true },
  mole: { fur: '#4e4656', face: '#6d6274', ears: 'none', inner: '#e8a59a', tail: 'none', muzzle: 'snout' },
  frog: { fur: '#7fae4e', face: '#dbe7a0', ears: 'none', tail: 'none', muzzle: 'frog' },
  owl: { fur: '#9a7350', face: '#f1dcb4', ears: 'tuft', inner: '#9a7350', tail: 'none', muzzle: 'beak' },
  hedgehog: { fur: '#6e5140', face: '#ecd1a6', ears: 'round', inner: '#d19c7a', tail: 'none', muzzle: 'point', spikes: true },
  squirrel: { fur: '#b5552f', face: '#f7dcb6', ears: 'tuft', inner: '#f0b09a', tail: 'plume', muzzle: 'small' },
  otter: { fur: '#8b6248', face: '#ecd2ad', ears: 'round', inner: '#c98d6b', tail: 'none', muzzle: 'wide', whiskers: true },
};

const HANDS = {
  down: [[-17, -44], [-25, -32], [-23, -20]],
  hip: [[-17, -44], [-31, -34], [-17, -25]],
  out: [[-17, -44], [-30, -40], [-42, -42]],
  up: [[-17, -44], [-33, -50], [-38, -68]],
  hold: [[-17, -44], [-27, -31], [-10, -30]],
};

export function folk(p, x, y, o = {}) {
  const sp = { ...SPECIES[o.sp || 'fox'] };
  const fur = o.fur || sp.fur;
  const coat = o.coat || '#b5473c';
  const { s = 1, flip = false, r = 0 } = o;
  p.at(x, y, { s, flip, r }, () => {
    tail(p, sp, fur, o);
    if (o.cape) p.blob([[-14, -52], [14, -52], [30, -14], [26, -4], [-26, -4], [-30, -14]], { f: o.cape });
    if (!o.skirt) legs(p, o);
    arm(p, 1, o.right || 'down', coat, fur, o.hold);
    body(p, coat, o);
    arm(p, -1, o.left || 'down', coat, fur, o.holdL);
    for (const [side, pose, held] of [[1, o.right, o.hold], [-1, o.left, o.holdL]]) if (held && pose === 'hold') clasp(p, side, held, fur);
    if (o.scarf) scarf(p, o.scarf);
    head(p, sp, fur, o);
    if (o.hat) hat(p, o.hat, o.hatC || '#3c3350', o.band || '#d9a441');
  });
}

function tail(p, sp, fur) {
  const t = sp.tail;
  if (t === 'brush') {
    p.blob([[14, -14], [34, -10], [50, -24], [52, -44], [40, -36], [26, -30]], { f: fur });
    p.blob([[50, -26], [53, -45], [41, -37], [43, -28]], { f: sp.face, d: 0 });
  } else if (t === 'plume') p.blob([[12, -10], [34, -8], [46, -30], [42, -62], [56, -84], [30, -86], [22, -62], [26, -36]], { f: fur });
  else if (t === 'curl') p.tube([[14, -12], [32, -8], [42, -22], [36, -36], [44, -44]], 6, fur);
  else if (t === 'string') p.tube([[12, -10], [30, -4], [42, -14], [52, -8]], 2.4, sp.inner);
  else if (t === 'puff') p.ell(20, -16, 7, 7, { f: lighter(fur, 0.4) });
}

function legs(p, o) {
  const boot = o.boots || '#4b3040';
  for (const k of [-1, 1]) {
    p.rect(k * 9 - 5, -16, 10, 12, { f: o.trousers || '#5d4a5a' });
    p.blob([[k * 9 - 7, -7], [k * 9 + 6, -7], [k * 9 + 8 + k * 2, -1], [k * 9 + 5, 1], [k * 9 - 7, 1], [k * 9 - 9 + k * 2, -2]], { f: boot });
  }
}

function body(p, coat, o) {
  const low = o.skirt ? -2 : -10;
  const wide = o.skirt ? 27 : 21;
  p.blob([[-13, -54], [13, -54], [20, -36], [wide, low - 2], [0, low + 2], [-wide, low - 2], [-20, -36]], { f: coat });
  if (o.apron) {
    p.blob([[-10, -44], [10, -44], [15, low - 1], [0, low + 1], [-15, low - 1]], { f: o.apron, d: 2 });
    p.rect(-6, -28, 12, 8, { f: lighter(o.apron, 0.3), w: 1.1, d: 0 });
  }
  if (o.stripes) for (const yy of [-42, -33, -24, -15]) p.line([[-18 - (yy + 42) * 0.1, yy], [0, yy + 2], [18 + (yy + 42) * 0.1, yy]], { s: o.stripes, w: 3, curve: true });
  if (o.buttons) for (const yy of [-40, -30, -20]) {
    p.dot(0, yy, 2.6);
    p.dot(0, yy, 1.8, o.buttons);
  }
  if (o.belt) p.line([[-20, -24], [0, -21], [20, -24]], { s: o.belt, w: 4.5, curve: true });
}

function arm(p, side, pose, coat, fur, held) {
  const pts = HANDS[pose].map(([hx, hy]) => [hx * -side, hy]);
  const [hx, hy] = pts[2];
  if (held && pose !== 'hold') held(p, hx, hy);
  p.tube(pts, 9, darker(coat, 0.08));
  p.ell(hx, hy, 5.2, 5, { f: fur, d: 1.4 });
}

/** Something held in front of the chest: the thing first, then the paws that hold it. */
function clasp(p, side, held, fur) {
  const hx = -10 * -side;
  held(p, hx, -30);
  for (const k of [-1, 1]) p.ell(k * 13, -30, 5.2, 5, { f: fur, d: 1.4 });
}

function scarf(p, col) {
  p.blob([[-15, -56], [0, -50], [15, -56], [17, -49], [0, -42], [-17, -49]], { f: col });
  p.poly([[7, -47], [16, -48], [18, -27], [8, -26]], { f: col });
  p.line([[9, -32], [17, -33]], { s: lighter(col, 0.5), w: 2 });
}

function ears(p, sp, fur) {
  for (const k of [-1, 1]) {
    if (sp.ears === 'point') {
      p.poly([[k * 22, -82], [k * 21, -108], [k * 5, -94]], { f: fur });
      p.poly([[k * 18, -88], [k * 18, -101], [k * 10, -94]], { f: sp.inner, d: 0, w: 0.8 });
    } else if (sp.ears === 'long') {
      p.blob([[k * 5, -92], [k * 8, -124], [k * 16, -134], [k * 21, -122], [k * 17, -90]], { f: fur });
      p.blob([[k * 10, -96], [k * 12, -120], [k * 16, -126], [k * 17, -116], [k * 14, -96]], { f: sp.inner, d: 0, s: false });
    } else if (sp.ears === 'round') {
      p.ell(k * 18, -92, 8, 8, { f: fur });
      p.ell(k * 18, -91, 4, 4, { f: sp.inner, d: 0, s: false });
    } else if (sp.ears === 'dish') {
      p.ell(k * 21, -92, 13, 13, { f: fur });
      p.ell(k * 21, -91, 8, 8, { f: sp.inner, d: 0, s: false });
    } else if (sp.ears === 'tuft') p.poly([[k * 21, -84], [k * 24, -106], [k * 8, -94]], { f: fur });
  }
}

function head(p, sp, fur, o) {
  if (sp.spikes) p.star(0, -76, 35, { f: darker(fur, 0.15) }, 15, 0.76);
  ears(p, sp, fur);
  p.blob([[-24, -76], [-18, -93], [0, -98], [18, -93], [24, -76], [17, -59], [0, -53], [-17, -59]], { f: fur });
  if (sp.stripes) for (const k of [-1, 1]) p.blob([[k * 5, -96], [k * 14, -94], [k * 15, -74], [k * 9, -64], [k * 4, -74]], { f: sp.stripes, d: 0, s: false });
  const look = o.look || 0;
  if (sp.muzzle === 'point') {
    p.blob([[-23, -74], [-10, -76], [0, -70], [10, -76], [23, -74], [15, -60], [0, -54], [-15, -60]], { f: sp.face, d: 0, s: false });
  } else if (sp.muzzle === 'wide') p.ell(0, -65, 12, 9, { f: sp.face, d: 2, w: 1 });
  else if (sp.muzzle === 'small') p.ell(0, -64, 11, 8, { f: sp.face, d: 0, s: false });
  else if (sp.muzzle === 'beak') {
    for (const k of [-1, 1]) p.ell(k * 10, -77, 12, 13, { f: sp.face, d: 0, w: 1 });
  } else if (sp.muzzle === 'frog') {
    for (const k of [-1, 1]) p.ell(k * 13, -96, 9, 9, { f: fur });
    p.blob([[-20, -68], [0, -64], [20, -68], [12, -56], [0, -54], [-12, -56]], { f: sp.face, d: 0, s: false });
  } else if (sp.muzzle === 'snout') p.blob([[-9, -72], [9, -72], [12, -62], [0, -56], [-12, -62]], { f: lighter(fur, 0.22), d: 2, w: 1 });
  face(p, sp, o, look);
}

function face(p, sp, o, look) {
  const ey = sp.muzzle === 'frog' ? -97 : -78;
  const ex = sp.muzzle === 'frog' ? 13 : sp.muzzle === 'beak' ? 9 : 10;
  for (const k of [-1, 1]) {
    if (sp.muzzle === 'frog') p.ell(k * ex, ey, 5.5, 5.5, { f: '#fff8dc', d: 0, w: 1 });
    if (o.asleep) p.line([[k * ex - 4, ey], [k * ex, ey + 2.5], [k * ex + 4, ey]], { curve: true });
    else {
      const R = sp.muzzle === 'beak' ? 5 : 3.5;
      if (sp.stripes) p.dot(k * ex + look, ey, R + 1.4, '#f5eee2');
      p.dot(k * ex + look, ey, R);
      p.dot(k * ex + look + 1.2, ey - 1.3, 1.2, '#fff');
    }
    p.dot(k * 17, -68, 3.6, 'rgba(226,96,84,.35)');
  }
  if (sp.muzzle === 'beak') p.poly([[-4, -74], [4, -74], [0, -64]], { f: '#e8a33a', d: 0 });
  else if (sp.muzzle === 'frog') p.line([[-13, -68], [0, -63], [13, -68]], { curve: true });
  else {
    const ny = sp.muzzle === 'point' ? -66 : -68;
    p.ell(0, ny, sp.muzzle === 'snout' ? 5 : 3.6, sp.muzzle === 'snout' ? 4 : 2.7, { f: sp.muzzle === 'snout' ? '#e79a94' : '#2a1a22', d: 0, w: 1 });
    p.line([[-5, ny + 6], [-2, ny + 8], [0, ny + 5], [2, ny + 8], [5, ny + 6]], { w: 1.3, curve: true });
  }
  if (sp.whiskers) for (const k of [-1, 1]) for (const d of [-2, 3]) p.line([[k * 12, -65 + d * 0.4], [k * 27, -66 + d * 1.6]], { w: 0.9 });
  if (o.specs) {
    for (const k of [-1, 1]) p.ell(k * 10, -78, 8, 8, { s: o.specs, w: 2.2 });
    p.line([[-3, -79], [3, -79]], { s: o.specs, w: 2.2 });
  }
  if (o.moustache) for (const k of [-1, 1]) p.blob([[0, -64], [k * 10, -65], [k * 18, -70], [k * 12, -60], [k * 3, -60]], { f: o.moustache, d: 0, w: 1 });
}

function hat(p, kind, col, band) {
  if (kind === 'top') {
    p.rect(-14, -122, 28, 30, { f: col });
    p.rect(-14, -101, 28, 7, { f: band, d: 0 });
    p.ell(0, -92, 23, 5, { f: col });
  } else if (kind === 'bobble') {
    p.blob([[-22, -86], [-17, -103], [0, -110], [17, -103], [22, -86], [0, -90]], { f: col });
    p.blob([[-24, -84], [0, -90], [24, -84], [23, -92], [0, -98], [-23, -92]], { f: band, d: 2 });
    p.ell(0, -112, 7, 7, { f: band });
  } else if (kind === 'beret') {
    p.blob([[-25, -92], [-18, -105], [6, -108], [25, -97], [20, -89], [-14, -88]], { f: col });
    p.line([[2, -107], [5, -114]], { w: 3 });
  } else if (kind === 'cap') {
    p.blob([[-21, -88], [-16, -104], [4, -106], [20, -96], [21, -88]], { f: col });
    p.blob([[8, -91], [32, -90], [34, -85], [10, -85]], { f: darker(col, 0.25), d: 0 });
  } else if (kind === 'cook') {
    p.blob([[-18, -102], [-26, -116], [-12, -126], [0, -122], [12, -127], [26, -116], [18, -102]], { f: '#fbf5e6' });
    p.rect(-18, -104, 36, 13, { f: '#fbf5e6' });
  } else if (kind === 'straw') {
    p.ell(0, -92, 33, 7, { f: col });
    p.blob([[-17, -93], [-14, -108], [0, -112], [14, -108], [17, -93]], { f: col });
    p.line([[-17, -96], [0, -93], [17, -96]], { s: band, w: 4.5, curve: true });
  } else if (kind === 'witch') {
    p.ell(0, -92, 30, 6, { f: col });
    p.poly([[-17, -94], [2, -138], [17, -94]], { f: col });
    p.line([[-15, -98], [0, -95], [15, -98]], { s: band, w: 4.5, curve: true });
    p.star(1, -113, 5, { f: band, w: 0.9 });
  } else if (kind === 'crown') p.poly([[-16, -91], [-19, -112], [-8, -102], [0, -117], [8, -102], [19, -112], [16, -91]], { f: col });
  else if (kind === 'night') {
    p.blob([[-22, -86], [-14, -108], [10, -116], [34, -96], [38, -84], [22, -92], [20, -86], [0, -91]], { f: col });
    p.ell(38, -82, 6, 6, { f: band });
  }
}
