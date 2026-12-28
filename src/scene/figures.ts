import type { World } from '../atlas/types';

/*
 * The constellations behind the worlds, one for each. Every figure is our own, drawn from the premise of its world,
 * on a square of 100 by 100 with y going down.
 */

type Point = [number, number];
/** A curve with its two handles: start, handle, handle, end. */
type Curve = [number, number, number, number, number, number, number, number];

export interface Figure {
  draw: (pen: Pen) => void;
  stars: Point[];
  /** Pairs of stars joined by a line. */
  lines: Point[];
  /** Where the figure holds its world. */
  holds: Point;
  /** Side of the square, in the units of space. */
  span: number;
  /** How far the figure leans, in degrees. */
  lean?: number;
}

const LIT = '#a9cfec';
const SHADE = '#2d6699';
const LINE = '#d9ecfb';
const GOLD = '#ffd27a';

/** Draws like an old engraving: a pale edge, a shaded body and fine strokes. */
export class Pen {
  private readonly hatch: CanvasPattern;
  constructor(readonly context: CanvasRenderingContext2D) {
    const tile = document.createElement('canvas');
    tile.width = 8;
    tile.height = 8;
    const c = tile.getContext('2d')!;
    c.strokeStyle = 'rgb(10 42 82 / 0.34)';
    c.lineWidth = 1.3;
    c.beginPath();
    for (const x of [-8, 0, 8]) {
      c.moveTo(x - 1, 9);
      c.lineTo(x + 9, -1);
    }
    c.stroke();
    this.hatch = context.createPattern(tile, 'repeat')!;
    this.hatch.setTransform(new DOMMatrix().scale(100 / context.canvas.width));
  }

  /** A closed part of the body. `dark` puts it in the shade, behind the others. */
  shape(path: string | Path2D, dark = 0) {
    const { context: c } = this;
    const outline = typeof path === 'string' ? new Path2D(path) : path;
    const fill = c.createLinearGradient(15, 5, 85, 95);
    fill.addColorStop(0, LIT);
    fill.addColorStop(0.45, '#639bc6');
    fill.addColorStop(1, SHADE);
    c.fillStyle = fill;
    c.fill(outline);
    c.fillStyle = `rgb(14 50 92 / ${dark})`;
    c.fill(outline);
    c.fillStyle = this.hatch;
    c.fill(outline);
    c.strokeStyle = LINE;
    c.lineWidth = 0.55;
    c.stroke(outline);
  }

  /** Fine strokes inside a shape. */
  line(path: string, width = 0.4) {
    const { context: c } = this;
    c.strokeStyle = 'rgb(226 241 253 / 0.72)';
    c.lineWidth = width;
    c.stroke(new Path2D(path));
  }

  /** A limb, a branch or a ribbon: a curve that gets thinner. */
  limb(curve: Curve, from: number, to: number, dark = 0) {
    const [ax, ay, bx, by, cx, cy, dx, dy] = curve;
    const near: Point[] = [];
    const away: Point[] = [];
    for (let i = 0; i <= 18; i++) {
      const t = i / 18;
      const u = 1 - t;
      const x = u ** 3 * ax + 3 * u * u * t * bx + 3 * u * t * t * cx + t ** 3 * dx;
      const y = u ** 3 * ay + 3 * u * u * t * by + 3 * u * t * t * cy + t ** 3 * dy;
      const sx = u * u * (bx - ax) + 2 * u * t * (cx - bx) + t * t * (dx - cx);
      const sy = u * u * (by - ay) + 2 * u * t * (cy - by) + t * t * (dy - cy);
      const half = (from + (to - from) * t) / 2 / (Math.hypot(sx, sy) || 1);
      near.push([x - sy * half, y + sx * half]);
      away.unshift([x + sy * half, y - sx * half]);
    }
    this.shape(`M${[...near, ...away].map((p) => p.map((n) => n.toFixed(2)).join(' ')).join('L')}Z`, dark);
  }

  /** Draws the same thing on both sides of the middle. */
  both(draw: () => void) {
    draw();
    this.moved(100, 0, 0, draw, true);
  }

  /** Draws around another point, turned by some degrees. */
  moved(x: number, y: number, degrees: number, draw: () => void, mirrored = false) {
    const { context: c } = this;
    c.save();
    c.translate(x, y);
    c.rotate((degrees * Math.PI) / 180);
    if (mirrored) c.scale(-1, 1);
    draw();
    c.restore();
  }

  /** The body melts into the sky below this height. */
  melt(from: number, to: number) {
    const { context: c } = this;
    const veil = c.createLinearGradient(0, from, 0, to);
    veil.addColorStop(0, 'rgb(0 0 0 / 0)');
    veil.addColorStop(1, 'rgb(0 0 0 / 1)');
    c.save();
    c.globalCompositeOperation = 'destination-out';
    c.fillStyle = veil;
    c.fillRect(-10, from, 120, 120 - from);
    c.restore();
  }
}

/** Threnody: a stag of the dark forests. */
const stag: Figure = {
  span: 35.5,
  holds: [50, 20],
  stars: [
    [20, 4],
    [18, 26],
    [42, 45],
    [80, 4],
    [82, 26],
    [58, 45],
    [50, 87],
    [32, 92],
    [68, 92],
    [6, 18],
    [94, 18],
  ],
  lines: [
    [0, 1],
    [1, 9],
    [1, 2],
    [2, 6],
    [3, 4],
    [4, 10],
    [4, 5],
    [5, 6],
    [2, 7],
    [5, 8],
  ],
  draw(pen) {
    pen.shape('M41 66C37 80 30 92 22 100L78 100C70 92 63 80 59 66Z', 0.3);
    pen.both(() => {
      pen.line('M40 76C37 85 33 92 29 98M44 84C42 90 40 94 38 99M48 88C47 92 46 96 46 99');
      pen.limb([42, 45, 41, 38, 38, 33, 42, 26], 2.6, 0.5, 0.15);
      pen.limb([31, 38, 28, 32, 29, 25, 33, 18], 2.6, 0.5, 0.1);
      pen.limb([20, 29, 13, 28, 8, 24, 6, 17], 2.4, 0.5, 0.1);
      pen.limb([17, 17, 12, 15, 9, 11, 9, 6], 2.2, 0.5, 0.1);
      pen.limb([44, 47, 34, 37, 8, 32, 20, 3], 4.4, 0.7);
      pen.shape('M37 52C29 46 20 46 14 51C20 57 29 59 37 57Z');
      pen.line('M34 53C28 51 23 51 18 52');
    });
    pen.shape(
      'M50 44C43 43 36 46 35 53C35 61 39 67 41 74C42 81 44 88 50 89C56 88 58 81 59 74C61 67 65 61 65 53C64 46 57 43 50 44Z',
    );
    pen.both(() => {
      pen.shape('M38 57C40 55 43 56 44 59C41 60 39 59 38 57Z', 0.75);
      pen.line('M45 49C44 58 45 66 46 74M41 63C42 67 43 70 44 73M47 82C46 83 45.500 84 46 85');
    });
    pen.shape('M46.500 81C48 79 52 79 53.500 81C53 84 51 85 50 85C49 85 47 84 46.500 81Z', 0.7);
    pen.melt(88, 100);
  },
};

/** Taldain: sand that runs through a glass. */
const hourglass: Figure = {
  span: 31.6,
  holds: [50, 28],
  lean: -14,
  stars: [
    [22, 10],
    [78, 10],
    [50, 50],
    [22, 90],
    [78, 90],
    [50, 71],
  ],
  lines: [
    [0, 1],
    [0, 2],
    [1, 2],
    [2, 3],
    [2, 4],
    [3, 4],
    [2, 5],
  ],
  draw(pen) {
    pen.limb([27, 14, 24, 36, 24, 64, 27, 86], 3, 3, 0.3);
    pen.limb([73, 14, 76, 36, 76, 64, 73, 86], 3, 3, 0.3);
    pen.shape(
      'M33 14C32 36 47 42 47.500 50C47 58 32 64 33 86L67 86C68 64 53 58 52.500 50C53 42 68 36 67 14Z',
      0.35,
    );
    pen.shape('M37 30C44 27 56 27 63 30C60 40 53 43 51 50L49 50C47 43 40 40 37 30Z');
    pen.shape('M34 86C38 78 45 73 50 70C55 73 62 78 66 86Z');
    pen.line('M50 50L50 70M49.200 52L49.200 66M50.800 54L50.800 69', 0.5);
    pen.line('M37 18C37 24 38 30 41 34M37 82C37 76 38 71 41 67M42 82C46 80 54 80 58 82');
    for (const y of [6, 86]) {
      pen.shape(`M20 ${y}L80 ${y}L80 ${y + 8}L20 ${y + 8}Z`);
      pen.line(`M21 ${y + 2.5}L79 ${y + 2.5}M21 ${y + 5.5}L79 ${y + 5.5}`);
    }
  },
};

/** Scadrial: somebody in a cloak of ribbons, who throws a coin to the mists. */
const cloak: Figure = {
  span: 51.3,
  holds: [15, 13],
  stars: [
    [15, 13],
    [37, 38],
    [43, 28],
    [50, 66],
    [31, 78],
    [35, 95],
    [67, 78],
    [76, 92],
    [96, 44],
    [90, 66],
    [72, 34],
  ],
  lines: [
    [0, 1],
    [1, 2],
    [1, 3],
    [3, 4],
    [4, 5],
    [3, 6],
    [6, 7],
    [2, 10],
    [10, 8],
    [3, 9],
  ],
  draw(pen) {
    const ends = [22, 30, 38, 46, 54, 62, 71, 80];
    ends.forEach((y, i) => {
      const from = 38 + i * 4;
      const far = 97 - Math.abs(i - 2.5) * 3.4;
      pen.limb([44, from, 62, from - 12 + i, 74, y + 13, far, y], 7.4, 0.5, 0.42 - i * 0.03);
    });
    // The legs of a leap.
    pen.limb([48, 64, 56, 66, 63, 70, 67, 78], 8, 5.5, 0.3);
    pen.limb([67, 77, 71, 82, 73, 87, 76, 93], 5.5, 3.4, 0.3);
    pen.limb([44, 64, 38, 69, 33, 73, 31, 79], 8.5, 6);
    pen.limb([31, 78, 32, 84, 33, 89, 35, 96], 6, 3.6);
    pen.shape('M33 95C35 93 38 93 38 95L37 98L29 98C29 96.500 31 96 33 95Z');
    pen.shape('M74 91C76 89 79 90 79.500 92L80 95L72 97C71 95 72.500 93.500 74 91Z', 0.2);
    // The hand that lets the coin go.
    pen.limb([38, 42, 33, 34, 27, 28, 20, 21], 5.6, 3);
    pen.shape(
      'M21.500 23C19 23 17 21 16.500 18.500L18 18.300L19 19.800L19.500 17.300L21 17.500L21.300 19.800L23 20.500Z',
    );
    pen.shape('M37 38C41 34 48 34 53 39C57 47 57 58 54 68C49 71 42 70 39 66C36 56 35 46 37 38Z');
    ends.slice(0, 5).forEach((_, i) => {
      const x = 40 + i * 3.6;
      pen.limb([x, 40, x + 2, 52, x + 6 + i * 2, 64, x + 9 + i * 5, 80 - i * 3], 4.4, 0.5, 0.08 + i * 0.05);
    });
    pen.shape('M34 43C34 36 39 33 45 33C51 33 55 37 57 44C50 48 41 48 34 43Z', 0.1);
    // The hood hides the face.
    pen.shape('M37 32C35 25 39 19 45 20C51 21 53 28 51 34C48 39 41 39 37 32Z');
    pen.shape('M37.500 31C36 26 39 22.500 42 23.500C44 27 43 32 41 34.500C39.500 34 38 33 37.500 31Z', 0.85);
    pen.line('M46 23C49 26 49 31 47 35');
  },
};

/** Roshar: a great beast in a shell of stone. */
const greatshell: Figure = {
  span: 37.5,
  holds: [50, 17],
  stars: [
    [27, 8],
    [10, 34],
    [30, 52],
    [73, 8],
    [90, 34],
    [70, 52],
    [50, 88],
    [6, 76],
    [94, 76],
    [50, 42],
  ],
  lines: [
    [0, 1],
    [1, 2],
    [2, 6],
    [3, 4],
    [4, 5],
    [5, 6],
    [2, 7],
    [5, 8],
    [2, 9],
    [9, 5],
  ],
  draw(pen) {
    pen.both(() => {
      pen.limb([30, 62, 16, 50, 8, 56, 3, 66], 4.4, 0.7, 0.3);
      pen.limb([29, 69, 16, 60, 9, 68, 5, 78], 4.4, 0.7, 0.25);
      pen.limb([32, 76, 20, 72, 14, 80, 12, 90], 4.2, 0.7, 0.2);
      pen.limb([36, 82, 28, 82, 24, 88, 24, 97], 4, 0.7, 0.2);
      pen.limb([32, 54, 20, 54, 12, 46, 10, 35], 6.5, 5);
      pen.limb([10, 37, 9, 30, 12, 24, 17, 20], 5, 7);
      pen.shape(
        'M13 25C10 16 14 6 24 3C31 1 35 4 36 9C30 8 25 10 23 15C27 14 31 14 34 18C30 23 22 27 16 27Z',
      );
      pen.line('M17 22C16 15 20 9 28 6.500M20 23C24 22 28 20 31 18M9 44C12 49 18 52 24 53');
      pen.limb([44, 45, 43, 40, 41, 36, 40, 32], 2, 1.4);
      pen.shape('M38 31C38 28.500 42 28.500 42 31C42 33.500 38 33.500 38 31Z', 0.8);
    });
    pen.shape('M50 40C37 40 24 48 22 61C21 76 35 91 50 91C65 91 79 76 78 61C76 48 63 40 50 40Z');
    pen.both(() => {
      pen.shape('M23 56L17 53L23.500 62ZM22 68L16 69L24 74ZM28 80L24 84L33 85Z');
      pen.line(
        'M50 47C41 47 32 52 30 60M50 55C43 55 37 59 35 66M50 63C45 63 41 66 40 72M50 71C47 71 45 73 44 78',
      );
      pen.line('M29 70C32 78 39 84 46 87M46 42C45 45 45 46 44 48');
    });
    pen.line('M50 41L50 90', 0.6);
  },
};

/** Sel: the crown of a city that has fallen. */
const crown: Figure = {
  span: 33.6,
  holds: [50, 9],
  lean: 5,
  stars: [
    [7, 32],
    [28, 22],
    [50, 18],
    [72, 22],
    [14, 66],
    [86, 66],
    [50, 90],
  ],
  lines: [
    [0, 1],
    [1, 2],
    [2, 3],
    [0, 4],
    [3, 5],
    [4, 6],
    [6, 5],
  ],
  draw(pen) {
    pen.shape('M14 64C28 53 72 53 86 64C72 75 28 75 14 64Z', 0.72);
    pen.shape(
      'M14 64L7 34L25 53L28 24L42 50L50 19L58 50L72 24L75 53L83 47L86 41L85 54L86 64C70 76 30 76 14 64Z',
    );
    pen.shape('M14 64C30 76 70 76 86 64L85 80C70 92 30 92 15 80Z');
    pen.line('M14.500 68C30 80 70 80 85.500 68M15 77C30 89 70 89 85 77');
    pen.line('M12 41L20 60M27 34L33 64M50 28L50 67M72 34L67 64M83 52L80 60');
    for (const [x, y] of [
      [28, 23],
      [50, 18],
      [72, 23],
      [7, 33],
    ] as Point[]) {
      pen.shape(`M${x} ${y - 3}L${x + 2.4} ${y}L${x} ${y + 3}L${x - 2.4} ${y}Z`);
    }
    for (const [x, y] of [
      [24, 79.5],
      [37, 83],
      [50, 84.5],
      [63, 83],
      [76, 79.5],
    ] as Point[]) {
      pen.shape(`M${x} ${y - 3.4}L${x + 3} ${y}L${x} ${y + 3.4}L${x - 3} ${y}Z`, 0.45);
    }
    // The break that goes through it.
    pen.line('M58 50L61 56L58 62L63 69L60 76L64 84L62 89', 0.9);
  },
};

/** Nalthis: a flower, because colour is power there. */
const flower: Figure = {
  span: 39.5,
  holds: [50, 37],
  stars: [
    [50, 2],
    [81, 20],
    [81, 55],
    [19, 55],
    [19, 20],
    [51, 78],
    [48, 98],
    [76, 79],
  ],
  lines: [
    [0, 1],
    [1, 2],
    [3, 4],
    [4, 0],
    [2, 5],
    [3, 5],
    [5, 6],
    [5, 7],
  ],
  draw(pen) {
    pen.limb([50, 40, 54, 62, 47, 78, 49, 100], 3, 2, 0.3);
    pen.shape('M50 80C58 70 70 68 82 76C72 86 60 88 50 82Z', 0.15);
    pen.line('M51 81C60 77 69 76 78 77M60 78L64 73M62 78L68 83');
    pen.shape('M49 92C42 82 32 80 22 84C29 94 39 98 49 95Z', 0.15);
    pen.line('M48 93C41 88 34 86 26 86');
    for (const [turn, size, dark] of [
      [0, 1, 0.22],
      [30, 0.72, 0],
    ] as const) {
      for (let i = 0; i < 6; i++) {
        pen.moved(50, 37, i * 60 + turn, () => {
          const s = (n: number) => (n * size).toFixed(2);
          pen.shape(
            `M0 0C${s(-9)} ${s(-8)} ${s(-15)} ${s(-24)} ${s(-3)} ${s(-34)}L0 ${s(-37)}L${s(3)} ${s(-34)}C${s(15)} ${s(-24)} ${s(9)} ${s(-8)} 0 0Z`,
            dark,
          );
          pen.line(
            `M0 ${s(-8)}L0 ${s(-33)}M${s(-2)} ${s(-10)}C${s(-6)} ${s(-18)} ${s(-7)} ${s(-24)} ${s(-4)} ${s(-30)}M${s(2)} ${s(-10)}C${s(6)} ${s(-18)} ${s(7)} ${s(-24)} ${s(4)} ${s(-30)}`,
          );
        });
      }
    }
  },
};

/** First of the Sun: a bird with a gift. */
const bird: Figure = {
  span: 44.7,
  holds: [93, 55],
  stars: [
    [81, 46],
    [58, 50],
    [70, 6],
    [38, 8],
    [16, 26],
    [34, 66],
    [3, 90],
    [16, 97],
  ],
  lines: [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 1],
    [1, 5],
    [5, 6],
    [5, 7],
  ],
  draw(pen) {
    pen.moved(
      100,
      0,
      0,
      () => {
        const feather = (length: number, width: number, dark: number) => {
          pen.shape(
            `M0 -1C${length * 0.3} ${-width} ${length * 0.8} ${-width} ${length} 0C${length * 0.8} ${width * 0.8} ${length * 0.3} ${width * 0.7} 0 1Z`,
            dark,
          );
          pen.line(`M${length * 0.2} 0L${length * 0.95} 0`);
        };
        // The far wing, the tail, the body, and then the near wing.
        for (let i = 0; i < 7; i++) pen.moved(36, 47, -122 + i * 9, () => feather(42 - i * 1.6, 3.6, 0.5));
        for (const [turn, length] of [
          [52, 36],
          [30, 40],
          [41, 45],
        ] as const) {
          pen.moved(62, 63, turn, () => feather(length, 3.2, 0.2));
        }
        pen.shape(
          'M18 47C18 39 26 36 33 39C42 43 54 49 69 63C70 67 68 70 64 70C52 71 38 69 30 62C24 57 18 54 18 47Z',
        );
        pen.shape('M20 42C14 41 9 45 9 52C12 50 16 51 20 51C22 48 22 45 20 42Z', 0.25);
        pen.shape('M22 45.500C22 43.500 25.500 43.500 25.500 45.500C25.500 47.500 22 47.500 22 45.500Z', 0.8);
        pen.line('M30 60C38 62 48 64 60 66M29 55C36 58 44 60 53 61M24 39C28 42 30 46 29 51');
        for (let i = 0; i < 10; i++) {
          pen.moved(41, 50, -92 + i * 9.5, () => feather(47 - Math.abs(i - 4) * 1.2 - i, 4, 0.12));
        }
        for (let i = 0; i < 7; i++) pen.moved(41, 50, -86 + i * 12, () => feather(25 - i * 0.6, 3.6, 0));
      },
      true,
    );
  },
};

/** Lumar: a ship on a sea of spores. */
const ship: Figure = {
  span: 44.1,
  holds: [53, 6],
  stars: [
    [2, 57],
    [13, 71],
    [33, 25],
    [53, 14],
    [74, 27],
    [93, 62],
    [84, 88],
    [27, 88],
  ],
  lines: [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
    [5, 6],
    [6, 7],
    [7, 1],
  ],
  draw(pen) {
    const mast = (x: number, top: number) => pen.limb([x, 74, x, 60, x, 40, x, top], 1.8, 0.9, 0.35);
    const sail = (x: number, y: number, width: number, height: number) => {
      const [l, r, b] = [x - width / 2, x + width / 2, y + height];
      pen.shape(
        `M${l + 1.5} ${y}L${r - 1.5} ${y}C${r + 1} ${y + height * 0.4} ${r + 1.5} ${y + height * 0.8} ${r} ${b}C${x + width * 0.2} ${b - 3} ${x - width * 0.2} ${b - 3} ${l} ${b}C${l - 2.5} ${y + height * 0.7} ${l - 1} ${y + height * 0.3} ${l + 1.5} ${y}Z`,
      );
      pen.line(
        `M${x - width * 0.22} ${y + 1}C${x - width * 0.3} ${y + height * 0.5} ${x - width * 0.28} ${y + height * 0.8} ${x - width * 0.24} ${b - 2.5}M${x + width * 0.22} ${y + 1}C${x + width * 0.27} ${y + height * 0.5} ${x + width * 0.27} ${y + height * 0.8} ${x + width * 0.24} ${b - 2.5}`,
      );
    };
    pen.limb([18, 71, 12, 67, 7, 62, 1, 56], 2.4, 0.8, 0.2);
    pen.line('M2 57L33 27L53 16L74 29L91 62');
    mast(33, 24);
    mast(53, 12);
    mast(74, 27);
    pen.shape('M4 58L28 32C27 46 24 58 20 68Z', 0.15);
    for (const [x, y, w, h] of [
      [33, 29, 15, 13],
      [33, 44, 20, 21],
      [53, 18, 14, 12],
      [53, 32, 19, 15],
      [53, 49, 23, 18],
      [74, 32, 13, 12],
      [74, 46, 17, 19],
    ] as const)
      sail(x, y, w, h);
    pen.shape('M53 12C57 10 60 14 64 11L64 15C60 18 57 14 53 16Z');
    pen.shape(
      'M10 70C18 74 28 75 40 75L72 75C80 74 82 66 94 62L88 84C85 90 78 92 68 92L34 92C22 92 15 83 10 70Z',
    );
    pen.line('M14 77C24 81 40 82 60 82C74 82 82 79 90 74M19 84C32 88 66 89 86 84');
    for (const x of [34, 42, 50, 58, 66]) pen.shape(`M${x} 77.500L${x + 3} 77.500L${x + 3} 80L${x} 80Z`, 0.7);
    pen.line(
      'M0 94C8 90 14 97 22 94C30 90 38 97 46 94C54 90 62 97 70 94C78 90 86 97 100 92M8 98C18 95 26 100 36 98C48 95 58 100 70 98',
      0.6,
    );
  },
};

/** Komashi: the brush of a painter, against the nightmares. */
const brush: Figure = {
  span: 32.9,
  holds: [16, 76],
  stars: [
    [16, 76],
    [33, 60],
    [92, 6],
    [44, 95],
    [70, 86],
    [62, 66],
    [90, 58],
  ],
  lines: [
    [0, 1],
    [1, 2],
    [0, 3],
    [3, 4],
    [4, 5],
    [4, 6],
  ],
  draw(pen) {
    // The stroke of ink that leaves the brush, and turns into a branch.
    pen.limb([16, 77, 26, 100, 58, 102, 70, 84], 3.4, 5.4, 0.12);
    pen.limb([70, 85, 76, 70, 58, 62, 54, 73], 5.4, 3, 0.12);
    pen.limb([54, 72, 52, 80, 61, 82, 62, 75], 3, 0.6, 0.12);
    for (const [x, y, turn, length] of [
      [71, 82, -52, 22],
      [72, 80, -18, 24],
      [70, 86, 14, 20],
      [58, 96, 26, 18],
      [46, 98, -160, 0],
    ] as const) {
      if (!length) continue;
      pen.moved(x, y, turn, () => {
        pen.shape(
          `M0 0C${length * 0.3} -4 ${length * 0.7} -3 ${length} 0C${length * 0.7} 3.400 ${length * 0.3} 3 0 0Z`,
          0.08,
        );
        pen.line(`M1 0L${length * 0.9} 0`);
      });
    }
    pen.moved(17, 77, -43, () => {
      pen.shape('M0 0C6 -6 15 -7.500 25 -5.500L25 5.500C15 7.500 6 6 0 0Z');
      pen.line('M3 0C10 -3 17 -4 25 -3M3 0L25 0M3 0C10 3 17 4 25 3');
      pen.shape('M25 -5.500L34 -4.500L34 4.500L25 5.500Z', 0.45);
      pen.line('M28 -5L28 5M31 -4.800L31 4.800');
      pen.shape('M34 -4.500L96 -2.200C100 -1.500 100 1.500 96 2.200L34 4.500Z', 0.05);
      pen.line('M36 -1.500L95 -0.700M90 -2.300L90 2.300M62 -3.300L62 3.300');
    });
  },
};

/** Canticle: a sun that burns whatever it sees. */
const sun: Figure = {
  span: 28.3,
  holds: [50, 50],
  stars: Array.from({ length: 8 }, (_, i): Point => {
    const angle = (i * Math.PI) / 4 - Math.PI / 2;
    return [50 + Math.cos(angle) * 46, 50 + Math.sin(angle) * 46];
  }),
  lines: Array.from({ length: 8 }, (_, i): Point => [i, (i + 1) % 8]),
  draw(pen) {
    for (let i = 0; i < 16; i++) {
      const long = i % 2 === 0;
      pen.moved(50, 50, i * 22.5, () => {
        if (long) {
          pen.shape('M-5 -20L0 -47L5 -20Z');
          pen.line('M0 -22L0 -43');
        } else {
          pen.shape('M-4 -20C-8 -27 0 -30 -4 -39C4 -35 3 -29 1.500 -27C1 -24 4 -23 4 -20Z', 0.2);
        }
      });
    }
    pen.shape('M50 28C62 28 72 38 72 50C72 62 62 72 50 72C38 72 28 62 28 50C28 38 38 28 50 28Z');
    pen.shape('M50 32C60 32 68 40 68 50C68 60 60 68 50 68C40 68 32 60 32 50C32 40 40 32 50 32Z', 0.35);
    for (let i = 0; i < 24; i++) pen.moved(50, 50, i * 15, () => pen.line('M0 -13.500L0 -16.500'));
  },
};

export const FIGURES: Record<string, Figure> = {
  scadrial: cloak,
  roshar: greatshell,
  sel: crown,
  nalthis: flower,
  taldain: hourglass,
  threnody: stag,
  'first-of-the-sun': bird,
  lumar: ship,
  komashi: brush,
  canticle: sun,
};

/** Draws the constellation of a world: the figure, then its stars and the lines between them. */
export function engrave({ id }: World, size: number) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const figure = FIGURES[id];
  const c = canvas.getContext('2d');
  // A browser that cannot draw still gets the plain list of the worlds.
  if (!figure || !c) return { canvas, figure };
  // A small margin keeps the edges and the glow of the stars inside.
  c.scale(size / 100, size / 100);
  c.translate(5, 5);
  c.scale(0.9, 0.9);
  c.lineJoin = 'round';
  c.lineCap = 'round';
  figure.draw(new Pen(c));
  c.strokeStyle = 'rgb(255 236 200 / 0.62)';
  c.lineWidth = 0.42;
  c.beginPath();
  for (const [a, b] of figure.lines) {
    c.moveTo(...figure.stars[a]!);
    c.lineTo(...figure.stars[b]!);
  }
  c.stroke();
  for (const [x, y] of figure.stars) {
    const light = c.createRadialGradient(x, y, 0, x, y, 4.6);
    light.addColorStop(0, 'rgb(255 214 130 / 0.95)');
    light.addColorStop(0.25, 'rgb(255 186 90 / 0.5)');
    light.addColorStop(1, 'rgb(255 170 80 / 0)');
    c.fillStyle = light;
    c.fillRect(x - 5, y - 5, 10, 10);
    c.fillStyle = GOLD;
    c.beginPath();
    c.arc(x, y, 0.95, 0, Math.PI * 2);
    c.fill();
  }
  return { canvas, figure };
}
