import { add, blob, clouds, noise, Painting, person, smooth, way } from './studio.js';

/*
 * One scene for each world. Subjects, poses and drawing are our own, from the premise of each world. A scene gives back
 * the painting, the place of the world in it, its stars, and the pairs of stars that a line joins.
 */

const flat = ([x, y]) => [x, y];
/** Clothes that pull at the joints. */
const wrinkles =
  (amount = 5) =>
  (x, y) =>
    (clouds((x + y) / 34, (y - x) / 15) - 0.5) * amount * 1.6;
/** A strip along a line, `width(v)` wide. */
const strip = (points, width) => {
  const n = points.length - 1;
  return [-0.5, 0.5].map((k) =>
    points.map((p, i) => {
      const [a, b] = [points[Math.max(0, i - 1)], points[Math.min(n, i + 1)]];
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const w = width(i / n) * k;
      return [p[0] - ((b[1] - a[1]) / l) * w, p[1] + ((b[0] - a[0]) / l) * w];
    }),
  );
};

/** Scadrial: somebody jumps through the mist in a cloak of ribbons, and throws a coin. */
function scadrial() {
  const p = new Painting(1000, 860);
  const s = 84;
  const who = person({
    hips: [430, 490],
    head: s,
    spine: [166, 0.1],
    neck: [158, 0.2],
    gaze: [165, 0],
    turn: -35,
    twist: -20,
    build: 1.1,
    arms: [[[-126, 0.25], [-138, 0.2], [-138, 0.1], 0.1], [[74, -0.2], [22, 0.2], [40, 0], 0.8]],
    legs: [[[-66, 0.45], [14, -0.15], [-24, 0.1]], [[26, -0.2], [64, -0.35], [44, -0.1]]],
  });
  const [sl, sr] = who.shoulders;
  const [nx, ny] = who.nape;
  const ends = [[985, 90], [950, 190], [990, 290], [920, 370], [965, 470], [870, 545], [890, 660], [780, 700], [750, 810], [640, 810]];
  ends.forEach(([x, y], i) => {
    const root = [nx + 14 + i * 3, ny + i * 25];
    const bend = i % 2 ? 30 : -30;
    const line = [root, [root[0] + (x - root[0]) * 0.35, root[1] + (y - root[1]) * 0.18 + bend], [root[0] + (x - root[0]) * 0.7, root[1] + (y - root[1]) * 0.62 - bend], [x, y]];
    p.cloth(strip(line, (v) => 46 * (1 - v) ** 0.6 + 4), { folds: 2, depth: 8, seed: i + 1, torn: 0.25, sway: 1, tone: () => 0.5 + (i % 3) * 0.12 });
  });
  p.clay(who.parts, { skin: wrinkles(6), tone: 0.95 });
  for (const { knee, ankle, toe } of who.legs) {
    const cuff = add(knee, [ankle[0] - knee[0], ankle[1] - knee[1], ankle[2] - knee[2]], 0.34);
    p.clay([[cuff, 0.27 * s, ankle, 0.16 * s], [ankle, 0.17 * s, toe, 0.13 * s]], { blend: 4, tone: 0.8, skin: wrinkles(3) });
  }
  [[-62, 40, -120, 190, -60, 340], [-30, 60, -60, 220, 10, 390], [10, 60, 10, 220, 90, 370], [48, 50, 80, 190, 190, 310], [70, 40, 150, 150, 300, 225]].forEach(([ax, ay, bx, by, cx, cy], i) => {
    p.cloth(
      strip([[nx + ax * 0.5, ny + 4], [nx + ax, ny + ay + 20], [nx + bx, ny + by], [nx + cx, ny + cy]], (v) => 46 * (1 - v) ** 0.5 + 5),
      { folds: 2.2, depth: 9, seed: i + 20, torn: 0.3, sway: 0.7 },
    );
  });
  p.cloth(
    [
      [[nx - 56, ny - 22], [sl[0] - 40, sl[1] + 2], [sl[0] - 44, sl[1] + 66]],
      [[nx - 10, ny + 6], [nx - 24, ny + 66], [nx - 30, ny + 130]],
      [[nx + 44, ny - 14], [sr[0] + 26, sr[1] + 6], [sr[0] + 48, sr[1] + 80]],
    ],
    { folds: 7, depth: 10, seed: 5, torn: 0.3 },
  );
  const [hx, hy] = who.skull;
  p.form(
    blob([[hx - 34, hy - 52], [hx + 22, hy - 62], [hx + 62, hy - 22], [hx + 64, hy + 36], [hx + 38, hy + 80], [hx - 20, hy + 76], [hx - 50, hy + 44], [hx - 62, hy - 8]]),
    { round: 36, dents: [[[[hx + 44, hy - 38], [hx + 32, hy + 10], [hx + 10, hy + 70]], 9, 8], [[[hx + 58, hy - 4], [hx + 48, hy + 30], [hx + 24, hy + 74]], 7, 6]] },
  );
  p.form(
    blob([[hx - 38, hy - 36], [hx - 10, hy - 30], [hx, hy + 6], [hx - 10, hy + 48], [hx - 34, hy + 46], [hx - 52, hy + 6]]),
    { round: 14, tone: 0.14, shadow: 0, edge: 0 },
  );
  const [a, b] = who.arms;
  const [l, r] = who.legs;
  const coin = flat(add(a.palm, way(-138), 96));
  return {
    p,
    world: coin,
    stars: [a.palm, a.elbow, sl, who.skull, sr, b.elbow, b.palm, who.root, l.knee, l.toe, r.knee, r.toe, ends[0], ends[4], ends[7]].map(flat),
    lines: [['w', 0], [0, 1], [1, 2], [2, 3], [2, 4], [4, 5], [5, 6], [4, 7], [7, 8], [8, 9], [7, 10], [10, 11], [3, 12], [5, 13], [7, 14]],
  };
}

/** Nalthis: somebody breathes out, with flowers in the wind of a long hair. */
function nalthis() {
  const p = new Painting(1240, 900);
  const o = 90;
  const m = (list) => list.map(([x, y, c]) => [x + o, y, c]);
  p.hair(
    [
      [[360, 210], [430, 110], [620, 60], [860, 120], [1140, 30]],
      [[330, 260], [470, 170], [660, 160], [880, 220], [1140, 160]],
      [[380, 330], [540, 280], [700, 290], [880, 350], [1140, 310]],
      [[430, 420], [560, 430], [700, 440], [880, 510], [1130, 480]],
      [[440, 500], [540, 580], [660, 620], [820, 700], [1090, 690]],
    ].map(m),
    { locks: 17, depth: 15, seed: 3, tone: () => 0.52, thin: 0.25 },
  );
  p.form(
    blob(
      m([
        [272, 268],
        [238, 304],
        [228, 338],
        [232, 356],
        [218, 382],
        [203, 402],
        [208, 417],
        [224, 421, 1],
        [218, 436],
        [205, 448],
        [220, 458, 1],
        [208, 471],
        [215, 486],
        [228, 497],
        [222, 516],
        [230, 540],
        [262, 556],
        [310, 548],
        [352, 536],
        [372, 580],
        [368, 640],
        [326, 706],
        [240, 760],
        [200, 850],
        [700, 860],
        [600, 690],
        [520, 560],
        [500, 400],
        [450, 270],
        [350, 236],
      ]),
    ),
    {
      round: 80,
      dents: [
        [m([[238, 354], [262, 348], [294, 354]]), 22, 9],
        [m([[246, 366], [266, 379], [294, 368]]), 7, 9],
        [m([[249, 371], [236, 378]]), 4, 6],
        [m([[258, 377], [246, 387]]), 4, 6],
        [m([[244, 336], [266, 326], [300, 334]]), 6, 4],
        [m([[220, 458], [240, 459], [257, 452]]), 6, 8],
        [m([[217, 414], [226, 408], [233, 414]]), 7, 6],
        [m([[248, 394], [256, 416], [266, 436]]), 16, 4],
        [m([[352, 536], [390, 500], [420, 440]]), 22, 12],
        [m([[380, 600], [384, 680], [350, 760]]), 20, 8],
        [m([[300, 742], [390, 752], [480, 716]]), 16, 7],
      ],
    },
  );
  p.hair(
    [
      [[250, 268], [320, 188], [450, 196], [560, 290], [640, 420], [720, 600]],
      [[258, 284], [340, 250], [440, 300], [500, 400], [570, 540], [640, 720]],
      [[290, 302], [370, 306], [420, 380], [450, 480], [510, 620], [560, 800]],
    ].map(m),
    { locks: 9, depth: 14, seed: 8, tone: () => 0.64, sway: 0.5, fray: 0.3 },
  );
  const flower = (x, y, size, turn, tone) => {
    for (const [ring, count, k] of [[1, 7, 0], [0.62, 5, 0.4]]) {
      for (let i = 0; i < count; i++) {
        const a = turn + ((i + k) * 360) / count;
        const end = add([x, y, 0], way(a), size * ring);
        const mid = add([x, y, 0], way(a), size * ring * 0.55);
        p.sheet(
          strip([[x, y], flat(mid), flat(end)], (v) => size * ring * (0.16 + 0.75 * Math.sin(Math.PI * Math.min(0.94, v * 0.9 + 0.05)))),
          { relief: (u, v) => size * 0.16 * Math.sin(Math.PI * u) + Math.abs(u - 0.5) * size * 0.12 + noise(u * 16, v) * 1.6, fine: 40, tone: () => tone * (ring < 1 ? 1.12 : 0.95) },
        );
      }
    }
    p.form(
      (c) => {
        c.beginPath();
        c.arc(x, y, size * 0.17, 0, 7);
        c.fill();
      },
      { round: size * 0.15, tone: 0.75 },
    );
  };
  const flowers = [
    [470, 236, 62, 10],
    [566, 300, 46, 40],
    [610, 214, 36, 20],
    [800, 180, 40, 0],
    [760, 420, 50, 25],
    [960, 300, 34, 50],
    [985, 560, 42, 12],
    [1090, 130, 28, 5],
  ];
  for (const [x, y, size, turn] of flowers) flower(x, y, size, turn, 1);
  // The breath.
  p.hair(
    [[[288, 452], [220, 430], [150, 440], [60, 380]], [[288, 456], [220, 456], [140, 480], [40, 470]], [[288, 460], [220, 486], [150, 530], [70, 570]]],
    { locks: 5, depth: 5, seed: 12, tone: () => 1.1, thin: 0.9, fray: 0.7, opacity: 0.6, shadow: 0 },
  );
  p.fade((_, y) => smooth(850, 660, y));
  return {
    p,
    world: [196, 456],
    stars: [[326, 246], [300, 372], [312, 556], ...flowers.map(([x, y]) => [x, y]), [440, 500]],
    lines: [['w', 1], [1, 0], [0, 3], [3, 4], [4, 5], [5, 6], [6, 10], [4, 7], [7, 9], [6, 8], [1, 2], [2, 11], [11, 7]],
  };
}

/** Roshar: a knight throws a spear against the storm. */
function roshar() {
  const p = new Painting(1050, 900);
  const s = 88;
  const who = person({
    hips: [470, 520],
    head: s,
    spine: [190, 0.1],
    neck: [176, 0.1],
    gaze: [172, 0],
    turn: 40,
    twist: 55,
    build: 1.22,
    arms: [[[-118, 0.1], [128, 0.45], [112, 0.2], 1], [[98, 0.35], [84, 0.3], [84, 0], 0.7]],
    legs: [[[-34, -0.1], [-58, -0.3], [18, 0]], [[66, 0.35], [2, 0.1], [80, 0.2]]],
  });
  const [sl, sr] = who.shoulders;
  const [nx, ny] = who.nape;
  // The cape, thrown back by the wind.
  p.cloth(
    [
      [[nx + 10, ny - 10], [nx - 130, ny - 70], [nx - 270, ny + 10], [30, ny - 60]],
      [[nx, ny + 20], [nx - 130, ny + 30], [nx - 260, ny + 110], [20, ny + 90]],
      [[sl[0], sl[1] + 30], [nx - 140, ny + 150], [nx - 260, ny + 210], [50, ny + 270]],
      [[who.waist[0] - 20, who.waist[1]], [nx - 110, ny + 260], [nx - 220, ny + 350], [110, ny + 440]],
    ],
    { folds: 9, depth: 17, seed: 4, torn: 0.35, sway: 0.9, tone: () => 0.62 },
  );
  const [a, b] = who.arms;
  const [l, r] = who.legs;
  // The spear lies on the closed hand.
  const hand = a.palm;
  const aim = way(101);
  const tail = add(hand, aim, -330);
  p.clay([[tail, 6, add(hand, aim, 480), 6.5]], { tone: 0.9 });
  const side = way(191);
  const at = (d, k) => flat(add(add(hand, aim, d), side, k));
  p.form(blob([[...at(470, 0), 1], at(492, 17), [...at(590, 0), 1], at(492, -17)]), { round: 12, tone: 1.2, dents: [[[at(480, 0), at(580, 0)], 3, -5]] });
  p.cloth(strip([at(468, 4), at(430, 60), at(372, 52), at(330, 90)], (v) => 16 - v * 8), { folds: 2, depth: 5, sway: 1, torn: 0.3 });
  // Armour: plates over the joints.
  const plates = [];
  for (const arm of who.arms)
    plates.push(
      [arm.from, 0.34 * s, add(arm.from, [(arm.elbow[0] - arm.from[0]) * 0.3, (arm.elbow[1] - arm.from[1]) * 0.3, 0]), 0.29 * s],
      [add(arm.elbow, [(arm.wrist[0] - arm.elbow[0]) * 0.25, (arm.wrist[1] - arm.elbow[1]) * 0.12, 4]), 0.2 * s, arm.wrist, 0.17 * s],
    );
  for (const leg of who.legs)
    plates.push(
      [
        add(leg.knee, [(leg.from[0] - leg.knee[0]) * 0.55, (leg.from[1] - leg.knee[1]) * 0.55, 0]),
        0.36 * s,
        add(leg.knee, [(leg.from[0] - leg.knee[0]) * 0.12, (leg.from[1] - leg.knee[1]) * 0.12, 0]),
        0.27 * s,
      ],
      [leg.knee, 0.255 * s, add(leg.knee, [(leg.ankle[0] - leg.knee[0]) * 0.3, (leg.ankle[1] - leg.knee[1]) * 0.3, 4]), 0.28 * s],
      [add(leg.knee, [(leg.ankle[0] - leg.knee[0]) * 0.3, (leg.ankle[1] - leg.knee[1]) * 0.3, 4]), 0.28 * s, leg.ankle, 0.18 * s],
      [leg.ankle, 0.19 * s, leg.toe, 0.14 * s],
    );
  p.clay(who.parts, { skin: wrinkles(4), tone: 0.7 });
  p.clay(plates, { blend: 5, tone: 1.12, skin: (x, y) => (clouds(x / 60, y / 60) - 0.5) * 4 });
  // The breastplate and the skirt of plates.
  const { chest, waist, root } = who;
  p.form(
    blob([
      [nx - 46, ny + 8],
      [nx + 44, ny + 8],
      [sr[0] + 4, sr[1] + 60],
      [chest[0] + 74, chest[1] + 40],
      [waist[0] + 48, waist[1] + 8],
      [waist[0] - 42, waist[1] + 8],
      [chest[0] - 66, chest[1] + 26],
      [sl[0] + 4, sl[1] + 54],
    ]),
    {
      round: 52,
      tone: 1.1,
      dents: [
        [[[nx + 18, ny + 30], [chest[0] + 26, chest[1] + 20], [waist[0] + 16, waist[1]]], 5, -7],
        [[[chest[0] - 58, chest[1] + 44], [chest[0] + 10, chest[1] + 66], [chest[0] + 70, chest[1] + 50]], 6, 8],
      ],
    },
  );
  for (let i = 0; i < 6; i++) {
    const t = i / 5;
    const x = waist[0] - 50 + t * 98;
    const drop = 104 + Math.sin(t * 3) * 14;
    p.form(
      blob([
        [x - 13, waist[1] + 4, 1],
        [x + 14, waist[1] + 4, 1],
        [x + 20 + (t - 0.4) * 70, waist[1] + drop - 12],
        [x + (t - 0.4) * 74, waist[1] + drop + 12, 1],
        [x - 18 + (t - 0.4) * 56, waist[1] + drop - 12],
      ]),
      { round: 16, tone: 0.98 },
    );
  }
  // The helm, with its plume.
  const [hx, hy] = who.skull;
  p.hair(
    [
      [[hx + 6, hy - 48], [hx - 30, hy - 110], [hx - 130, hy - 100], [hx - 230, hy - 150]],
      [[hx - 10, hy - 46], [hx - 60, hy - 70], [hx - 150, hy - 40], [hx - 250, hy - 60]],
      [[hx - 30, hy - 36], [hx - 80, hy - 20], [hx - 140, hy + 20], [hx - 210, hy + 20]],
    ],
    { locks: 7, depth: 10, seed: 5, tone: () => 0.75 },
  );
  p.form(
    blob([
      [hx - 8, hy - 54],
      [hx + 34, hy - 42],
      [hx + 50, hy - 8],
      [hx + 58, hy + 10, 1],
      [hx + 44, hy + 46],
      [hx + 14, hy + 64],
      [hx - 34, hy + 54],
      [hx - 48, hy + 6],
      [hx - 40, hy - 36],
    ]),
    {
      round: 34,
      tone: 1.12,
      dents: [[[[hx - 34, hy - 30], [hx + 4, hy - 34], [hx + 36, hy - 34]], 5, -5], [[[hx - 14, hy + 20], [hx + 12, hy + 26], [hx + 48, hy + 24]], 4, 6]],
    },
  );
  p.form(blob([[hx + 2, hy - 8, 1], [hx + 30, hy - 12], [hx + 53, hy - 2, 1], [hx + 30, hy + 4]]), { round: 4, tone: 0.1, shadow: 0, edge: 0 });
  // The shield on the front arm.
  const [cx, cy] = [b.wrist[0] - 4, b.wrist[1] + 10];
  p.form(
    blob([[cx - 8, cy - 112], [cx + 48, cy - 86], [cx + 58, cy], [cx + 24, cy + 118], [cx - 6, cy + 150, 1], [cx - 40, cy + 70], [cx - 50, cy - 20], [cx - 42, cy - 90]]),
    {
      round: 46,
      tone: 1.05,
      dents: [
        [[[cx - 28, cy - 80], [cx + 6, cy - 90], [cx + 38, cy - 70]], 5, 6],
        [[[cx + 38, cy - 70], [cx + 44, cy], [cx, cy + 126]], 5, 6],
        [[[cx - 28, cy - 80], [cx - 36, cy - 10], [cx, cy + 126]], 5, 6],
        [[[cx + 4, cy - 86], [cx + 6, cy + 10], [cx, cy + 120]], 6, -8],
      ],
    },
  );
  return {
    p,
    world: at(618, 0),
    stars: [flat(tail), flat(a.palm), a.elbow, sl, who.skull, sr, [cx, cy], root, l.knee, l.toe, r.knee, r.toe, [40, ny + 80], [130, ny + 430]].map(flat),
    lines: [['w', 1], [1, 0], [1, 2], [2, 3], [3, 4], [3, 5], [5, 6], [3, 7], [7, 8], [8, 9], [7, 10], [10, 11], [3, 12], [12, 13], [13, 7]],
  };
}

/** Taldain: somebody rises from a dune, with the sand in a spiral around them. */
function taldain() {
  const p = new Painting(800, 1000);
  const s = 86;
  const who = person({
    hips: [370, 590],
    head: s,
    spine: [174, 0],
    neck: [166, 0.1],
    gaze: [158, 0.1],
    turn: 20,
    build: 1.05,
    arms: [[[-52, 0.1], [-84, 0.4], [-96, 0.2], 0], [[132, 0.1], [172, 0.2], [176, 0.1], 0.05]],
    legs: [[[-8, 0], [0, 0], [0, 0]], [[10, 0], [4, 0], [0, 0]]],
  });
  const [a, b] = who.arms;
  const top = flat(add(b.palm, way(172), 120));
  const coil = (list, width, seed, tone, front) =>
    p.hair(
      strip(list, (v) => width * (0.55 + 0.45 * Math.sin(v * 3.1))),
      { locks: 6, depth: 8, seed, tone: () => tone, thin: 0.7, fray: front ? 0.12 : 0.05, sway: 0.5, fine: 200 },
    );
  coil([[120, 830], [330, 700], [560, 640], [640, 540]], 100, 3, 0.55);
  coil([[180, 480], [300, 420], [500, 390], [640, 330]], 62, 5, 0.55);
  coil([[455, 235], [520, 170], [590, 150], [600, 90]], 34, 6, 0.6);
  const [nx, ny] = who.nape;
  p.cloth(
    [[[nx - 30, ny], [nx - 90, ny + 180], [nx - 170, 760], [nx - 210, 960]], [[nx + 40, ny], [nx + 60, ny + 200], [nx + 120, 760], [nx + 200, 960]]],
    { folds: 9, depth: 14, seed: 2, torn: 0.2, tone: () => 0.6 },
  );
  p.clay(who.parts, { skin: wrinkles(5), tone: 0.92 });
  p.cloth(
    [
      [[nx - 40, ny + 4], [nx - 66, ny + 150], [nx - 100, 700], [nx - 150, 950]],
      [[nx - 4, ny + 60], [nx - 14, ny + 180], [nx - 20, 700], [nx - 40, 960]],
      [[nx + 40, ny + 4], [nx + 48, ny + 150], [nx + 70, 700], [nx + 110, 950]],
    ],
    { folds: 8, depth: 12, seed: 7, torn: 0.2, sway: 0.3 },
  );
  for (const [arm, seed] of [[a, 3], [b, 4]]) {
    const w = add(arm.elbow, [(arm.wrist[0] - arm.elbow[0]) * 0.45, (arm.wrist[1] - arm.elbow[1]) * 0.45, 0]);
    p.cloth(strip([arm.from, arm.elbow, w].map(flat), (v) => 62 + v * 20), { folds: 3, depth: 9, seed, end: 0.98 });
    p.cloth(
      [[flat(arm.elbow), flat(w)], [[arm.elbow[0] + 4, arm.elbow[1] + 70], [w[0] + (seed === 3 ? 20 : 60), w[1] + 120]]],
      { folds: 3, depth: 8, seed: seed + 5, torn: 0.3, sway: 0.4, tone: () => 0.8 },
    );
  }
  p.form(
    blob([[who.waist[0] - 50, who.waist[1] - 14], [who.waist[0] + 46, who.waist[1] - 16], [who.waist[0] + 50, who.waist[1] + 16], [who.waist[0] - 52, who.waist[1] + 20]]),
    { round: 18, dents: [[[[who.waist[0] - 46, who.waist[1] + 4], [who.waist[0], who.waist[1] + 8], [who.waist[0] + 46, who.waist[1]]], 5, 6]] },
  );
  // A wrapped head that looks up to the light.
  const [hx, hy] = who.skull;
  p.cloth(
    [
      [[hx - 30, hy + 10], [hx - 90, hy + 40], [hx - 150, hy + 20], [hx - 230, hy + 70]],
      [[hx - 30, hy + 44], [hx - 80, hy + 84], [hx - 140, hy + 70], [hx - 210, hy + 130]],
    ],
    { folds: 3, depth: 9, seed: 6, torn: 0.3, sway: 1, tone: () => 0.8 },
  );
  p.clay(who.head, { tone: 1 });
  p.form(
    blob([[hx - 50, hy - 24], [hx - 14, hy - 58], [hx + 30, hy - 46], [hx + 44, hy - 12], [hx + 10, hy - 4], [hx - 4, hy + 40], [hx - 30, hy + 50], [hx - 52, hy + 20]]),
    {
      round: 26,
      dents: [
        [[[hx - 46, hy - 10], [hx - 6, hy - 34], [hx + 40, hy - 22]], 6, 7],
        [[[hx - 48, hy + 10], [hx - 16, hy - 14], [hx + 22, hy - 10]], 6, 7],
        [[[hx - 40, hy + 34], [hx - 20, hy + 6], [hx - 4, hy + 4]], 6, 6],
      ],
    },
  );
  coil([[640, 545], [560, 640], [330, 640], [150, 560], [180, 470]], 74, 8, 0.95, true);
  coil([[635, 335], [650, 290], [560, 262], [470, 262], [450, 235]], 44, 9, 1.05, true);
  // The dune.
  p.form(
    blob([[10, 880], [150, 830], [330, 850], [520, 820], [680, 850], [795, 900], [780, 1000], [20, 1000]]),
    {
      round: 70,
      tone: 0.85,
      dents: [
        [[[60, 900], [260, 890], [420, 930], [600, 910]], 14, 7],
        [[[200, 860], [380, 880], [560, 860], [720, 890]], 10, 6],
        [[[100, 940], [300, 940], [500, 970]], 12, 6],
      ],
    },
  );
  p.fade((x, y) => smooth(995, 890, y) * smooth(0, 110, x) * smooth(800, 690, x));
  return {
    p,
    world: top,
    stars: [b.palm, b.elbow, who.shoulders[1], who.skull, who.shoulders[0], a.elbow, a.palm, who.waist, [185, 480], [640, 540], [150, 850], [670, 850], [645, 320]].map(flat),
    lines: [['w', 0], [0, 1], [1, 2], [2, 3], [2, 4], [4, 5], [5, 6], [2, 7], [6, 8], [8, 7], [7, 9], [7, 10], [10, 11], [9, 12], [12, 'w']],
  };
}

/** Threnody: a hooded shade with a lantern, that ends in smoke. */
function threnody() {
  const p = new Painting(1200, 860);
  const s = 118;
  const who = person({
    hips: [560, 660],
    head: s,
    spine: [198, 0.05],
    neck: [214, 0.1],
    gaze: [196, 0],
    turn: -58,
    build: 0.95,
    arms: [[[-58, 0.3], [-104, 0.25], [-92, 0.1], 0.9], [[-20, 0.1], [-80, 0.3], [-80, 0], 0.4]],
    legs: [[[10, 0], [10, 0], [0, 0]], [[20, 0], [20, 0], [0, 0]]],
  });
  const [nx, ny] = who.nape;
  const [a] = who.arms;
  // The shroud comes apart in the wind.
  p.hair(
    [
      [[nx + 20, ny - 40], [nx + 190, ny - 130], [nx + 420, ny - 60], [1170, ny - 190]],
      [[nx + 30, ny + 20], [nx + 200, ny - 10], [nx + 430, ny + 70], [1180, ny - 20]],
      [[nx + 40, ny + 100], [nx + 200, ny + 130], [nx + 430, ny + 200], [1150, ny + 150]],
      [[nx + 60, ny + 220], [nx + 190, ny + 290], [nx + 400, ny + 340], [1080, ny + 330]],
      [[nx + 60, ny + 330], [nx + 150, ny + 420], [nx + 330, ny + 500], [900, ny + 520]],
    ],
    { locks: 13, depth: 18, seed: 6, tone: () => 0.5, thin: 0.4 },
  );
  p.clay(who.parts.slice(0, 8), { tone: 0.7, skin: wrinkles(5) });
  p.cloth(
    [
      [[nx - 60, ny + 20], [nx - 60, ny + 160], [nx - 10, ny + 330], [nx + 30, 850]],
      [[nx + 10, ny + 40], [nx + 60, ny + 190], [nx + 130, ny + 350], [nx + 200, 850]],
      [[nx + 80, ny - 10], [nx + 170, ny + 130], [nx + 270, ny + 290], [nx + 440, 850]],
    ],
    { folds: 11, depth: 17, seed: 3, torn: 0.2, tone: () => 0.86 },
  );
  p.clay(who.parts.slice(8, 23), { tone: 1.05 });
  const wrist = a.wrist;
  p.cloth(
    [
      [[nx - 66, ny - 34], [who.shoulders[0][0] - 60, who.shoulders[0][1] + 10], [nx - 96, ny + 190]],
      [[nx - 10, ny + 20], [nx + 10, ny + 110], [nx + 10, ny + 250]],
      [[nx + 90, ny - 40], [nx + 160, ny + 70], [nx + 210, ny + 210]],
    ],
    { folds: 8, depth: 15, seed: 14, torn: 0.35, sway: 0.2 },
  );
  p.cloth(
    [
      [[who.shoulders[0][0] - 20, who.shoulders[0][1] - 20], [a.elbow[0] - 6, a.elbow[1] - 34], [wrist[0] + 26, wrist[1] - 26]],
      [[who.shoulders[0][0] + 40, who.shoulders[0][1] + 60], [a.elbow[0] + 10, a.elbow[1] + 60], [wrist[0] + 40, wrist[1] + 130]],
    ],
    { folds: 5, depth: 14, seed: 9, torn: 0.25, sway: 0.35 },
  );
  // The hood.
  const [hx, hy] = who.skull;
  p.form(
    blob([
      [hx - 56, hy - 66],
      [hx + 10, hy - 84],
      [hx + 74, hy - 48],
      [hx + 104, hy + 20],
      [hx + 110, hy + 100],
      [hx + 40, hy + 118],
      [hx - 16, hy + 104],
      [hx - 40, hy + 70],
      [hx - 62, hy + 40],
      [hx - 78, hy - 20],
    ]),
    {
      round: 48,
      dents: [
        [[[hx + 30, hy - 70], [hx + 34, hy], [hx + 10, hy + 100]], 12, 11],
        [[[hx + 70, hy - 40], [hx + 70, hy + 30], [hx + 44, hy + 108]], 11, 10],
        [[[hx + 96, hy + 10], [hx + 90, hy + 60], [hx + 70, hy + 108]], 9, 8],
      ],
    },
  );
  p.form(
    blob([[hx - 58, hy - 46], [hx - 22, hy - 42], [hx - 2, hy + 6], [hx - 16, hy + 62], [hx - 42, hy + 64], [hx - 60, hy + 30], [hx - 68, hy - 10]]),
    { round: 20, tone: 0.13, shadow: 0, edge: 0 },
  );
  // A face, barely lit by the lantern.
  p.form(
    blob([[hx - 44, hy - 20], [hx - 58, hy + 2], [hx - 64, hy + 16, 1], [hx - 54, hy + 22], [hx - 54, hy + 34], [hx - 50, hy + 50], [hx - 26, hy + 54], [hx - 20, hy + 10]]),
    { round: 16, tone: 0.55, shadow: 0, opacity: 0.8, dents: [[[[hx - 54, hy - 4], [hx - 42, hy - 4], [hx - 32, hy]], 8, 7]] },
  );
  // The lantern: a cage around the world.
  const top = [a.palm[0] - 12, a.palm[1] + 16];
  const heart = [top[0], top[1] + 96];
  const [lx, ly] = heart;
  p.form(blob([[lx - 46, ly - 44, 1], [lx, ly - 82], [lx + 46, ly - 44, 1], [lx, ly - 34]]), { round: 18 });
  p.clay([[[lx, ly - 76, 0], 5, [top[0], top[1] - 8, 0], 5], ...[-40, -14, 14, 40].map((x) => [[lx + x, ly - 42, 0], 3.4, [lx + x * 0.94, ly + 46, 0], 3.4])], { blend: 3 });
  p.form(blob([[lx - 44, ly + 42, 1], [lx + 44, ly + 42, 1], [lx + 34, ly + 62], [lx - 34, ly + 62]]), { round: 12 });
  p.fade((_, y) => smooth(855, 690, y));
  return {
    p,
    world: heart,
    stars: [
      a.palm,
      a.elbow,
      who.shoulders[0],
      who.skull,
      [hx + 104, hy + 20],
      [nx + 190, ny - 100],
      [900, ny - 40],
      [1150, ny - 170],
      [nx + 300, ny + 160],
      [1060, ny + 200],
      [nx + 20, ny + 330],
      [nx + 260, ny + 400],
    ].map(flat),
    lines: [['w', 0], [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [4, 8], [8, 9], [2, 10], [10, 11], [11, 8]],
  };
}

/** Sel: the lord of a fallen city falls with it, and reaches for the crown. */
function sel() {
  const p = new Painting(960, 960);
  const s = 92;
  const who = person({
    hips: [500, 620],
    head: s,
    spine: [-66, 0.1],
    neck: [-52, 0.1],
    gaze: [-40, 0],
    turn: 0,
    twist: -10,
    build: 1.18,
    arms: [[[-140, 0.35], [-172, 0.1], [-160, 0], 0], [[172, 0.3], [158, 0.1], [166, 0.1], 0.1]],
    legs: [[[118, 0.3], [82, -0.2], [112, 0]], [[152, 0.35], [112, -0.1], [140, 0]]],
  });
  const { nape, chest, waist, root } = who;
  const [a, b] = who.arms;
  const [l, r] = who.legs;
  // The mantle is left behind by the fall.
  p.cloth(
    [
      [[nape[0] - 30, nape[1] + 20], [nape[0] - 90, nape[1] - 150], [nape[0] - 30, 290], [nape[0] - 110, 90]],
      [[chest[0], chest[1] + 40], [chest[0] + 10, chest[1] - 140], [chest[0] + 40, 250], [chest[0], 40]],
      [[root[0], root[1] + 40], [root[0] + 60, root[1] - 150], [root[0] + 50, 260], [root[0] + 110, 70]],
    ],
    { folds: 11, depth: 20, seed: 5, torn: 0.35, sway: 0.9, tone: () => 0.5 },
  );
  p.clay(who.parts, { skin: (x, y) => (clouds(x / 50, y / 50) - 0.5) * 5, tone: 1.06 });
  // Only the hips are covered: the cloth goes up with the legs.
  p.cloth(
    [
      [[waist[0] + 14, waist[1] - 46], [root[0] - 30, root[1] - 130], [root[0] + 20, root[1] - 250], [root[0] - 30, root[1] - 340]],
      [[waist[0] + 10, waist[1] + 10], [root[0] + 50, root[1] - 40], [root[0] + 110, root[1] - 170], [root[0] + 130, root[1] - 300]],
      [[waist[0] - 4, waist[1] + 50], [root[0] + 70, root[1] + 40], [root[0] + 190, root[1] - 40], [root[0] + 290, root[1] - 190]],
    ],
    { folds: 8, depth: 15, seed: 8, torn: 0.35, sway: 0.6, tone: () => 0.86 },
  );
  // The head hangs back, and the hair flies up.
  const [hx, hy] = who.skull;
  p.clay(who.head, { tone: 1.08 });
  p.form(
    blob([[hx + 6, hy + 34], [hx + 34, hy + 22], [hx + 44, hy - 4], [hx + 36, hy - 26], [hx + 10, hy - 34], [hx - 22, hy - 20], [hx - 30, hy + 10], [hx - 16, hy + 32]]),
    {
      round: 28,
      tone: 1.1,
      dents: [
        [[[hx - 16, hy - 6], [hx - 6, hy - 14], [hx + 4, hy - 12]], 7, 8],
        [[[hx + 8, hy + 16], [hx + 18, hy + 8], [hx + 28, hy + 8]], 6, 8],
        [[[hx + 22, hy - 16], [hx + 30, hy - 6]], 5, 7],
      ],
    },
  );
  p.hair(
    [
      [[hx - 14, hy + 30], [hx - 70, hy - 10], [hx - 70, hy - 110], [hx - 140, hy - 210]],
      [[hx - 26, hy + 6], [hx - 46, hy - 50], [hx - 20, hy - 130], [hx - 70, hy - 240]],
      [[hx - 16, hy - 20], [hx - 16, hy - 60], [hx + 10, hy - 120], [hx - 10, hy - 200]],
    ],
    { locks: 6, depth: 10, seed: 6, tone: () => 0.62 },
  );
  // The crown, broken in two, and pieces of stone.
  const crown = (x, y, turn, size, from, to) => {
    const at = (u, v) => {
      const angle = Math.PI * (0.06 + u * 0.88);
      const [ex, ey] = [-Math.cos(angle) * size, Math.sin(angle) * size * 0.3 - v * size * (0.42 + 0.5 * Math.abs(Math.cos(u * Math.PI * 4)) ** 2)];
      const t = (turn * Math.PI) / 180;
      return [x + ex * Math.cos(t) - ey * Math.sin(t), y + ex * Math.sin(t) + ey * Math.cos(t)];
    };
    const many = Array.from({ length: 13 }, (_, i) => from + ((to - from) * i) / 12);
    p.form(
      (c) => {
        c.beginPath();
        for (const u of many) c.lineTo(...at(u, 0));
        for (let i = 0; i < 60; i++) c.lineTo(...at(to - ((to - from) * i) / 59, 1));
        c.fill();
      },
      { round: size * 0.4, tone: 1.15, dents: [[many.map((u) => at(u, 0.14)), 5, 7], [many.map((u) => at(u, 0.3)), 5, 7]] },
    );
  };
  const [mx, my] = [b.palm[0] + 70, b.palm[1] - 50];
  crown(mx - 6, my + 10, 20, 116, 0, 0.56);
  crown(mx + 34, my - 2, 46, 116, 0.6, 1);
  [
    [mx - 150, my + 40, 16],
    [mx + 96, my + 96, 22],
    [mx + 60, my + 170, 13],
    [mx - 220, my + 110, 12],
    [110, 420, 20],
    [80, 620, 14],
    [820, 640, 28],
    [720, 780, 18],
    [560, 850, 24],
    [300, 890, 15],
    [860, 480, 14],
  ].forEach(([x, y, q], i) => {
    p.form(blob([0, 1, 2, 3, 4].map((k) => [...flat(add([x, y, 0], way(k * 72 + i * 31), q * (0.8 + noise(i * 3 + k, 2) * 0.7))), 1])), { round: q, tone: 0.95 });
  });
  const world = [mx + 30, my - 104];
  return {
    p,
    world,
    stars: [b.palm, b.elbow, b.from, a.from, a.elbow, a.palm, who.skull, root, l.knee, l.toe, r.knee, r.toe, [mx - 106, my], [mx + 120, my + 60]].map(flat),
    lines: [['w', 12], ['w', 13], [12, 0], [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [3, 6], [2, 7], [7, 8], [8, 9], [7, 10], [10, 11]],
  };
}

/** One feather: a quill, and barbs that point to its end. */
function feather(p, [x, y], angle, length, width, bend, tone, sway = 0) {
  const start = [x, y, 0];
  const line = [start, add(start, way(angle + bend * 0.25), length * 0.36), add(add(start, way(angle + bend * 0.25), length * 0.36), way(angle + bend * 0.75), length * 0.34)];
  line.push(add(line[2], way(angle + bend * 1.3), length * 0.3));
  p.sheet(
    strip(line.map(flat), (v) => width * Math.sin(Math.PI * Math.min(0.97, 0.12 + v * 0.86)) ** 0.55),
    {
      fine: 60,
      shadow: 0.42,
      tone: () => tone,
      sway: sway ? (_, v) => sway * v * v : undefined,
      relief: (u, v) => width * 0.16 * Math.sin(Math.PI * u) + Math.max(0, 1 - Math.abs(u - 0.5) * 16) * 3 + noise((v * length) / 7 - Math.abs(u - 0.5) * 7, 4) * 2.4,
    },
  );
}

/** First of the Sun: a great bird turns in the wind, with the world in its beak. */
function firstOfTheSun() {
  const p = new Painting(1360, 1200, { left: 110, top: 250 });
  const wing = (root, elbow, wrist, from, to, size, tone, seed) => {
    const spots = through3(root, elbow, wrist);
    for (let i = 0; i < 17; i++) {
      const t = i / 16;
      const jig = (noise(i * 1.7, seed) - 0.5) * 5;
      feather(p, spots(0.04 + t * 0.96), from + (to - from) * t ** 1.25 + jig, size * (0.56 + 0.52 * t ** 1.1), 46, 12, tone * (0.84 + 0.1 * (i % 2)), 0.35);
    }
    for (let i = 0; i < 15; i++) feather(p, spots(i / 14), from + (to - from) * (i / 14) ** 1.3, size * (0.34 + 0.16 * (i / 14)), 38, 9, tone * 0.95);
    for (let i = 0; i < 15; i++) feather(p, spots(i / 14), from + (to - from) * (i / 14) ** 1.3, size * 0.2, 32, 6, tone * 1.06);
    p.clay([[[...root, 0], 34, [...elbow, 0], 26], [[...elbow, 0], 26, [...wrist, 0], 15]], { tone, skin: (x, y) => (noise(x / 9, y / 9) - 0.5) * 8 });
  };
  const through3 = (a, b, c) => (t) => {
    const [q, w] = t < 0.5 ? [a, b] : [b, c];
    const k = (t % 0.5) * 2 + (t === 1 ? 1 : 0);
    return [q[0] + (w[0] - q[0]) * k, q[1] + (w[1] - q[1]) * k];
  };
  // The far wing, then the tail.
  wing([500, 480], [380, 330], [250, 210], 60, -150, 330, 0.62, 2);
  [[62, 470, 14], [48, 520, 20], [36, 430, 24], [74, 400, 8], [54, 600, 30]].forEach(([angle, length, bend], i) => {
    feather(p, [700, 640], angle, length, 50, bend, 0.72 + i * 0.05, 1);
  });
  // The body goes down towards the left.
  p.form(
    blob([[330, 560], [370, 510], [450, 490], [560, 500], [680, 560], [770, 660], [740, 700], [640, 720], [510, 710], [400, 660], [340, 620]]),
    {
      round: 82,
      tone: 1,
      dents: Array.from({ length: 34 }, (_, i) => {
        const [x, y] = [400 + (i % 9) * 36 + (i % 2) * 12, 540 + Math.floor(i / 9) * 38 + (i % 9) * 9];
        return [[[x, y], [x + 16, y + 16], [x + 36, y + 8]], 6, 5];
      }),
    },
  );
  wing([540, 530], [690, 330], [850, 180], 28, 168, 380, 1.02, 5);
  // Head, crest and beak.
  [[118, 120], [134, 150], [150, 130], [100, 100]].forEach(([angle, length], i) => {
    feather(p, [356, 520], angle, length, 26, 20, 0.8 + i * 0.06, 0.6);
  });
  p.form(
    blob([[276, 560], [300, 508], [350, 488], [404, 510], [430, 560], [400, 616], [340, 624], [292, 604]]),
    { round: 48, tone: 1.08, dents: [[[[330, 600], [370, 604], [410, 580]], 8, 5], [[[350, 510], [384, 530], [402, 560]], 8, 4]] },
  );
  p.form(blob([[296, 540], [258, 548], [214, 582], [206, 622, 1], [232, 604], [262, 596], [296, 600]]), { round: 22, tone: 1.15 });
  p.form(blob([[290, 596], [256, 604], [234, 624, 1], [262, 628], [298, 616]]), { round: 14, tone: 0.9 });
  p.form(
    (c) => {
      c.beginPath();
      c.arc(320, 550, 11, 0, 7);
      c.fill();
    },
    { round: 8, tone: 0.16, shadow: 0 },
  );
  p.form(
    (c) => {
      c.beginPath();
      c.arc(317, 546, 3.4, 0, 7);
      c.fill();
    },
    { round: 3, tone: 1.5, shadow: 0 },
  );
  return {
    p,
    world: [186, 650],
    stars: [[320, 550], [430, 540], [540, 530], [690, 330], [850, 180], [1010, 150], [1080, 420], [380, 330], [250, 210], [110, 130], [740, 660], [1060, 830], [900, 880]],
    lines: [['w', 0], [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [4, 6], [6, 10], [1, 7], [7, 8], [8, 9], [2, 10], [10, 11], [10, 12]],
  };
}

/** Lumar: a ship climbs a wave of spores. */
function lumar() {
  const p = new Painting(1100, 1000);
  const t = (-11 * Math.PI) / 180;
  const at = (x, y) => [540 + (x - 540) * Math.cos(t) - (y - 700) * Math.sin(t), 700 + (x - 540) * Math.sin(t) + (y - 700) * Math.cos(t)];
  const m = (list) => list.map(([x, y, c]) => [...at(x, y), c]);
  const rod = (a, b, q, w) => p.clay([[[...at(...a), 0], q, [...at(...b), 0], w]], { tone: 0.85 });
  // The sea behind.
  p.hair(
    [
      [[20, 700], [260, 780], [560, 760], [860, 640], [1080, 660]],
      [[10, 800], [280, 860], [580, 840], [880, 740], [1090, 760]],
      [[60, 900], [300, 930], [600, 920], [880, 850], [1060, 860]],
    ],
    { locks: 10, depth: 14, seed: 4, tone: () => 0.5, sway: 0.7, fray: 0.25, start: 0.1 },
  );
  rod([330, 700], [330, 230], 9, 5);
  rod([540, 700], [540, 130], 11, 5);
  rod([740, 700], [740, 260], 9, 5);
  rod([860, 640], [1040, 560], 9, 4);
  const sail = (x, top, bottom, a, b, seed) => {
    const swell = 46;
    rod([x - a - 12, top], [x + a + 12, top], 5, 5);
    p.sheet(
      [-1, -0.5, 0, 0.5, 1].map((k) =>
        m([
          [x + a * k, top],
          [x + (a + (b - a) * 0.4) * k + swell * (1 - k * k * 0.4), top + (bottom - top) * 0.45],
          [x + b * k + swell * 0.35 * (1 - k * k * 0.3), bottom - (1 - k * k) * 26],
        ]),
      ),
      {
        relief: (u, v) =>
          46 * Math.sin(Math.PI * (0.1 + v * 0.8)) * (0.7 + 0.3 * Math.sin(Math.PI * u)) + 5 * Math.abs(Math.sin(u * 13 + seed)) * (1 - v * 0.6) + (noise(u * 7, v * 5 + seed) - 0.5) * 8,
        sway: (_, v) => 0.25 * Math.sin(v * 3),
        tone: () => 1.02,
      },
    );
  };
  p.cloth([m([[880, 620], [960, 480], [1020, 566]]), m([[760, 610], [770, 440], [750, 290]])], { folds: 3, depth: 14, seed: 3, sway: 0.2, tone: () => 0.8 });
  sail(740, 290, 400, 60, 78, 1);
  sail(740, 412, 590, 82, 100, 2);
  sail(330, 262, 380, 58, 74, 3);
  sail(330, 392, 580, 78, 98, 4);
  sail(540, 170, 290, 62, 80, 5);
  sail(540, 302, 430, 86, 102, 6);
  sail(540, 442, 620, 106, 122, 7);
  for (const [x, y, q] of [[540, 132, 150], [330, 232, 90], [740, 262, 90]])
    p.cloth(strip(m([[x, y], [x - q * 0.35, y - 16], [x - q * 0.7, y + 10], [x - q, y - 14]]), (v) => 26 * (1 - v * 0.7)), { folds: 2, depth: 6, sway: 0.9, seed: q });
  p.form(
    blob(
      m([
        [196, 600, 1],
        [230, 640],
        [330, 668],
        [520, 676],
        [700, 660],
        [800, 632],
        [900, 590, 1],
        [880, 660],
        [830, 740],
        [740, 806],
        [560, 826],
        [380, 816],
        [280, 780],
        [226, 700],
      ]),
    ),
    {
      round: 90,
      tone: 0.95,
      dents: [
        ...[0, 1, 2, 3, 4].map((i) => [m([[214 + i * 14, 646 + i * 32], [380, 706 + i * 24], [560, 716 + i * 24], [740, 694 + i * 24], [866 - i * 22, 636 + i * 30]]), 5, 5]),
        [m([[200, 612], [330, 676], [520, 684], [700, 668], [890, 600]]), 8, -10],
      ],
    },
  );
  for (let i = 0; i < 7; i++) {
    const [x, y] = at(300 + i * 72, 716 - Math.abs(i - 2.5) * 5);
    p.form(
      (c) => {
        c.beginPath();
        c.arc(x, y, 9, 0, 7);
        c.fill();
      },
      { round: 7, tone: 0.2, shadow: 0 },
    );
  }
  // The wave in front breaks on the hull.
  p.hair(
    [
      [[60, 960], [220, 830], [420, 800], [640, 830], [860, 740], [1040, 800]],
      [[90, 985], [280, 880], [460, 850], [680, 880], [880, 820], [1070, 870]],
      [[160, 995], [340, 950], [520, 930], [700, 950], [880, 910], [1040, 950]],
    ],
    { locks: 11, depth: 17, seed: 9, tone: () => 0.86, sway: 0.6, fray: 0.3, thin: 0.3, start: 0.1 },
  );
  p.hair(
    [[[900, 760], [990, 700], [1050, 600], [980, 560], [930, 610]], [[930, 820], [1050, 740], [1085, 600], [1000, 520], [900, 600]]],
    { locks: 6, depth: 12, seed: 2, tone: () => 0.9, sway: 0.5, fray: 0.35, start: 0.3 },
  );
  p.fade((x, y) => smooth(998, 930, y) * smooth(0, 90, x));
  return {
    p,
    world: at(540, 66),
    stars: [at(540, 132), at(330, 232), at(740, 262), at(196, 600), at(900, 590), at(1040, 560), at(280, 780), at(740, 806), at(540, 620), [120, 860], [1030, 640]],
    lines: [['w', 0], [0, 1], [0, 2], [1, 3], [2, 5], [5, 4], [3, 6], [6, 7], [7, 4], [0, 8], [6, 9], [7, 10]],
  };
}

/** Komashi: a painter against the nightmares, with a brush as long as a spear. */
function komashi() {
  const p = new Painting(1190, 900);
  const s = 86;
  const who = person({
    hips: [480, 540],
    head: s,
    spine: [172, 0.1],
    neck: [164, 0.1],
    gaze: [170, 0],
    turn: 30,
    twist: 15,
    build: 1,
    arms: [[[-46, 0.35], [78, 0.45], [70, 0.2], 1], [[62, 0.3], [112, 0.2], [100, 0], 1]],
    legs: [[[-46, 0.15], [-16, -0.2], [-60, 0.1]], [[48, 0.25], [8, 0], [70, 0.2]]],
  });
  const { nape, waist, root, chest } = who;
  const [a, b] = who.arms;
  const [l, r] = who.legs;
  const aim = Math.atan2(b.palm[0] - a.palm[0], b.palm[1] - a.palm[1]) * (180 / Math.PI);
  const end = add(b.palm, way(aim), 200);
  const butt = add(a.palm, way(aim + 180), 200);
  const nib = flat(add(end, way(aim), 128));
  // The stroke: a wave of ink across the sky.
  p.hair(
    [
      [nib, [1130, 420], [1080, 660], [820, 800], [520, 850], [260, 800], [60, 640]],
      [[nib[0] - 20, nib[1] + 30], [1010, 460], [960, 620], [800, 720], [520, 770], [290, 740], [90, 600]],
    ],
    { locks: 7, depth: 12, seed: 5, tone: () => 0.62, sway: 0.7, fray: 0.45, thin: 0.6, fine: 260 },
  );
  p.hair(
    [[[1040, 600], [1140, 690], [1110, 800], [1020, 790], [1030, 740]], [[1000, 670], [1080, 730], [1060, 770], [1030, 770], [1050, 750]]],
    { start: 0.3, locks: 4, depth: 8, seed: 2, tone: () => 0.6, fray: 0.3 },
  );
  p.cloth(
    [
      [[nape[0] - 20, nape[1] + 20], [nape[0] - 150, nape[1] + 60], [nape[0] - 260, nape[1] + 180], [nape[0] - 390, nape[1] + 150]],
      [[waist[0] - 40, waist[1]], [waist[0] - 140, waist[1] + 40], [waist[0] - 240, waist[1] + 130], [waist[0] - 360, waist[1] + 150]],
    ],
    { folds: 6, depth: 15, seed: 4, torn: 0.3, sway: 0.9, tone: () => 0.6 },
  );
  p.clay(who.parts, { skin: wrinkles(5), tone: 0.92 });
  // Wide trousers, a robe crossed on the chest, and a sash.
  for (const [leg, seed] of [[l, 3], [r, 6]])
    p.cloth(
      strip([[(leg.from[0] + root[0]) / 2, leg.from[1] - 20], flat(leg.knee), flat(add(leg.knee, [(leg.ankle[0] - leg.knee[0]) * 0.72, (leg.ankle[1] - leg.knee[1]) * 0.72, 0]))], (v) => 96 + v * 30),
      { folds: 5, depth: 13, seed, torn: 0.12 },
    );
  p.cloth(
    [
      [[nape[0] - 50, nape[1] + 4], [chest[0] - 66, chest[1] + 30], [waist[0] - 60, waist[1] + 10], [root[0] - 92, root[1] + 90]],
      [[nape[0] + 10, nape[1] + 30], [chest[0] + 6, chest[1] + 40], [waist[0], waist[1] + 10], [root[0], root[1] + 120]],
      [[nape[0] + 56, nape[1] + 4], [chest[0] + 70, chest[1] + 20], [waist[0] + 54, waist[1]], [root[0] + 96, root[1] + 80]],
    ],
    { folds: 7, depth: 11, seed: 9, torn: 0.2 },
  );
  p.form(
    blob([[waist[0] - 60, waist[1] - 24], [waist[0] + 54, waist[1] - 32], [waist[0] + 58, waist[1] + 16], [waist[0] - 62, waist[1] + 26]]),
    { round: 24, tone: 0.75, dents: [[[[waist[0] - 58, waist[1]], [waist[0] + 56, waist[1] - 8]], 5, 7]] },
  );
  p.clay([[butt, 7, end, 9]], { tone: 1.1 });
  p.clay(who.parts.slice(8, 34).filter((_, i) => i % 1 === 0), { tone: 1 });
  for (const [arm, seed] of [[a, 2], [b, 7]])
    p.cloth(
      [
        [flat(add(arm.from, [0, -26, 0])), flat(add(arm.elbow, [6, -26, 0])), flat(add(arm.wrist, [-14, -22, 0]))],
        [flat(add(arm.from, [-6, 34, 0])), flat(add(arm.elbow, [-10, 66, 0])), flat(add(arm.wrist, [-34, 104, 0]))],
      ],
      { folds: 4, depth: 12, seed, torn: 0.15, sway: 0.25 },
    );
  // Hair tied up, and a face that looks at the stroke.
  const [hx, hy] = who.skull;
  p.hair(
    [[[hx - 20, hy - 30], [hx - 90, hy - 60], [hx - 150, hy - 10], [hx - 220, hy - 40]], [[hx - 30, hy + 4], [hx - 90, hy - 10], [hx - 140, hy + 50], [hx - 210, hy + 40]]],
    { locks: 5, depth: 9, seed: 3, tone: () => 0.5 },
  );
  p.form(
    blob([
      [hx - 30, hy - 40],
      [hx + 14, hy - 48],
      [hx + 40, hy - 26],
      [hx + 46, hy],
      [hx + 58, hy + 14, 1],
      [hx + 47, hy + 22],
      [hx + 48, hy + 38],
      [hx + 38, hy + 54],
      [hx + 4, hy + 50],
      [hx - 30, hy + 28],
    ]),
    { round: 30, tone: 1.08, dents: [[[[hx + 20, hy], [hx + 34, hy + 1], [hx + 44, hy - 3]], 7, 7], [[[hx + 30, hy + 34], [hx + 48, hy + 33]], 4, 6]] },
  );
  p.hair(
    [[[hx + 42, hy - 30], [hx + 8, hy - 56], [hx - 34, hy - 38], [hx - 40, hy + 14]], [[hx + 38, hy - 14], [hx + 10, hy - 22], [hx - 10, hy], [hx - 16, hy + 34]]],
    { locks: 5, depth: 8, seed: 7, tone: () => 0.5, fray: 0.1, sway: 0 },
  );
  // The head of the brush.
  const side = way(aim + 90);
  const on = (d, k) => flat(add(add(end, way(aim), d), side, k));
  p.form(blob([on(-26, 13), on(10, 17), on(10, -17), on(-26, -13)]), { round: 14, tone: 0.8 });
  p.sheet(
    [[on(6, 16), on(50, 34), on(96, 18), nib], [on(6, 0), on(50, 0), on(96, 0), nib], [on(6, -16), on(50, -34), on(96, -18), nib]],
    { relief: (u, v) => 30 * Math.sin(Math.PI * u) + noise(u * 34, v) * 6, fine: 60, tone: (_, v) => 1.1 - v * 0.35 },
  );
  return {
    p,
    world: flat(add(end, way(aim), 168)),
    stars: [end, b.palm, a.palm, butt, b.from, who.skull, a.from, root, l.knee, l.toe, r.knee, r.toe, [1040, 560], [820, 760], [500, 810], [250, 770]].map(flat),
    lines: [['w', 0], [0, 1], [1, 2], [2, 3], [1, 4], [4, 5], [5, 6], [6, 2], [4, 7], [7, 8], [8, 9], [7, 10], [10, 11], ['w', 12], [12, 13], [13, 14], [14, 15]],
  };
}

/** Canticle: somebody runs before a sun that burns everything. */
function canticle() {
  const p = new Painting(1220, 1000, { left: 20, top: 90 });
  const [x, y] = [720, 400];
  const centre = [x, y, 0];
  for (const [count, from, long, wide, tone, k] of [[18, 150, 300, 58, 0.5, 0.5], [18, 140, 205, 66, 0.82, 0]]) {
    for (let i = 0; i < count; i++) {
      const angle = ((i + k) * 360) / count;
      const length = long * (0.82 + 0.36 * noise(i * 2.3, count + k));
      const line = [
        add(centre, way(angle), from),
        add(add(centre, way(angle), from + length * 0.3), way(angle + 90), 26),
        add(add(centre, way(angle), from + length * 0.62), way(angle + 90), -16),
        add(add(centre, way(angle), from + length), way(angle + 90), 34),
      ];
      p.sheet(
        strip(line.map(flat), (v) => wide * (1 - v) ** 0.75 + 1.5),
        { fine: 70, relief: (u, v) => 16 * Math.sin(Math.PI * u) + noise(u * 9, v * 2 + i) * 6, tone: () => tone, sway: (_, v) => 0.8 * v * v, shadow: 0.3 },
      );
    }
  }
  p.form(
    (c) => {
      c.beginPath();
      c.arc(x, y, 172, 0, Math.PI * 2);
      c.moveTo(x + 118, y);
      c.arc(x, y, 118, Math.PI * 2, 0, true);
      c.fill();
    },
    { round: 26, tone: 1.1, dents: Array.from({ length: 48 }, (_, i) => [[flat(add(centre, way(i * 7.5), 134)), flat(add(centre, way(i * 7.5), 158))], 4, 5]) },
  );
  p.form(
    (c) => {
      c.beginPath();
      c.arc(x, y, 118, 0, 7);
      c.fill();
    },
    { round: 60, tone: 0.42, edge: 0 },
  );
  const s = 66;
  const who = person({
    hips: [330, 640],
    head: s,
    spine: [-160, 0.1],
    neck: [-150, 0.1],
    gaze: [-162, 0],
    turn: -62,
    build: 1.05,
    arms: [[[-64, 0.3], [-128, 0.3], [-130, 0], 0.7], [[72, -0.2], [2, 0.1], [-10, 0], 0.7]],
    legs: [[[-74, 0.2], [6, -0.1], [-52, 0]], [[52, -0.1], [98, -0.3], [58, 0]]],
  });
  const [nx, ny] = who.nape;
  const [a, b] = who.arms;
  const [l, r] = who.legs;
  p.cloth(
    [
      [[nx + 6, ny - 14], [nx + 110, ny - 70], [nx + 220, ny - 10], [nx + 370, ny - 60]],
      [[nx + 10, ny + 60], [nx + 130, ny + 60], [nx + 230, ny + 120], [nx + 390, ny + 70]],
      [[nx + 30, ny + 150], [nx + 130, ny + 190], [nx + 220, ny + 240], [nx + 330, ny + 230]],
    ],
    { folds: 8, depth: 14, seed: 6, torn: 0.35, sway: 1, tone: () => 0.62 },
  );
  p.clay(who.parts, { skin: wrinkles(5), tone: 1 });
  p.cloth(
    [
      [[nx - 40, ny + 6], [who.chest[0] - 46, who.chest[1] + 10], [who.root[0] - 50, who.root[1] + 20], [who.root[0] - 60, who.root[1] + 90]],
      [[nx + 40, ny + 2], [who.chest[0] + 50, who.chest[1] + 10], [who.root[0] + 48, who.root[1] + 10], [who.root[0] + 90, who.root[1] + 80]],
    ],
    { folds: 6, depth: 10, seed: 3, torn: 0.25 },
  );
  const [hx, hy] = who.skull;
  p.form(
    blob([
      [hx + 24, hy - 30],
      [hx - 8, hy - 38],
      [hx - 34, hy - 20],
      [hx - 38, hy + 2],
      [hx - 46, hy + 12, 1],
      [hx - 38, hy + 18],
      [hx - 38, hy + 30],
      [hx - 30, hy + 42],
      [hx - 2, hy + 40],
      [hx + 24, hy + 20],
    ]),
    { round: 24, tone: 1.08, dents: [[[[hx - 34, hy], [hx - 18, hy]], 6, 7]] },
  );
  p.hair(
    [
      [[hx - 32, hy - 24], [hx, hy - 48], [hx + 60, hy - 50], [hx + 120, hy - 80]],
      [[hx - 20, hy - 14], [hx + 6, hy - 16], [hx + 60, hy - 10], [hx + 130, hy - 20]],
      [[hx + 4, hy + 10], [hx + 24, hy + 20], [hx + 60, hy + 20], [hx + 100, hy + 40]],
    ],
    { locks: 6, depth: 9, seed: 2, tone: () => 0.55 },
  );
  p.cloth(
    strip([[nx - 22, ny - 22], [nx + 50, ny - 30], [nx + 150, ny - 70], [nx + 270, ny - 40], [nx + 360, ny - 130]], (v) => 34 - v * 14),
    { folds: 3, depth: 8, seed: 8, sway: 1, torn: 0.3 },
  );
  return {
    p,
    world: [x, y],
    core: 104,
    stars: [...[0, 60, 120, 180, 240, 300].map((d) => add(centre, way(d + 20), 330)), who.skull, a.palm, a.elbow, who.nape, b.elbow, b.palm, who.root, l.knee, l.toe, r.knee, r.toe].map(flat),
    lines: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 0],
      ['w', 2],
      ['w', 4],
      ['w', 0],
      [4, 6],
      [6, 9],
      [9, 8],
      [8, 7],
      [9, 10],
      [10, 11],
      [9, 12],
      [12, 13],
      [13, 14],
      [12, 15],
      [15, 16],
    ],
  };
}

export const FIGURES = { scadrial, nalthis, roshar, taldain, threnody, sel, 'first-of-the-sun': firstOfTheSun, lumar, komashi, canticle };
