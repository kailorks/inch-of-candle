// Lot: "The Honey Palace". Seven rooms, one queen, and not a single bee who knows where the spare key is.
import { lighter, darker } from '../pen.js';
import { flower, jar, books, teapot, clockFace, bunting } from '../props.js';

const COMB = '#e8a238';
const WAX = '#f7cf6a';
const R = 112;

export default {
  id: 'honey-palace',
  title: 'The Honey Palace',
  by: 'Barnaby Clover',
  slips: [
    { id: 'crown', kind: 'taken', tier: 2, name: "the queen's crown" },
    { id: 'ladle', kind: 'taken', tier: 2, name: "the cook's ladle" },
    { id: 'drip', kind: 'taken', tier: 3, name: 'a drip of honey' },
    { id: 'jar', kind: 'taken', tier: 2, name: 'a jar in the larder' },
    { id: 'lamp', kind: 'taken', tier: 2, name: 'the lamp in the library' },
    { id: 'rose', kind: 'added', tier: 1, name: 'a flower on the sill' },
    { id: 'grub', kind: 'added', tier: 2, name: 'a third grub in the nursery' },
    { id: 'picture', kind: 'added', tier: 2, name: 'a picture in the throne room' },
    { id: 'ball', kind: 'added', tier: 3, name: 'a ball in the nursery' },
    { id: 'wasp', kind: 'added', tier: 1, name: 'a bee at the gate' },
    { id: 'throne', kind: 'dyed', tier: 1, name: 'the throne' },
    { id: 'blanket', kind: 'dyed', tier: 2, name: 'a blanket in the nursery' },
    { id: 'apron', kind: 'dyed', tier: 2, name: "the cook's apron" },
    { id: 'lid', kind: 'dyed', tier: 3, name: 'a lid in the larder' },
    { id: 'door', kind: 'dyed', tier: 1, name: 'the front gate' },
    { id: 'reader', kind: 'turned', tier: 1, name: 'the bee with the book' },
    { id: 'clock', kind: 'turned', tier: 3, name: 'the hands of the clock' },
    { id: 'pot', kind: 'turned', tier: 2, name: 'the teapot' },
    { id: 'trumpeter', kind: 'turned', tier: 2, name: 'the trumpeter' },
    { id: 'gardener', kind: 'turned', tier: 1, name: 'the gardener' },
  ],
  draw(p, on) {
    garden(p);
    comb(p, on);
    throneRoom(p, on);
    library(p, on);
    kitchen(p, on);
    nursery(p, on);
    larder(p, on);
    guardRoom(p, on);
    outside(p, on);
  },
};

// the rooms: centres of a honeycomb, two above, three across, two below
const ROOMS = { library: [203, 138], throne: [397, 138], kitchen: [106, 306], hall: [300, 306], nursery: [494, 306], larder: [203, 474], guard: [397, 474] };

const hex = (x, y, r) => Array.from({ length: 6 }, (_, i) => [x + Math.cos(Math.PI / 6 + (i * Math.PI) / 3) * r, y + Math.sin(Math.PI / 6 + (i * Math.PI) / 3) * r]);

function garden(p) {
  p.wash(0, 0, 600, 640, [[0, '#7fc4d0'], [0.6, '#cfe6b8'], [1, '#9fc46a']]);
  p.blob([[-30, 560], [120, 530], [320, 546], [480, 528], [640, 556], [640, 660], [-30, 660]], { f: '#7fae5a' });
  for (const [x, y, s] of [[50, 60, 0.7], [556, 54, 0.7]]) p.at(x, y, { s }, () => p.blob([[-56, 10], [-40, -8], [-18, -10], [-4, -26], [24, -18], [44, -6], [60, 10], [0, 14]], { f: '#fdf8ea', w: 1.4, hatch: false }));
}

function comb(p, on) {
  // the outer wax, then each room cut into it
  p.blob([[300, 2], [420, 8], [520, 70], [596, 210], [606, 330], [560, 450], [500, 570], [300, 606], [100, 570], [40, 450], [-6, 330], [4, 210], [80, 70], [180, 8]], { f: COMB });
  const walls = { library: '#8f5f7a', throne: '#b5524a', kitchen: '#5f8f8a', hall: '#f2b84a', nursery: '#8fa9c8', larder: '#a5764a', guard: '#7a9a5f' };
  for (const [id, [x, y]] of Object.entries(ROOMS)) {
    p.poly(hex(x, y, R), { f: WAX, d: 5 });
    p.poly(hex(x, y, R - 13), { f: walls[id], d: 0, w: 2.2 });
    p.clip(p.polyPath(hex(x, y, R - 14)), () => {
      p.glow(x, y - 20, 110, '#ffe9a8', 0.5);
      p.poly([[x - 110, y + 58], [x + 110, y + 58], [x + 110, y + 120], [x - 110, y + 120]], { f: darker(WAX, 0.25), d: 0 });
    });
    p.poly(hex(x, y, R - 13), { w: 2.4 });
  }
  for (const [x, y, l, id] of [[40, 420, 26], [72, 520, 20], [560, 420, 30, 'drip'], [528, 520, 18], [300, 34, 20]]) {
    if (id && on(id)) continue;
    p.blob([[x - 12, y - 12], [x, y - 17], [x + 12, y - 12], [x + 8, y + l * 0.5], [x, y + l], [x - 8, y + l * 0.5]], { f: '#ffc93c', d: 3 });
  }
}

/** A palace bee, standing. Origin between the feet, about 90 tall. */
function bee(p, x, y, o = {}) {
  p.at(x, y, { s: o.s || 1, flip: o.flip }, () => {
    for (const k of [-1, 1]) p.blob([[k * 6, -40], [k * 30, -66], [k * 44, -54], [k * 36, -36], [k * 14, -30]], { f: '#e8f4f2', w: 1.5, d: 2, hatch: false });
    for (const k of [-1, 1]) p.line([[k * 7, -12], [k * 8, 0], [k * 13, 0]], { w: 3.4 });
    const body = [[-15, -44], [15, -44], [20, -26], [12, -8], [0, -3], [-12, -8], [-20, -26]];
    p.blob(body, { f: '#f7c440' });
    p.clip(p.curvePath(body), () => {
      for (const b of [-34, -18]) p.line([[-24, b], [0, b + 4], [24, b]], { curve: true, w: 7, s: '#3b2a34' });
      if (o.apron) p.blob([[-10, -44], [10, -44], [14, -8], [0, -4], [-14, -8]], { f: o.apron, d: 1 });
    });
    p.blob(body, { w: 1.8 });
    for (const [k, pose] of [[-1, o.left], [1, o.right]]) {
      const [hx, hy] = { up: [32, -62], out: [34, -38], down: [24, -20] }[pose || 'down'];
      p.line([[k * 14, -38], [k * 24, (hy - 34) / 2], [k * hx, hy]], { w: 4, curve: true });
      p.dot(k * hx, hy, 3.6);
    }
    for (const k of [-1, 1]) {
      p.line([[k * 8, -82], [k * 11, -96], [k * 18, -99]], { curve: true, w: 2 });
      p.dot(k * 19, -99, 3.4);
    }
    p.ell(0, -64, 21, 19, { f: '#f9d56a' });
    for (const k of [-1, 1]) {
      if (o.asleep) p.line([[k * 8 - 4, -66], [k * 8, -63], [k * 8 + 4, -66]], { curve: true, w: 1.8 });
      else {
        p.dot(k * 8, -66, 3.4);
        p.dot(k * 8 + 1, -67.4, 1.2, '#fff');
      }
      p.dot(k * 14, -58, 3.4, 'rgba(226,96,84,.4)');
    }
    p.line([[-5, -57], [0, -54], [5, -57]], { curve: true, w: 1.7 });
    o.more?.();
  });
}

function throneRoom(p, on) {
  const [x, y] = ROOMS.throne;
  const c = on('throne') ? '#3f8f8a' : '#8a3f6a';
  p.blob([[x - 34, y + 64], [x - 38, y - 20], [x - 22, y - 60], [x, y - 72], [x + 22, y - 60], [x + 38, y - 20], [x + 34, y + 64]], { f: c });
  p.blob([[x - 24, y + 50], [x - 27, y - 14], [x, y - 54], [x + 27, y - 14], [x + 24, y + 50]], { f: lighter(c, 0.3), d: 0, w: 1.4 });
  p.rect(x - 46, y + 12, 16, 52, { f: '#e3b04f', r: 5 });
  p.rect(x + 30, y + 12, 16, 52, { f: '#e3b04f', r: 5 });
  bee(p, x, y + 66, { s: 1.06, left: 'out', right: 'out', more: () => {
    if (!on('crown')) p.poly([[-14, -80], [-18, -98], [-7, -90], [0, -104], [7, -90], [18, -98], [14, -80]], { f: '#ffd65e' });
  } });
  if (on('picture')) {
    p.rect(x + 46, y - 34, 26, 30, { f: '#e3b04f' });
    p.rect(x + 50, y - 30, 18, 22, { f: '#8fd0e0', d: 0 });
    p.ell(x + 59, y - 18, 5, 5, { f: '#e5573c', d: 0, w: 1.1 });
  }
  bunting(p, x - 74, y - 46, x - 28, y - 74, 4, ['#ffd65e', '#fdf4dc'], 6);
}

function library(p, on) {
  const [x, y] = ROOMS.library;
  for (const [sy, sx, w] of [[-36, -70, 64], [-2, -78, 60]]) {
    p.rect(x + sx, y + sy, w, 7, { f: '#6b402c', d: 0 });
    books(p, x + sx + 2, y + sy, w - 6, 27, sy + 60);
  }
  if (!on('lamp')) {
    p.line([[x + 22, y - 98], [x + 22, y - 64]], { w: 2 });
    p.glow(x + 22, y - 46, 46, '#ffe08a', 0.8);
    p.poly([[x + 2, y - 46], [x + 12, y - 66], [x + 32, y - 66], [x + 42, y - 46]], { f: '#5f9a8a' });
  }
  p.blob([[x - 6, y + 64], [x - 10, y + 8], [x + 24, y - 6], [x + 62, y + 8], [x + 58, y + 64]], { f: '#4f7f9a' });
  p.at(x + 26, y + 62, { flip: on('reader') }, () => bee(p, 0, 0, { s: 0.92, left: 'out', right: 'down', more: () => {
    p.poly([[-48, -56], [-30, -50], [-30, -24], [-48, -30]], { f: '#c8483a' });
    p.poly([[-12, -56], [-30, -50], [-30, -24], [-12, -30]], { f: '#d9604a' });
  } }));
  p.rect(x - 66, y + 26, 34, 38, { f: '#8a5336' });
  p.ell(x - 49, y + 45, 4, 4, { f: '#e3b04f', d: 0 });
}

function kitchen(p, on) {
  const [x, y] = ROOMS.kitchen;
  p.rect(x - 92, y + 14, 80, 48, { f: '#6a6478' });
  p.rect(x - 80, y + 26, 34, 26, { f: '#f2913c', r: 5 });
  for (const k of [0, 1, 2]) p.line([[x - 72 + k * 9, y + 26], [x - 72 + k * 9, y + 52]], { w: 2 });
  p.blob([[x - 76, y + 14], [x - 80, y - 8], [x - 34, y - 8], [x - 38, y + 14]], { f: '#c8483a' });
  p.ell(x - 57, y - 9, 24, 6, { f: '#ffc93c' });
  for (const [a, b] of [[-66, -30], [-50, -40]]) p.line([[x + a, y + b + 12], [x + a + 5, y + b + 2], [x + a, y + b - 8]], { curve: true, w: 3, s: '#fdf6e4' });
  bee(p, x + 30, y + 62, { s: 1, apron: on('apron') ? '#e98aa0' : '#fdf4dc', left: 'up', right: 'down', more: () => {
    p.blob([[-15, -80], [-20, -94], [-8, -102], [0, -98], [8, -102], [20, -94], [15, -80]], { f: '#fdf6e8' });
    if (!on('ladle')) {
      p.line([[-32, -50], [-32, -86]], { w: 5 });
      p.line([[-32, -50], [-32, -86]], { w: 2.6, s: '#cfd8dc' });
      p.ell(-36, -90, 9, 7, { f: '#cfd8dc' });
    }
  } });
  p.line([[x - 30, y - 62], [x + 50, y - 62]], { w: 3 });
  for (const [a, c] of [[-18, '#b5703c'], [10, '#8fa4b0'], [38, '#b5703c']]) {
    p.line([[x + a, y - 62], [x + a, y - 52]], { w: 2.4 });
    p.ell(x + a, y - 44, 9, 9, { f: c });
  }
}

function nursery(p, on) {
  const [x, y] = ROOMS.nursery;
  const grub = (gx, gy, c) => {
    p.rect(gx - 19, gy - 12, 38, 24, { f: '#c98f5a', r: 8 });
    p.ell(gx, gy - 16, 13, 12, { f: '#fdf1d0' });
    for (const k of [-1, 1]) p.line([[gx + k * 5 - 3, gy - 17], [gx + k * 5, gy - 15], [gx + k * 5 + 3, gy - 17]], { curve: true, w: 1.5 });
    p.blob([[gx - 17, gy - 8], [gx, gy - 5], [gx + 17, gy - 8], [gx + 17, gy + 9], [gx - 17, gy + 9]], { f: c });
  };
  p.rect(x - 70, y + 4, 60, 6, { f: '#6b402c', d: 0 });
  grub(x - 42, y - 10, on('blanket') ? '#7a5ab0' : '#e5703c');
  grub(x - 40, y + 44, '#5f9a8a');
  p.rect(x - 18, y - 32, 50, 6, { f: '#6b402c', d: 0 });
  if (on('grub')) grub(x + 7, y - 45, '#e3b04f');
  bee(p, x + 42, y + 62, { s: 0.9, apron: '#bfe0e6', left: 'out', right: 'down', more: () => p.rect(-46, -46, 10, 17, { f: '#fdf4dc', r: 4 }) });
  if (on('ball')) {
    p.ell(x - 2, y + 54, 11, 11, { f: '#e5483a' });
    p.line([[x - 12, y + 52], [x - 2, y + 56], [x + 8, y + 52]], { curve: true, w: 2.4, s: '#fdf4dc' });
  }
  for (const [a, b] of [[-52, -52], [40, -52]]) p.star(x + a, y + b, 8, { f: '#ffe39a', w: 1.2 });
}

function larder(p, on) {
  const [x, y] = ROOMS.larder;
  for (const sy of [-30, 14]) p.rect(x - 84, y + sy, 168, 8, { f: '#6b402c', d: 0 });
  for (const [a, c, lid] of [[-56, '#ffb92e', '#c8483a'], [-28, '#e88a2c', '#fdf4dc'], [0, '#ffd04a', '#5f8fb5'], [28, '#e88a2c', '#fdf4dc'], [56, '#ffb92e', '#c8483a']]) jar(p, x + a, y - 30, 20, 30, c, { lid });
  for (const [a, c, lid, id] of [[-68, '#ffd04a', '#5f8fb5'], [-38, '#e88a2c', on('lid') ? '#6fb54a' : '#c8483a', ''], [-6, '#ffb92e', '#fdf4dc', 'jar'], [26, '#ffd04a', '#c8483a'], [56, '#e88a2c', '#5f8fb5']]) {
    if (id && on(id)) continue;
    jar(p, x + a, y + 14, 24, 32, c, { lid, label: true });
  }
  // barrels and a tea table for whoever counts them
  p.rect(x - 62, y + 34, 38, 34, { f: '#b5703c', r: 8 });
  for (const b of [42, 58]) p.line([[x - 62, y + b], [x - 24, y + b]], { w: 2.6, s: '#4b5a68' });
  p.rect(x - 8, y + 52, 70, 7, { f: '#c98f5a', d: 1 });
  teapot(p, x + 26, y + 52, 0.66, '#5f8fb5', { flip: on('pot') });
}

function guardRoom(p, on) {
  const [x, y] = ROOMS.guard;
  clockFace(p, x - 42, y - 34, 18, on('clock') ? 8 : 2, on('clock') ? 20 : 50, { rim: '#c8483a' });
  p.at(x + 28, y + 58, { flip: on('trumpeter') }, () => bee(p, 0, 0, { s: 1, left: 'up', right: 'down', more: () => {
    p.line([[-10, -56], [-44, -70]], { w: 8 });
    p.line([[-10, -56], [-44, -70]], { w: 5, s: '#ffd65e' });
    p.poly([[-42, -80], [-58, -90], [-64, -62], [-46, -62]], { f: '#ffd65e' });
    p.rect(-13, -92, 26, 14, { f: '#c8483a' });
    p.line([[0, -92], [2, -106]], { w: 5, s: '#fdf4dc' });
  } }));
  for (const [a, b] of [[-52, 60], [-38, 60]]) {
    p.line([[x + a, y + b], [x + a + 8, y - 4]], { w: 5 });
    p.line([[x + a, y + b], [x + a + 8, y - 4]], { w: 2.6, s: '#c98f5a' });
    p.poly([[x + a + 3, y - 4], [x + a + 10, y - 20], [x + a + 14, y - 3]], { f: '#cfd8dc', d: 0 });
  }
}

function outside(p, on) {
  // the hall: a sunny window with a flower box, and a sweeping stair
  const [x, y] = ROOMS.hall;
  p.ell(x, y - 18, 42, 46, { f: '#b5764a' });
  p.ell(x, y - 18, 34, 38, { f: '#a5dce6', d: 0 });
  p.line([[x, y - 56], [x, y + 20]], { w: 3 });
  p.line([[x - 34, y - 18], [x + 34, y - 18]], { w: 3 });
  p.rect(x - 46, y + 26, 92, 20, { f: '#8a5336' });
  for (const [a, c] of [[-34, '#e5694f'], [-12, '#fdf4dc'], [34, '#e98aa0']]) {
    p.line([[x + a, y + 28], [x + a, y + 14]], { w: 2.6, s: '#3f6a3a' });
    flower(p, x + a, y + 10, 11, c);
  }
  if (on('rose')) {
    p.line([[x + 12, y + 28], [x + 12, y - 2]], { w: 2.6, s: '#3f6a3a' });
    flower(p, x + 12, y - 10, 15, '#8a6fc0', { n: 6 });
  }
  // the gate at the foot of the palace
  p.rect(268, 552, 64, 70, { f: on('door') ? '#4f7fb5' : '#8b3f2f', r: 28 });
  p.line([[300, 553], [300, 620]], { w: 2 });
  for (const k of [-1, 1]) p.ell(300 + k * 8, 590, 3.4, 3.4, { f: '#ffd65e', d: 0 });
  p.poly([[250, 620], [350, 620], [372, 650], [228, 650]], { f: '#e7d3a2' });
  if (on('wasp')) bee(p, 386, 632, { s: 0.72, left: 'up', right: 'down' });
  p.at(150, 630, { flip: on('gardener') }, () => {
    bee(p, 0, 0, { s: 0.84, left: 'out', right: 'down', apron: '#8fbf6a' });
    p.poly([[-64, -42], [-34, -42], [-38, -18], [-60, -18]], { f: '#7fa9b5' });
    p.poly([[-62, -30], [-86, -44], [-82, -48], [-60, -38]], { f: '#7fa9b5', d: 0 });
    p.line([[-60, -42], [-49, -56], [-38, -42]], { curve: true, w: 3 });
    for (const [a, b] of [[-90, -32], [-96, -22], [-88, -18]]) p.ell(a, b, 2.6, 4, { f: '#bfe6f2', d: 0, w: 1 });
  });
  for (const [fx, fy, c, r] of [[40, 606, '#e98aa0', 15], [72, 628, '#fdf4dc', 12], [16, 630, '#f2c14e', 12], [476, 612, '#e5694f', 14], [512, 630, '#a58fd0', 13], [552, 606, '#fdf4dc', 15], [584, 630, '#e98aa0', 13], [446, 634, '#f2c14e', 11]]) {
    p.line([[fx, fy], [fx, fy + 28]], { w: 3, s: '#3f6a3a' });
    flower(p, fx, fy, r, c);
  }
}
