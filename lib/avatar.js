// My profile picture: a low-poly, early-3D style bust (think 2000s screensaver / PS1).
// Shared by the live site (components/Avatar.js) and scripts/draw-avatar.mjs, which
// renders the PNG versions (link previews and the browser icon).
// Everything is flat-shaded polygons on a 200 x 240 canvas.

export const AV_W = 200;
export const AV_H = 240;

const C = {
  // skin, light to dark
  s1: "#f6d0b5", s2: "#efc09f", s3: "#e3ad8d", s4: "#d59b7b", s5: "#c28466",
  // hair, light to dark
  h1: "#c08447", h2: "#9e6534", h3: "#7c4b23", h4: "#5c3517", h5: "#40240e",
  // crewneck
  n1: "#43588a", n2: "#36487a", n3: "#2d3d64", n4: "#243252", n5: "#1b2540",
  // white tee
  t1: "#f6f6f6", t2: "#cfd4dc",
  // face details
  white: "#ffffff", iris: "#3f73c2", iris2: "#7aa8e6", pupil: "#141320",
  brow: "#5c3517", lash: "#3a200c", lip: "#b8605a", lip2: "#94494a",
};

const pts = (list) => list.map(([x, y]) => `${x},${y}`).join(" ");
const poly = (fill, list) => `<polygon fill="${fill}" points="${pts(list)}"/>`;

// A low-poly Bliss-style hill and sky behind me
const BACKDROP = [
  poly("#4fa83a", [[0, 196], [34, 178], [70, 190], [70, 240], [0, 240]]),
  poly("#62bd45", [[34, 178], [96, 170], [70, 190]]),
  poly("#3f9630", [[70, 190], [96, 170], [150, 176], [130, 240], [70, 240]]),
  poly("#57b23f", [[96, 170], [160, 160], [150, 176]]),
  poly("#4aa437", [[150, 176], [160, 160], [200, 172], [200, 240], [130, 240]]),
  // blocky clouds
  `<g fill="#ffffff" opacity="0.9"><rect x="18" y="40" width="26" height="6"/><rect x="24" y="34" width="12" height="6"/><rect x="150" y="26" width="32" height="7"/><rect x="158" y="19" width="14" height="7"/><rect x="164" y="80" width="18" height="5"/></g>`,
  // sparkles
  `<g fill="#fff7a8"><rect x="30" y="110" width="2" height="6"/><rect x="28" y="112" width="6" height="2"/><rect x="172" y="120" width="2" height="6"/><rect x="170" y="122" width="6" height="2"/></g>`,
];

const BODY = [
  // neck (thick), with the shadow the jaw casts on it
  poly(C.s4, [[80, 150], [120, 150], [122, 198], [78, 198]]),
  poly(C.s5, [[80, 150], [120, 150], [121, 176], [100, 186], [79, 176]]),
  poly(C.s3, [[80, 182], [92, 190], [90, 198], [78, 198]]),
  // crewneck: base shape, then left side lit, right side in shadow
  poly(C.n3, [[80, 190], [52, 202], [38, 215], [32, 240], [168, 240], [162, 215], [148, 202], [120, 190]]),
  poly(C.n1, [[80, 192], [52, 202], [62, 217], [88, 207]]),
  poly(C.n2, [[52, 202], [38, 215], [32, 240], [56, 240], [62, 217]]),
  poly(C.n2, [[62, 217], [88, 207], [100, 211], [100, 240], [56, 240]]),
  poly(C.n3, [[120, 192], [148, 202], [138, 217], [112, 207]]),
  poly(C.n4, [[148, 202], [162, 215], [168, 240], [144, 240], [138, 217]]),
  poly(C.n3, [[138, 217], [112, 207], [100, 211], [100, 240], [144, 240]]),
  // arm seams
  poly(C.n5, [[56, 240], [61, 219], [63, 219], [59, 240]]),
  poly(C.n5, [[144, 240], [139, 219], [137, 219], [141, 240]]),
  // white tee showing at the collar
  poly(C.t1, [[84, 191], [116, 191], [110, 200], [100, 204], [90, 200]]),
  poly(C.t2, [[100, 204], [110, 200], [116, 191], [112, 191], [100, 199]]),
  // ribbed collar
  poly(C.n1, [[75, 190], [84, 191], [90, 200], [100, 204], [100, 210], [88, 206], [72, 197]]),
  poly(C.n3, [[125, 190], [116, 191], [110, 200], [100, 204], [100, 210], [112, 206], [128, 197]]),
];

// Head points: a diamond-ish face (wide cheekbones) with a strong, squared jaw
const A = [74, 72], B = [100, 68], Cc = [126, 72];
const D = [64, 96], E = [100, 98], F = [136, 96];
const G = [59, 122], H = [100, 131], I = [141, 122];
const J = [66, 151], K = [100, 147], L = [134, 151];
const M = [87, 171], N = [100, 173], O = [113, 171];
const P = [97, 104], Q = [103, 104], R = [92, 128], S = [108, 128];

const FACE = [
  // ears
  poly(C.s3, [[60, 100], [51, 103], [50, 118], [56, 129], [61, 123]]),
  poly(C.s4, [[56, 107], [53, 115], [57, 122]]),
  poly(C.s4, [[140, 100], [149, 103], [150, 118], [144, 129], [139, 123]]),
  poly(C.s5, [[144, 107], [147, 115], [143, 122]]),
  // forehead
  poly(C.s1, [A, B, E, D]),
  poly(C.s2, [B, Cc, F, E]),
  // eye areas and cheekbones
  poly(C.s2, [D, E, P, R, G]),
  poly(C.s3, [E, F, I, S, Q]),
  // nose
  poly(C.s1, [E, P, R, H]),
  poly(C.s4, [E, Q, S, H]),
  // cheeks
  poly(C.s2, [G, R, K, J]),
  poly(C.s3, [R, H, K]),
  poly(C.s4, [I, S, K, L]),
  poly(C.s4, [S, H, K]),
  // jaw and squared chin
  poly(C.s3, [J, K, M]),
  poly(C.s2, [K, N, M]),
  poly(C.s4, [K, O, N]),
  poly(C.s5, [K, L, O]),
  // jawline edge (darker strip so the jaw reads sharp)
  poly(C.s5, [J, M, [87, 168], [67, 148]]),
  poly("#b07558", [L, O, [113, 168], [133, 148]]),
  // brows
  poly(C.brow, [[71, 104], [78, 99], [91, 100], [92, 104], [79, 102.5]]),
  poly(C.brow, [[129, 104], [122, 99], [109, 100], [108, 104], [121, 102.5]]),
  // mouth
  poly(C.lip2, [[90, 152], [100, 151], [110, 152], [100, 153.5]]),
  poly(C.lip, [[90, 152], [100, 153.5], [110, 152], [104, 155.5], [96, 155.5]]),
];

// ---------- hair: long, spiky anime-style locks ----------
// A base shape around the head, a few big locks flaring out from the crown, long
// side locks hanging past the ears, and long bangs (one falls between the eyes).
const HAIR_OUTLINE = [
  [56, 112], [52, 88], [55, 62], [68, 44], [86, 33], [104, 30], [121, 33], [136, 44], [147, 62],
  [150, 88], [146, 112], [140, 96], [136, 86], [64, 86], [60, 96],
];
// hair behind the ears and neck (drawn behind the face)
const BACK_HAIR = [[52, 96], [150, 96], [150, 140], [138, 150], [62, 150], [50, 140]];

function inside([x, y], shape) {
  let hit = false;
  for (let i = 0, j = shape.length - 1; i < shape.length; j = i++) {
    const [xi, yi] = shape[i], [xj, yj] = shape[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
}

// Small seeded random generator so the hair looks the same every time
function rng(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hairTexture() {
  const rand = rng(65);
  const shades = [C.h1, C.h2, C.h3, C.h4, C.h5];
  const step = 13;
  const grid = [];
  for (let gy = 0, y = 22; y <= 120; gy++, y += step) {
    grid.push([]);
    for (let x = 44; x <= 158; x += step) {
      grid[gy].push([+(x + (rand() - 0.5) * 5).toFixed(1), +(y + (rand() - 0.5) * 5).toFixed(1)]);
    }
  }
  const out = [];
  const shade = (tri) => {
    const cx = (tri[0][0] + tri[1][0] + tri[2][0]) / 3;
    const cy = (tri[0][1] + tri[1][1] + tri[2][1]) / 3;
    // lit from the top left: lighter up top, darker toward the sides and the fringe tips
    const v = rand() * 0.7 + ((cy - 16) / 100) * 0.4 + Math.abs(cx - 92) / 150 - 0.1;
    return shades[Math.max(0, Math.min(4, Math.floor(v * 4)))];
  };
  for (let gy = 0; gy < grid.length - 1; gy++) {
    for (let gx = 0; gx < grid[gy].length - 1; gx++) {
      const a = grid[gy][gx], b = grid[gy][gx + 1], c = grid[gy + 1][gx], d = grid[gy + 1][gx + 1];
      const flip = rand() < 0.5;
      const tris = flip ? [[a, b, d], [a, d, c]] : [[a, b, c], [b, d, c]];
      for (const t of tris) if (t.some((p) => inside(p, HAIR_OUTLINE))) out.push(poly(shade(t), t));
    }
  }
  return out;
}

// One lock of hair: two-tone (lit left half, shaded right half) with a slight bend.
const fix = (p) => [+p[0].toFixed(1), +p[1].toFixed(1)];
function lock(rl, rr, tip, light, dark, bend = 3) {
  const bendAt = (p) => {
    const dx = tip[0] - p[0], dy = tip[1] - p[1];
    const len = Math.hypot(dx, dy) || 1;
    return [p[0] + dx * 0.55 + (-dy / len) * bend, p[1] + dy * 0.55 + (dx / len) * bend];
  };
  const rm = [(rl[0] + rr[0]) / 2, (rl[1] + rr[1]) / 2];
  return [
    poly(light, [rl, bendAt(rl), tip, rm].map(fix)),
    poly(dark, [rm, tip, bendAt(rr), rr].map(fix)),
  ];
}

// Big locks flaring out from the crown, in two layers (a darker one behind) so the
// top looks full. On the sides they droop down a little.
function crownSpikes() {
  const rand = rng(7);
  const out = [];
  const cx = 101, cy = 78, rx = 42, ry = 42;
  const at = (deg) => { const t = (deg * Math.PI) / 180; return [cx + rx * Math.cos(t), cy + ry * Math.sin(t)]; };
  const layer = (angles, minLen, extra, lights, dark, spread) => {
    for (let i = 0; i < angles.length - 1; i++) {
      const mid = (angles[i] + angles[i + 1]) / 2;
      const t = (mid * Math.PI) / 180;
      const side = Math.abs(Math.cos(t));
      const len = minLen + rand() * extra;
      const tip = [cx + (rx + len) * Math.cos(t), cy + (ry + len) * Math.sin(t) + side * 16];
      out.push(...lock(at(angles[i] - spread), at(angles[i + 1] + spread), tip, lights[i % lights.length], dark, 3 + rand() * 3));
    }
  };
  // back layer: shorter, darker, between the front locks
  layer([-182, -154, -127, -102, -78, -53, -26, 2], 14, 7, [C.h3, C.h4], C.h5, 12);
  // front layer: the big locks
  layer([-196, -168, -140, -114, -90, -66, -40, -12, 16], 22, 9, [C.h2, C.h1], C.h4, 14);
  return out;
}

// Long side locks hanging past the ears
function sideLocks() {
  return [
    ...lock([52, 84], [66, 92], [48, 138], C.h2, C.h4, -3),
    ...lock([58, 92], [68, 98], [60, 132], C.h3, C.h5, -2),
    ...lock([136, 92], [150, 84], [154, 138], C.h3, C.h5, 3),
    ...lock([134, 98], [144, 92], [142, 132], C.h2, C.h4, 2),
  ];
}

// Long bangs. The middle one falls between the eyes.
function bangs() {
  const L = [
    [[60, 80], [76, 84], [64, 108], C.h2, C.h4, -2],
    [[70, 80], [88, 82], [80, 109], C.h1, C.h3, 2],
    [[84, 80], [100, 82], [92, 104], C.h2, C.h4, -2],
    [[94, 80], [108, 82], [101, 121], C.h1, C.h3, 2],
    [[104, 80], [120, 82], [112, 104], C.h2, C.h4, 2],
    [[114, 80], [132, 82], [122, 109], C.h2, C.h4, -2],
    [[126, 80], [142, 84], [138, 108], C.h3, C.h5, 2],
  ];
  return L.flatMap(([rl, rr, tip, light, dark, bend]) => lock(rl, rr, tip, light, dark, bend));
}

const CROWN_SPIKES = crownSpikes().join("");
const SIDE_LOCKS = sideLocks().join("");
const BANGS = bangs().join("");
const HAIR_TEXTURE = hairTexture().join("");

const EYES = [[83, 113], [117, 113]];
const eyeShape = (cx, cy) => [[cx - 10, cy], [cx - 6, cy - 4], [cx + 6, cy - 4], [cx + 10, cy], [cx + 6, cy + 3], [cx - 6, cy + 3]];
const oct = (cx, cy, r) => {
  const out = [];
  for (let i = 0; i < 8; i++) {
    const a = (Math.PI / 4) * i + Math.PI / 8;
    out.push([+(cx + r * Math.cos(a)).toFixed(2), +(cy + r * Math.sin(a)).toFixed(2)]);
  }
  return out;
};

/** The inside of the <svg>. `id` keeps gradient/clip ids unique when it's on a page twice. */
export function avatarSVG(id = "av") {
  const eyes = EYES.map(([cx, cy], i) => {
    const shape = eyeShape(cx, cy);
    return `
      <clipPath id="${id}-eye${i}"><polygon points="${pts(shape)}"/></clipPath>
      ${poly(C.white, shape)}
      <g clip-path="url(#${id}-eye${i})"><g class="av-iris">
        ${poly(C.iris, oct(cx, cy, 4.4))}
        ${poly(C.iris2, [[cx - 3, cy + 1], [cx + 3, cy + 1], [cx + 2, cy + 3.5], [cx - 2, cy + 3.5]])}
        <rect x="${cx - 1.4}" y="${cy - 1.4}" width="2.8" height="2.8" fill="${C.pupil}"/>
        <rect x="${cx + 1.2}" y="${cy - 3}" width="1.6" height="1.6" fill="#fff"/>
      </g></g>
      ${poly(C.lash, [[cx - 11, cy], [cx - 6, cy - 5], [cx + 6, cy - 5], [cx + 11, cy], [cx + 6, cy - 3.6], [cx - 6, cy - 3.6]])}
      <g class="av-lid" opacity="0">${poly(C.s3, [[cx - 10.5, cy], [cx - 6, cy - 4.5], [cx + 6, cy - 4.5], [cx + 10.5, cy], [cx + 6, cy + 3.5], [cx - 6, cy + 3.5]])}${poly(C.lash, [[cx - 10, cy + 1.5], [cx + 10, cy + 1.5], [cx + 6, cy + 3.5], [cx - 6, cy + 3.5]])}</g>`;
  }).join("");

  return `
    <defs>
      <linearGradient id="${id}-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#2160d0"/><stop offset="0.55" stop-color="#6fb0ee"/><stop offset="1" stop-color="#c9e6fb"/>
      </linearGradient>
    </defs>
    <rect width="${AV_W}" height="${AV_H}" fill="url(#${id}-sky)"/>
    ${BACKDROP.join("")}
    <g stroke="#00000014" stroke-width="0.5" stroke-linejoin="round">
      ${BODY.join("")}
      <g class="av-head">
        ${poly(C.h4, BACK_HAIR)}
        ${FACE.join("")}
        ${eyes}
        ${CROWN_SPIKES}
        <clipPath id="${id}-hair"><polygon points="${pts(HAIR_OUTLINE)}"/></clipPath>
        ${poly(C.h3, HAIR_OUTLINE)}
        <g clip-path="url(#${id}-hair)">${HAIR_TEXTURE}</g>
        ${SIDE_LOCKS}
        ${BANGS}
      </g>
    </g>`;
}
