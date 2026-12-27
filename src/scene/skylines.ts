import { random } from '../atlas/layout';

/**
 * Silhouettes, drawn once on a canvas that wraps around the sky: its middle is in front of the reader.
 * Red holds the distance: far rows fade into the haze. Green and blue hold two kinds of light,
 * which take their colours from the scenery.
 */
export type Draw = (pen: CanvasRenderingContext2D, width: number, height: number) => void;

const depth = (distance: number) => `rgb(${Math.round(distance * 255)},0,0)`;
const lamp = (first: number, second = 0) => `rgb(0,${Math.round(first * 255)},${Math.round(second * 255)})`;

const shape = (pen: CanvasRenderingContext2D, ...points: [number, number][]) => {
  pen.beginPath();
  for (const [x, y] of points) pen.lineTo(x, y);
  pen.closePath();
  pen.fill();
};

/** Ground that rises and falls between `base` and `base - tall`. It joins its own start. */
function hills(
  pen: CanvasRenderingContext2D,
  width: number,
  height: number,
  base: number,
  tall: number,
  waves: [number, number][],
) {
  const at = (x: number) =>
    base -
    (tall *
      waves.reduce((sum, [turns, phase]) => sum + Math.sin((x / width) * 6.2831853 * turns + phase), 0)) /
      waves.length /
      2 -
    tall / 2;
  pen.beginPath();
  pen.moveTo(0, height);
  for (let x = 0; x <= width; x += 6) pen.lineTo(x, at(x));
  pen.lineTo(width, height);
  pen.fill();
  return at;
}

/** Luthadel: a city of spires, with the palace of a thousand spires in front of the sun. */
export const spires: Draw = (pen, width, height) => {
  const next = random(23);
  const spire = (x: number, base: number, tall: number, half: number) => {
    pen.beginPath();
    pen.moveTo(x - half, base);
    pen.lineTo(x - half * 0.62, base - tall * 0.5);
    pen.lineTo(x - half * 0.86, base - tall * 0.53);
    pen.quadraticCurveTo(x - 1.5, base - tall * 0.66, x, base - tall);
    pen.quadraticCurveTo(x + 1.5, base - tall * 0.66, x + half * 0.86, base - tall * 0.53);
    pen.lineTo(x + half * 0.62, base - tall * 0.5);
    pen.lineTo(x + half, base);
    pen.fill();
  };
  const row = (distance: number, base: number, tall: number, step: number) => {
    pen.fillStyle = depth(distance);
    pen.fillRect(0, base, width, height);
    for (let x = 0; x < width; x += step * (0.45 + next())) {
      // Few tall towers among many low ones, all slender.
      const top = tall * (0.3 + next() ** 3 * 1.3);
      spire(x, base + 2, top, Math.min(step * 0.34, 3 + top * 0.075));
    }
  };
  row(1, 334, 120, 17);
  row(0.55, 376, 128, 24);
  pen.fillStyle = depth(0.157);
  const palace = [
    [-104, 118, 13],
    [-78, 176, 14],
    [-52, 226, 16],
    [-27, 292, 18],
    [0, 330, 20],
    [28, 270, 17],
    [53, 306, 18],
    [78, 204, 15],
    [101, 150, 13],
    [122, 98, 11],
  ] as const;
  for (const [x, tall, half] of palace) spire(width / 2 + x, 424, tall, half);
  row(0, 436, 84, 34);
};

/** The same city from the other side of death: every soul is a small light. */
export const afterlife: Draw = (pen, width, height) => {
  spires(pen, width, height);
  const next = random(47);
  for (let i = 0; i < 900; i++) {
    const near = next();
    const size = 0.8 + near * 1.5;
    pen.fillStyle = lamp(0.35 + next() * 0.65);
    pen.beginPath();
    pen.ellipse(next() * width, 360 + near * 120 + next() * 18, size * 0.6, size * 1.5, 0, 0, 7);
    pen.fill();
  }
};

/** Elendel: towers of steel with lights in the windows, and trains that run above the streets. */
export const elendel: Draw = (pen, width, height) => {
  const next = random(83);
  const row = (distance: number, base: number, tall: number, step: number, lit: number) => {
    pen.fillStyle = depth(distance);
    pen.fillRect(0, base, width, height);
    for (let x = 0; x < width; ) {
      const wide = step * (0.5 + next() * 0.9);
      const top = tall * (0.28 + next() ** 2.4);
      const left = Math.round(x);
      pen.fillStyle = depth(distance);
      pen.fillRect(left, base - top, wide, top + 2);
      // Tall buildings step back as they rise, and end in a crown.
      if (top > tall * 0.5) {
        pen.fillRect(left + wide * 0.16, base - top * 1.16, wide * 0.68, top * 0.2);
        pen.fillRect(left + wide * 0.32, base - top * 1.3, wide * 0.36, top * 0.2);
        shape(
          pen,
          [left + wide * 0.36, base - top * 1.29],
          [left + wide * 0.5, base - top * 1.62],
          [left + wide * 0.64, base - top * 1.29],
        );
      } else if (next() > 0.55) {
        pen.beginPath();
        pen.arc(left + wide / 2, base - top + 1, wide * 0.3, Math.PI, 0);
        pen.fill();
      }
      if (lit) {
        for (let y = base - top + 5; y < base + 30; y += 6) {
          for (let w = left + 3; w < left + wide - 3; w += 5) {
            if (next() > lit) continue;
            pen.fillStyle = lamp(0.3 + next() * 0.6);
            pen.fillRect(w, y, 1.6, 2.6);
          }
        }
      }
      x += wide + step * (0.05 + next() * 0.3);
    }
  };
  row(1, 350, 120, 26, 0);
  row(0.6, 384, 132, 38, 0.1);
  row(0.24, 424, 110, 56, 0.2);
  // The railway, on arches.
  pen.fillStyle = depth(0.06);
  pen.fillRect(0, 418, width, 5);
  for (let x = 0; x < width; x += 32) {
    pen.fillRect(x, 420, 5, 60);
    pen.beginPath();
    pen.moveTo(x + 5, 436);
    pen.quadraticCurveTo(x + 18.5, 416, x + 32, 436);
    pen.lineTo(x + 32, 420);
    pen.lineTo(x + 5, 420);
    pen.fill();
  }
  for (const start of [width * 0.41, width * 0.86]) {
    for (let car = 0; car < 7; car++) {
      pen.fillStyle = depth(0.02);
      pen.fillRect(start + car * 21, 409, 19, 9);
      pen.fillStyle = lamp(0.9);
      for (let w = 0; w < 3; w++) pen.fillRect(start + car * 21 + 3 + w * 5, 411.5, 3, 2.6);
    }
  }
  row(0, 462, 44, 64, 0.1);
};

/** Roshar: stone that the storms have bent all the same way, above plateaus cut by chasms. */
export const windblades: Draw = (pen, width, height) => {
  const next = random(61);
  // A blade of rock: its back is polished by the wind, the inside of the curve is sheltered.
  const blade = (x: number, base: number, tall: number, half: number, lean: number) => {
    pen.beginPath();
    pen.moveTo(x - half * 1.5, base);
    pen.bezierCurveTo(
      x - half * 0.75,
      base - tall * 0.42,
      x - half * 0.2 + lean * 0.12,
      base - tall * 0.86,
      x + lean,
      base - tall,
    );
    // The storms have broken every tip.
    pen.lineTo(x + lean + half * 0.3, base - tall * 0.95);
    pen.bezierCurveTo(
      x + half * 0.5 + lean * 0.34,
      base - tall * 0.8,
      x + half * 0.62,
      base - tall * 0.4,
      x + half,
      base,
    );
    pen.fill();
  };
  const row = (distance: number, base: number, tall: number, step: number) => {
    pen.fillStyle = depth(distance);
    pen.fillRect(0, base - 2, width, height);
    for (let x = 0; x < width; x += step * (0.5 + next() * 1.2)) {
      const top = tall * (0.24 + next() ** 2.2 * 1.05);
      blade(x, base, top, 5 + top * 0.12, top * (0.14 + next() * 0.16));
    }
  };
  row(1, 356, 120, 46);
  row(0.62, 388, 140, 74);
  pen.fillStyle = depth(0.3);
  for (const [x, tall, half] of [
    [-236, 120, 20],
    [-168, 196, 26],
    [-92, 268, 32],
    [150, 232, 30],
    [226, 150, 22],
    [292, 92, 17],
  ] as const) {
    blade(width / 2 + x, 420, tall, half, tall * 0.27);
  }
  // Lamps in the shelter of the rock.
  for (let i = 0; i < 260; i++) {
    pen.fillStyle = lamp(0.35 + next() * 0.6);
    pen.fillRect(next() * width, 392 + next() * 34, 1.7, 1.7);
  }
  const plateaus = (distance: number, base: number, tall: number, step: number) => {
    let before: [number, number] | undefined;
    for (let x = -step; x < width; ) {
      const wide = step * (0.7 + next() * 1.3);
      const top = base - tall * next();
      pen.fillStyle = depth(distance);
      shape(
        pen,
        [x + 7, height],
        [x, top + 9],
        [x + 5, top + 2],
        [x + wide * 0.4, top],
        [x + wide - 6, top + 3],
        [x + wide, top + 12],
        [x + wide - 9, height],
      );
      if (before && next() > 0.5) {
        shape(
          pen,
          [before[0] - 12, before[1] + 5],
          [x + 12, top + 3],
          [x + 12, top + 6],
          [before[0] - 12, before[1] + 8],
        );
      }
      before = [x + wide, top];
      x += wide + step * (0.09 + next() * 0.12);
    }
  };
  plateaus(0.16, 436, 14, 120);
  plateaus(0, 468, 18, 210);
};

/** Elantris: white walls taller than any hill, and a city that shines from inside. */
export const elantris: Draw = (pen, width, height) => {
  const next = random(29);
  pen.fillStyle = depth(1);
  hills(pen, width, height, 380, 70, [
    [5, 1],
    [11, 2.4],
    [17, 0.3],
  ]);
  const tower = (x: number, base: number, tall: number, half: number, light: number) => {
    pen.fillStyle = depth(0.45);
    pen.fillRect(x - half, base - tall, half * 2, tall);
    pen.beginPath();
    pen.moveTo(x - half * 1.25, base - tall);
    pen.bezierCurveTo(
      x - half * 1.5,
      base - tall - half * 1.8,
      x - half * 0.2,
      base - tall - half * 2,
      x,
      base - tall - half * 3.4,
    );
    pen.bezierCurveTo(
      x + half * 0.2,
      base - tall - half * 2,
      x + half * 1.5,
      base - tall - half * 1.8,
      x + half * 1.25,
      base - tall,
    );
    pen.fill();
    pen.fillStyle = lamp(light);
    pen.fillRect(x - half * 0.16, base - tall + 6, half * 0.32, tall * 0.62);
    pen.fillStyle = lamp(light * 0.7);
    pen.fillRect(x - half * 1.25, base - tall - 1.5, half * 2.5, 1.6);
  };
  const city = (middle: number) => {
    for (const [x, tall, half] of [
      [-190, 96, 12],
      [-150, 136, 14],
      [-112, 112, 11],
      [-74, 186, 17],
      [-30, 226, 20],
      [22, 262, 23],
      [70, 198, 18],
      [108, 150, 14],
      [146, 172, 15],
      [188, 104, 12],
    ] as const) {
      tower(middle + x, 420, tall, half, 0.45 + next() * 0.4);
    }
    // The wall, with a gate and a walk on top.
    pen.fillStyle = depth(0.2);
    pen.fillRect(middle - 252, 352, 504, 90);
    for (let x = -252; x < 252; x += 14) pen.fillRect(middle + x, 346, 8, 8);
    for (const x of [-258, -130, 118, 246]) {
      pen.fillRect(middle + x, 330, 18, 110);
      shape(pen, [middle + x - 4, 331], [middle + x + 9, 308], [middle + x + 22, 331]);
    }
    pen.fillStyle = lamp(0.4);
    pen.fillRect(middle - 252, 357, 504, 1.4);
    pen.fillStyle = lamp(0.75);
    pen.beginPath();
    pen.ellipse(middle, 420, 13, 30, 0, Math.PI, 0);
    pen.fill();
  };
  city(width / 2);
  // Kae, the town that grew in its shadow.
  pen.fillStyle = depth(0);
  hills(pen, width, height, 448, 22, [
    [7, 0.5],
    [13, 1.9],
  ]);
  for (let x = 0; x < width; x += 16 + next() * 26) {
    const wide = 14 + next() * 14;
    const top = 424 + next() * 14;
    pen.fillStyle = depth(0);
    pen.fillRect(x, top, wide, 60);
    shape(pen, [x - 3, top + 1], [x + wide / 2, top - 9 - next() * 6], [x + wide + 3, top + 1]);
    if (next() > 0.4) {
      pen.fillStyle = lamp(0, 0.7);
      pen.fillRect(x + wide * 0.4, top + 6, 2.4, 3);
    }
  }
};

/** The seat of an empire: roofs above roofs, and lanterns. */
export const palace: Draw = (pen, width, height) => {
  const next = random(67);
  const pagoda = (x: number, base: number, wide: number, floors: number, distance: number, lit: number) => {
    let [w, y] = [wide, base];
    for (let floor = 0; floor < floors; floor++) {
      const tall = wide * 0.3;
      pen.fillStyle = depth(distance);
      pen.fillRect(x - w * 0.36, y - tall, w * 0.72, tall + 2);
      pen.beginPath();
      pen.moveTo(x - w * 0.62, y - tall - 1);
      pen.quadraticCurveTo(x - w * 0.36, y - tall - 2, x - w * 0.26, y - tall - wide * 0.17);
      pen.lineTo(x + w * 0.26, y - tall - wide * 0.17);
      pen.quadraticCurveTo(x + w * 0.36, y - tall - 2, x + w * 0.62, y - tall - 1);
      pen.lineTo(x + w * 0.5, y - tall + 4);
      pen.lineTo(x - w * 0.5, y - tall + 4);
      pen.fill();
      if (lit) {
        for (let p = -0.26; p < 0.3; p += 0.13) {
          if (next() > lit) continue;
          pen.fillStyle = lamp(0.4 + next() * 0.4);
          pen.fillRect(x + p * w, y - tall * 0.62, Math.max(2, w * 0.05), tall * 0.42);
        }
      }
      y -= tall + wide * 0.1;
      w *= 0.8;
    }
    pen.fillStyle = depth(distance);
    pen.fillRect(x - 1, y - wide * 0.2, 2, wide * 0.24);
  };
  const row = (distance: number, base: number, step: number, wide: number, lit: number) => {
    pen.fillStyle = depth(distance);
    pen.fillRect(0, base - 2, width, height);
    for (let x = 0; x < width; x += step * (0.6 + next() * 0.7)) {
      pagoda(x, base, wide * (0.7 + next() * 0.6), 1 + Math.floor(next() * 3), distance, lit);
    }
  };
  row(1, 356, 54, 46, 0);
  row(0.6, 390, 84, 62, 0.4);
  for (const [x, wide, floors] of [
    [-190, 96, 2],
    [190, 96, 2],
    [-104, 116, 3],
    [104, 116, 3],
    [0, 150, 5],
  ] as const) {
    pagoda(width / 2 + x, 432, wide, floors, 0.22, 0.75);
  }
  row(0, 470, 120, 74, 0.3);
};

const palm = (pen: CanvasRenderingContext2D, x: number, base: number, tall: number, lean: number) => {
  pen.lineWidth = Math.max(1.6, tall * 0.035);
  pen.beginPath();
  pen.moveTo(x, base);
  pen.quadraticCurveTo(x + lean * 0.2, base - tall * 0.6, x + lean, base - tall);
  pen.stroke();
  for (let leaf = 0; leaf < 8; leaf++) {
    const angle = (leaf / 7) * Math.PI * 1.24 - Math.PI * 1.12;
    const long = tall * 0.44;
    const [tipX, tipY] = [x + lean + Math.cos(angle) * long, base - tall + Math.sin(angle) * long * 0.55];
    pen.beginPath();
    pen.moveTo(x + lean, base - tall);
    pen.quadraticCurveTo(
      x + lean + Math.cos(angle) * long * 0.62,
      base - tall + Math.sin(angle) * long * 0.9 - long * 0.12,
      tipX,
      tipY + long * 0.36,
    );
    pen.quadraticCurveTo(
      x + lean + Math.cos(angle) * long * 0.5,
      base - tall + Math.sin(angle) * long * 0.62,
      x + lean,
      base - tall,
    );
    pen.fill();
  }
};

/** T'Telir: palaces of the gods in every colour, between the sea and the palms. */
export const tropics: Draw = (pen, width, height) => {
  const next = random(37);
  pen.fillStyle = depth(1);
  hills(pen, width, height, 372, 80, [
    [4, 2],
    [9, 0.4],
    [15, 4],
  ]);
  const court = (x: number, base: number, wide: number, tall: number, distance: number) => {
    pen.fillStyle = depth(distance);
    for (let step = 0; step < 4; step++) {
      const w = wide * (1 - step * 0.2);
      pen.fillRect(x - w / 2, base - (tall * (step + 1)) / 5, w, tall / 5 + 1);
    }
    pen.beginPath();
    pen.arc(x, base - tall * 0.79, wide * 0.17, Math.PI, 0);
    pen.fill();
    pen.fillRect(x - 0.8, base - tall * 0.8 - wide * 0.3, 1.6, wide * 0.16);
    // Long flags of two colours.
    for (let flag = -3; flag <= 3; flag++) {
      pen.fillStyle = flag % 2 ? lamp(0.62) : lamp(0, 0.62);
      const w = Math.max(2, wide * 0.045);
      const level = Math.min(3, 3 - Math.abs(flag));
      pen.fillRect(x + flag * wide * 0.13 - w / 2, base - (tall * (level + 0.9)) / 5, w, tall * 0.3);
    }
  };
  for (let x = 20; x < width; x += 90 + next() * 90) court(x, 392, 54 + next() * 40, 60 + next() * 60, 0.62);
  for (const [x, wide, tall] of [
    [-230, 100, 100],
    [-120, 130, 150],
    [16, 180, 220],
    [150, 126, 136],
    [254, 96, 92],
  ] as const) {
    court(width / 2 + x, 430, wide, tall, 0.24);
  }
  pen.fillStyle = depth(0);
  pen.strokeStyle = depth(0);
  hills(pen, width, height, 462, 26, [
    [6, 1],
    [13, 3],
  ]);
  for (let x = 0; x < width; x += 26 + next() * 74) {
    palm(pen, x, 466, 50 + next() * 56, (next() - 0.5) * 36);
  }
};

/** The day side of Taldain: dunes, and ribbons of sand that somebody commands. */
export const dunes: Draw = (pen, width, height) => {
  const next = random(41);
  const dune = (distance: number, base: number, tall: number, step: number, crest: number) => {
    let x = -step;
    // White sand gives back the light, and more of it far away.
    const sand = `rgb(${Math.round(distance * 255)},${Math.round(62 + distance * 88)},0)`;
    pen.fillStyle = sand;
    pen.fillRect(0, base - 1, width, height);
    while (x < width + step) {
      const wide = step * (0.8 + next() * 0.9);
      const top = tall * (0.45 + next() * 0.55);
      const peak = x + wide * (0.55 + next() * 0.16);
      pen.fillStyle = sand;
      pen.beginPath();
      pen.moveTo(x - wide * 0.2, base);
      pen.quadraticCurveTo(x + wide * 0.36, base - top * 0.3, peak, base - top);
      pen.quadraticCurveTo(peak + wide * 0.16, base - top * 0.3, x + wide * 1.15, base);
      pen.fill();
      // The side that faces the sun.
      pen.strokeStyle = lamp(crest);
      pen.lineWidth = 1.5;
      pen.beginPath();
      pen.moveTo(x + wide * 0.16, base - top * 0.24);
      pen.quadraticCurveTo(x + wide * 0.4, base - top * 0.46, peak, base - top + 0.6);
      pen.stroke();
      x += wide * 0.74;
    }
  };
  dune(1, 366, 64, 190, 0.3);
  dune(0.66, 394, 74, 260, 0.36);
  for (const [x, y, size] of [
    [-150, 392, 1],
    [186, 388, 0.8],
    [1300, 390, 0.9],
    [-1240, 392, 1],
  ] as const) {
    for (let ribbon = 0; ribbon < 3; ribbon++) {
      const swing = size * (70 + ribbon * 26) * (ribbon % 2 ? -1 : 1);
      pen.strokeStyle = lamp(1);
      pen.globalAlpha = 0.85 - ribbon * 0.25;
      pen.lineWidth = 2.4 - ribbon * 0.6;
      pen.beginPath();
      pen.moveTo(width / 2 + x, y);
      pen.bezierCurveTo(
        width / 2 + x + swing,
        y - 60 * size,
        width / 2 + x - swing * 1.1,
        y - 130 * size - ribbon * 12,
        width / 2 + x + swing * 0.7,
        y - 214 * size - ribbon * 16,
      );
      pen.stroke();
    }
  }
  pen.globalAlpha = 1;
  dune(0.3, 428, 80, 380, 0.42);
  dune(0, 470, 60, 540, 0.3);
};

/** The Forests of Hell: trees without end, and eyes between them. */
export const forest: Draw = (pen, width, height) => {
  const next = random(53);
  const row = (distance: number, base: number, tall: number, step: number, eyes: number) => {
    pen.fillStyle = depth(distance);
    pen.fillRect(0, base - 6, width, height);
    for (let x = 0; x < width; x += step * (0.4 + next())) {
      const top = tall * (0.5 + next() * 0.6);
      const half = top * (0.13 + next() * 0.05);
      const lean = (next() - 0.5) * top * 0.05;
      pen.fillStyle = depth(distance);
      pen.beginPath();
      pen.moveTo(x + lean, base - top);
      for (const side of [1, -1]) {
        for (let k = 1; k <= 7; k++) {
          const level = side > 0 ? k : 8 - k;
          const y = base - top + (top * level) / 7;
          const reach = half * (level / 7) * (0.8 + next() * 0.4);
          if (side > 0) {
            pen.lineTo(x + reach, y);
            pen.lineTo(x + reach * 0.5, y - 2);
          } else {
            pen.lineTo(x - reach * 0.5, y - 2);
            pen.lineTo(x - reach, y);
          }
        }
      }
      pen.fill();
    }
    for (let i = 0; i < eyes; i++) {
      const [x, y] = [next() * width, base - 4 - next() * 44];
      const size = 1.1 + (1 - distance) * 0.7;
      pen.fillStyle = next() > 0.9 ? lamp(0, 0.9) : lamp(0.5 + next() * 0.45);
      for (const side of [-1, 1]) {
        pen.beginPath();
        pen.arc(x + side * size * 1.7, y, size, 0, 7);
        pen.fill();
      }
    }
  };
  row(1, 352, 110, 12, 0);
  row(0.66, 388, 150, 19, 40);
  row(0.32, 428, 210, 31, 70);
  row(0, 474, 250, 66, 60);
};

/** The Pantheon: steep islands in a warm sea, and one that everybody calls Father. */
export const islands: Draw = (pen, width, height) => {
  const next = random(71);
  const sea = 380;
  const island = (x: number, wide: number, tall: number, distance: number) => {
    pen.fillStyle = depth(distance);
    pen.beginPath();
    pen.moveTo(x - wide / 2, sea + 2);
    let y = 0;
    for (let k = 1; k < 16; k++) {
      const p = k / 16;
      y = tall * Math.sin(p * Math.PI) ** 0.75 * (0.72 + next() * 0.32);
      pen.lineTo(x - wide / 2 + wide * p, sea - y);
    }
    pen.lineTo(x + wide / 2, sea + 2);
    pen.fill();
  };
  for (let x = 0; x < width; x += 170 + next() * 200) island(x, 90 + next() * 130, 26 + next() * 52, 1);
  for (let x = 60; x < width; x += 420 + next() * 300) island(x, 150 + next() * 120, 60 + next() * 50, 0.62);
  // Patji, with its broken summit.
  pen.fillStyle = depth(0.34);
  const middle = width / 2;
  pen.beginPath();
  pen.moveTo(middle - 330, sea + 2);
  pen.bezierCurveTo(middle - 210, sea - 26, middle - 96, sea - 150, middle - 52, sea - 236);
  pen.lineTo(middle - 34, sea - 226);
  pen.lineTo(middle - 14, sea - 214);
  pen.lineTo(middle + 12, sea - 232);
  pen.lineTo(middle + 34, sea - 222);
  pen.bezierCurveTo(middle + 88, sea - 130, middle + 190, sea - 40, middle + 350, sea + 2);
  pen.fill();
  pen.fillStyle = depth(0.8);
  pen.fillRect(0, sea, width, height);
  for (let i = 0; i < 900; i++) {
    const far = next();
    pen.fillStyle = lamp(0.12 + next() * 0.4);
    pen.fillRect(next() * width, sea + 3 + far * far * 74, 5 + far * 20, 1.1);
  }
  pen.fillStyle = depth(0);
  pen.strokeStyle = depth(0);
  hills(pen, width, height, 474, 34, [
    [5, 0.4],
    [12, 2],
    [19, 5],
  ]);
  for (let x = 0; x < width; x += 24 + next() * 80) {
    palm(pen, x, 470, 54 + next() * 74, (next() - 0.5) * 50);
  }
};

/** A ship with three masts. */
const sails = (pen: CanvasRenderingContext2D, x: number, y: number, size: number, distance: number) => {
  pen.fillStyle = depth(distance);
  pen.beginPath();
  pen.moveTo(x - 46 * size, y - 16 * size);
  pen.quadraticCurveTo(x - 38 * size, y + 6 * size, x - 24 * size, y + 8 * size);
  pen.lineTo(x + 28 * size, y + 8 * size);
  pen.quadraticCurveTo(x + 42 * size, y, x + 60 * size, y - 20 * size);
  pen.lineTo(x + 30 * size, y - 9 * size);
  pen.lineTo(x - 26 * size, y - 9 * size);
  pen.fill();
  for (const [mast, tall] of [
    [-24, 72],
    [4, 92],
    [30, 66],
  ] as const) {
    pen.fillRect(x + (mast - 0.9) * size, y - tall * size, 1.8 * size, tall * size);
    for (const [from, to, half] of [
      [0.94, 0.68, 10],
      [0.64, 0.24, 14],
    ] as const) {
      pen.beginPath();
      pen.moveTo(x + (mast - half) * size, y - tall * from * size);
      pen.lineTo(x + (mast + half) * size, y - tall * from * size);
      pen.quadraticCurveTo(
        x + (mast + half * 1.5) * size,
        y - (tall * (from + to) * size) / 2,
        x + (mast + half * 1.1) * size,
        y - tall * to * size,
      );
      pen.lineTo(x + (mast - half) * size, y - tall * to * size);
      pen.fill();
    }
  }
  pen.fillStyle = lamp(0, 0.95);
  pen.fillRect(x - 40 * size, y - 21 * size, 3.4 * size, 4 * size);
};

/** A sea of spores: green waves that never wet anything, and ships that sail on them. */
export const spores: Draw = (pen, width, height) => {
  const next = random(59);
  const ship = (x: number, y: number, size: number, distance: number) => sails(pen, x, y, size, distance);
  const waves = (distance: number, base: number, tall: number, step: number, crest: number) => {
    pen.fillStyle = depth(distance);
    pen.beginPath();
    pen.moveTo(0, height);
    const tops: [number, number][] = [];
    for (let x = 0; x < width + step; x += step) {
      const top = base - tall * (0.4 + next() * 0.6);
      pen.quadraticCurveTo(x - step * 0.3, base, x, top);
      tops.push([x, top]);
    }
    pen.lineTo(width, height);
    pen.fill();
    pen.strokeStyle = lamp(crest);
    pen.lineWidth = 1.4;
    for (const [x, top] of tops) {
      pen.beginPath();
      pen.moveTo(x - step * 0.26, top + tall * 0.5);
      pen.quadraticCurveTo(x - step * 0.1, top + tall * 0.24, x, top + 1);
      pen.stroke();
    }
  };
  waves(1, 372, 10, 26, 0.3);
  ship(width / 2 - 560, 378, 0.42, 0.7);
  ship(width / 2 + 420, 376, 0.36, 0.8);
  waves(0.7, 392, 16, 44, 0.4);
  ship(width / 2 - 40, 414, 1.7, 0.16);
  ship(width / 2 + 1500, 410, 1.2, 0.2);
  ship(width / 2 - 1700, 410, 1.4, 0.2);
  waves(0.42, 428, 22, 74, 0.5);
  waves(0, 470, 34, 130, 0.42);
};

/** Kilahito: a city that lives by the light of two lines, one magenta and one cyan. */
export const hion: Draw = (pen, width, height) => {
  const next = random(79);
  const row = (distance: number, base: number, tall: number, step: number, lit: number) => {
    pen.fillStyle = depth(distance);
    pen.fillRect(0, base, width, height);
    for (let x = 0; x < width; ) {
      const wide = step * (0.6 + next() * 0.8);
      const top = tall * (0.35 + next() * 0.65);
      pen.fillStyle = depth(distance);
      pen.fillRect(x, base - top, wide, top + 2);
      if (next() > 0.6) pen.fillRect(x + wide * 0.2, base - top - 7, wide * 0.26, 8);
      if (next() > 0.7) pen.fillRect(x + wide * 0.7, base - top - 20, 1.4, 21);
      // Each house takes its light from one of the two lines.
      const pink = next() > 0.5;
      for (let y = base - top + 6; lit && y < base + 24; y += 8) {
        for (let w = x + 3; w < x + wide - 5; w += 7) {
          if (next() > lit) continue;
          const light = 0.25 + next() * 0.5;
          pen.fillStyle = pink ? lamp(light) : lamp(0, light);
          pen.fillRect(w, y, 3.4, 3);
        }
      }
      if (lit && next() > 0.72) {
        pen.fillStyle = pink ? lamp(0, 0.85) : lamp(0.85);
        pen.fillRect(x + wide * 0.12, base - top * 0.72, 3, top * 0.34);
      }
      x += wide + 2;
    }
  };
  row(1, 356, 84, 32, 0);
  row(0.62, 388, 104, 44, 0.16);
  row(0.28, 430, 96, 66, 0.24);
  const line = (y: number, sag: number, style: string, faint: string) => {
    for (const [wide, color] of [
      [6, faint],
      [2.2, style],
    ] as const) {
      pen.strokeStyle = color;
      pen.lineWidth = wide;
      pen.beginPath();
      for (let x = 0; x < width; x += 128) {
        pen.moveTo(x, y);
        pen.quadraticCurveTo(x + 64, y + sag, x + 128, y);
      }
      pen.stroke();
    }
  };
  pen.globalCompositeOperation = 'lighter';
  line(318, 16, lamp(1), lamp(0.22));
  line(330, 16, lamp(0, 1), lamp(0, 0.22));
  pen.globalCompositeOperation = 'source-over';
  pen.fillStyle = depth(0.05);
  for (let x = 0; x < width; x += 128) {
    pen.fillRect(x - 1.6, 308, 3.2, 170);
    pen.fillRect(x - 11, 316, 22, 2.4);
    pen.fillRect(x - 11, 328, 22, 2.4);
  }
  row(0, 468, 40, 84, 0.12);
};

/** Canticle: burnt ground, and cities that fly to stay ahead of the sunrise. */
export const dawn: Draw = (pen, width, height) => {
  const next = random(89);
  const ground = (distance: number, base: number, tall: number, step: number) => {
    pen.fillStyle = depth(distance);
    pen.beginPath();
    pen.moveTo(0, height);
    for (let x = 0; x <= width; x += step) pen.lineTo(x, base - tall * next());
    pen.lineTo(width, height);
    pen.fill();
  };
  ground(1, 382, 26, 26);
  const city = (x: number, y: number, size: number, distance: number) => {
    pen.fillStyle = depth(distance);
    shape(
      pen,
      [x - 92 * size, y],
      [x + 96 * size, y],
      [x + 70 * size, y + 12 * size],
      [x + 22 * size, y + 19 * size],
      [x - 58 * size, y + 14 * size],
    );
    for (let b = -80; b < 84; b += 13) {
      const top = (10 + next() * 30 + (Math.abs(b) < 30 ? 22 : 0)) * size;
      pen.fillStyle = depth(distance);
      pen.fillRect(x + b * size, y - top, 11 * size, top + 1);
      if (next() > 0.35) {
        pen.fillStyle = lamp(0, 0.8);
        pen.fillRect(x + (b + 3) * size, y - top * 0.7, 2.6 * size, 2.6 * size);
      }
    }
    for (let engine = -66; engine <= 70; engine += 27) {
      pen.fillStyle = lamp(0.95);
      shape(
        pen,
        [x + (engine - 4) * size, y + 13 * size],
        [x + (engine + 4) * size, y + 13 * size],
        [x + engine * size, y + (30 + next() * 14) * size],
      );
    }
  };
  for (let i = 0; i < 12; i++) city(next() * width, 300 + next() * 40, 0.22 + next() * 0.2, 0.8);
  city(width / 2 - 250, 322, 0.62, 0.45);
  city(width / 2 + 236, 292, 0.5, 0.55);
  city(width / 2 - 20, 356, 1.15, 0.12);
  city(width / 2 + 1400, 330, 0.9, 0.3);
  city(width / 2 - 1300, 336, 0.8, 0.3);
  ground(0.5, 418, 30, 38);
  for (let i = 0; i < 200; i++) {
    pen.fillStyle = lamp(0.3 + next() * 0.6);
    pen.fillRect(next() * width, 412 + next() * 40, 4 + next() * 16, 1.3);
  }
  ground(0, 468, 40, 54);
};

/** Yeddaw: a city cut into the plain, with houses in the walls of its trenches. */
export const trenches: Draw = (pen, width, height) => {
  const next = random(97);
  // The land outside, flat, with fields and a few towers.
  pen.fillStyle = depth(1);
  hills(pen, width, height, 372, 26, [
    [3, 1],
    [8, 2.4],
  ]);
  for (let x = 0; x < width; x += 60 + next() * 130) pen.fillRect(x, 330 + next() * 14, 5 + next() * 7, 60);
  // A wall of rock: steps, doors, windows, and bridges that hang from one side to the other.
  const wall = (from: number, to: number, top: number, floors: number, distance: number, lit: number) => {
    const way = Math.sign(to - from);
    const step = (to - from) / floors;
    for (let floor = 0; floor < floors; floor++) {
      const edge = from + step * (floor + 1);
      const y = top + floor * 30;
      pen.fillStyle = depth(distance + floor * 0.035);
      pen.fillRect(Math.min(from - way * 4, edge), y, Math.abs(edge - from) + 4, height - y);
      // Awnings and railings on the edge of every floor.
      pen.fillRect(Math.min(edge, edge + way * 9), y, 9, 2.5);
      for (let x = from + way * 9; way * (edge - x) > 9; x += way * (11 + next() * 9)) {
        if (next() > lit) continue;
        const wide = 4 + next() * 2;
        pen.fillStyle = lamp(0.45 + next() * 0.5);
        pen.fillRect(x, y + 10, wide, 9);
        pen.beginPath();
        pen.arc(x + wide / 2, y + 10, wide / 2, Math.PI, 0);
        pen.fill();
      }
    }
  };
  for (let x = 40; x < width; x += 250 + next() * 90) {
    wall(x - 96, x - 26, 352, 5, 0.5, 0.3);
    wall(x + 96, x + 26, 352, 5, 0.5, 0.3);
  }
  const middle = width / 2;
  wall(middle - 300, middle - 74, 292, 7, 0.1, 0.62);
  wall(middle + 330, middle + 96, 268, 8, 0.1, 0.62);
  pen.fillStyle = depth(0.1);
  pen.fillRect(middle - 420, 292, 124, 220);
  pen.fillRect(middle + 326, 268, 150, 244);
  pen.strokeStyle = depth(0.1);
  for (const [y, left, right] of [
    [330, -236, 208],
    [392, -166, 150],
  ] as const) {
    pen.lineWidth = 3;
    pen.beginPath();
    pen.moveTo(middle + left, y);
    pen.quadraticCurveTo(middle, y + 34, middle + right, y);
    pen.stroke();
    // Small flags along the rope.
    for (let t = 0.1; t < 0.95; t += 0.09) {
      const x = middle + left + (right - left) * t;
      const sag = y + 68 * t * (1 - t);
      pen.fillStyle = next() > 0.5 ? lamp(0.5) : lamp(0, 0.6);
      shape(pen, [x, sag], [x + 8, sag], [x + 4, sag + 11]);
    }
  }
  pen.fillStyle = depth(0);
  pen.fillRect(0, 486, width, 40);
};

/** Akinah: broken towers of rock in the eye of a storm, and the ship that found them. */
export const reef: Draw = (pen, width, height) => {
  const next = random(103);
  const rock = (x: number, base: number, tall: number, half: number, distance: number) => {
    pen.fillStyle = depth(distance);
    const cut = 0.72 + next() * 0.2;
    shape(
      pen,
      [x - half, base],
      [x - half * 0.72, base - tall * 0.4],
      [x - half * 0.5, base - tall * cut],
      [x - half * 0.1, base - tall],
      [x + half * 0.22, base - tall * (cut + 0.06)],
      [x + half * 0.5, base - tall * 0.62],
      [x + half * 0.8, base - tall * 0.3],
      [x + half, base],
    );
  };
  for (let x = 0; x < width; x += 26 + next() * 60) rock(x, 380, 24 + next() ** 2 * 92, 10 + next() * 14, 1);
  // The city that was here: walls with empty arches.
  const ruin = (x: number, base: number, arches: number, tall: number, distance: number) => {
    for (let i = 0; i < arches; i++) {
      const left = x + i * tall * 0.62;
      const high = tall * (0.7 + next() * 0.45);
      pen.fillStyle = depth(distance);
      pen.fillRect(left, base - high, tall * 0.14, high);
      if (next() < 0.25) continue;
      pen.beginPath();
      pen.arc(left + tall * 0.38, base - tall * 0.66, tall * 0.31, Math.PI, 0);
      pen.arc(left + tall * 0.38, base - tall * 0.66, tall * 0.2, 0, Math.PI, true);
      pen.fill();
    }
    pen.fillStyle = depth(distance);
    pen.fillRect(x, base - tall * 0.12, arches * tall * 0.62, tall * 0.2);
  };
  for (const [x, tall, half] of [
    [120, 150, 40],
    [184, 262, 52],
    [250, 196, 44],
    [318, 118, 38],
  ] as const) {
    rock(width / 2 + x, 420, tall, half, 0.34);
  }
  ruin(width / 2 + 60, 424, 6, 66, 0.24);
  ruin(width * 0.16, 416, 9, 54, 0.4);
  ruin(width * 0.8, 418, 7, 60, 0.36);
  pen.fillStyle = depth(0.5);
  pen.fillRect(0, 404, width, height);
  for (let i = 0; i < 700; i++) {
    const y = 408 + next() ** 1.6 * 80;
    pen.fillStyle = lamp(0.12 + next() * 0.3);
    pen.fillRect(next() * width, y, 5 + next() * 22, 0.9);
  }
  sails(pen, width / 2 - 150, 424, 1.5, 0.12);
  // Lamps on the ship.
  pen.fillStyle = lamp(0, 0.95);
  for (const x of [-206, -132, -72]) pen.fillRect(width / 2 + x, 402, 3, 4);
  pen.fillStyle = depth(0.06);
  hills(pen, width, height, 484, 16, [
    [11, 1],
    [23, 3],
  ]);
};

/** The emberdark: a floor of black glass, islands that nobody has counted, and one canoe. */
export const embers: Draw = (pen, width) => {
  const next = random(109);
  // Islands stand on the dark, and hang under it as reflections.
  const island = (x: number, y: number, wide: number, tall: number, distance: number, lit: number) => {
    pen.fillStyle = depth(distance);
    pen.beginPath();
    pen.moveTo(x - wide, y);
    pen.quadraticCurveTo(x - wide * 0.5, y - tall * 0.5, x - wide * 0.16, y - tall);
    pen.lineTo(x + wide * 0.08, y - tall * 0.92);
    pen.quadraticCurveTo(x + wide * 0.42, y - tall * 0.34, x + wide, y);
    pen.quadraticCurveTo(x + wide * 0.3, y + tall * 0.36, x - wide * 0.1, y + tall * 0.52);
    pen.quadraticCurveTo(x - wide * 0.4, y + tall * 0.2, x - wide, y);
    pen.fill();
    for (let i = 0; i < lit; i++) {
      pen.fillStyle = lamp(0.5 + next() * 0.5);
      const at = (next() - 0.5) * 1.1;
      pen.fillRect(x + wide * at, y - tall * (0.5 - Math.abs(at)) * next() - 2, 2, 2);
    }
  };
  for (let x = 0; x < width; x += 70 + next() * 160) {
    island(x, 356 + next() * 14, 18 + next() * 34, 10 + next() * 34, 1, 1);
  }
  for (let x = 30; x < width; x += 190 + next() * 260) {
    island(x, 388 + next() * 10, 40 + next() * 50, 26 + next() * 60, 0.6, 5);
  }
  island(width / 2 + 210, 408, 150, 176, 0.24, 26);
  island(width / 2 - 330, 404, 96, 92, 0.3, 12);
  // Embers far below the glass.
  for (let i = 0; i < 900; i++) {
    const y = 400 + next() ** 1.4 * 110;
    pen.fillStyle = lamp(0.15 + next() * 0.55);
    pen.fillRect(next() * width, y, 1 + next() * 3, 1);
  }
  // The canoe, a man who stands in it and a bird on his shoulder.
  const [x, y] = [width / 2 - 60, 428];
  pen.fillStyle = depth(0);
  pen.beginPath();
  pen.moveTo(x - 62, y - 17);
  pen.quadraticCurveTo(x - 40, y + 5, x, y + 5);
  pen.quadraticCurveTo(x + 42, y + 5, x + 66, y - 19);
  pen.quadraticCurveTo(x + 38, y - 5, x, y - 5);
  pen.quadraticCurveTo(x - 38, y - 5, x - 62, y - 17);
  pen.fill();
  shape(pen, [x - 8, y - 4], [x - 6, y - 36], [x + 5, y - 36], [x + 8, y - 4]);
  pen.beginPath();
  pen.arc(x, y - 43, 5.6, 0, 7);
  pen.fill();
  shape(pen, [x + 4, y - 36], [x + 6, y - 45], [x + 11, y - 47], [x + 10, y - 38], [x + 15, y - 30]);
  pen.strokeStyle = depth(0);
  pen.lineWidth = 2.4;
  pen.beginPath();
  pen.moveTo(x - 24, y - 50);
  pen.lineTo(x + 26, y + 16);
  pen.stroke();
  shape(pen, [x + 22, y + 9], [x + 30, y + 14], [x + 36, y + 30], [x + 26, y + 24]);
  // A lantern in the bow.
  pen.fillStyle = lamp(0, 1);
  pen.fillRect(x + 56, y - 27, 5, 7);
};
