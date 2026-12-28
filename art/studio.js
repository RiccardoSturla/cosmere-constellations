/*
 * A small painting studio. Bodies are modelled as solid shapes, cloth and hair as sheets with folds, and everything is
 * lit from the same side. A painting has three layers: light (how bright), cover (how opaque) and sway (how much the
 * wind may move it).
 *
 * Lengths are in units of the painting. Angles are in degrees: 0 points down, 90 right, 180 up, -90 left.
 */

const LIGHT = normal([-0.52, -0.62, 0.59]);

function normal([x, y, z]) {
  const l = Math.hypot(x, y, z) || 1;
  return [x / l, y / l, z / l];
}
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, v) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/** Numbers that look random and are always the same. */
export function dice(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const grid = Float32Array.from({ length: 65536 }, dice(9));
/** Smooth noise from 0 to 1. */
export function noise(x, y = 0) {
  const [i, j] = [Math.floor(x), Math.floor(y)];
  const [s, t] = [smooth(0, 1, x - i), smooth(0, 1, y - j)];
  const at = (a, b) => grid[((b & 255) << 8) | (a & 255)];
  return mix(mix(at(i, j), at(i + 1, j), s), mix(at(i, j + 1), at(i + 1, j + 1), s), t);
}
export const clouds = (x, y) =>
  noise(x, y) * 0.5 + noise(x * 2.1 + 7, y * 2.1) * 0.28 + noise(x * 4.3, y * 4.3 + 3) * 0.22;

/** A smooth line through some points, as `count` + 1 points. */
export function through(points, count = 80) {
  const p = [points[0], ...points, points[points.length - 1]];
  const out = [];
  const spans = points.length - 1;
  for (let i = 0; i <= count; i++) {
    const at = Math.min(spans - 1e-6, (i / count) * spans);
    const k = Math.floor(at);
    const t = at - k;
    const [a, b, c, d] = [p[k], p[k + 1], p[k + 2], p[k + 3]];
    out.push(
      b.map((_, n) => {
        const [w, x, y, z] = [a[n], b[n], c[n], d[n]];
        return (
          0.5 * (2 * x + (y - w) * t + (2 * w - 5 * x + 4 * y - z) * t * t + (3 * x - w - 3 * y + z) * t ** 3)
        );
      }),
    );
  }
  return out;
}

export class Painting {
  /** `left` and `top` are the empty space before the point 0, 0. */
  constructor(width, height, { pixels = 1.5, left = 0, top = 0 } = {}) {
    this.left = left;
    this.top = top;
    this.width = width;
    this.height = height;
    this.pixels = pixels;
    this.w = Math.round(width * pixels);
    this.h = Math.round(height * pixels);
    const n = this.w * this.h;
    this.light = new Float32Array(n);
    this.cover = new Float32Array(n);
    this.sway = new Float32Array(n);
  }

  layer() {
    return new Float32Array(this.w * this.h);
  }

  /** Whatever `draw` paints in white on a canvas. */
  mask(draw) {
    const canvas = new OffscreenCanvas(this.w, this.h);
    const c = canvas.getContext('2d', { willReadFrequently: true });
    c.scale(this.pixels, this.pixels);
    c.translate(this.left, this.top);
    c.fillStyle = '#fff';
    c.strokeStyle = '#fff';
    c.lineCap = 'round';
    c.lineJoin = 'round';
    draw(c);
    const { data } = c.getImageData(0, 0, this.w, this.h);
    const out = this.layer();
    for (let i = 0; i < out.length; i++) out[i] = data[i * 4 + 3] / 255;
    return out;
  }

  /** A soft blur, made of three passes in each direction. */
  blur(source, radius) {
    const { w, h } = this;
    const r = Math.max(1, Math.round((radius * this.pixels) / 1.7));
    let from = Float32Array.from(source);
    let to = this.layer();
    const pass = (count, length, step, jump) => {
      for (let line = 0; line < count; line++) {
        const o = line * jump;
        let sum = 0;
        for (let i = -r; i <= r; i++) sum += from[o + clamp(i, 0, length - 1) * step];
        for (let i = 0; i < length; i++) {
          to[o + i * step] = sum / (2 * r + 1);
          sum += from[o + Math.min(length - 1, i + r + 1) * step] - from[o + Math.max(0, i - r) * step];
        }
      }
      [from, to] = [to, from];
    };
    for (let i = 0; i < 3; i++) {
      pass(h, w, 1, w);
      pass(w, h, w, 1);
    }
    return from;
  }

  /** Puts a shape with a height for each point over what is already there. */
  lay(
    mask,
    height,
    { tone = 1, relief = 1, sway, shadow = 0.5, opacity = 1, wash = 0.12, shade, edge = 0.5, facing } = {},
  ) {
    const { w, h, pixels, light, cover } = this;
    if (shadow) {
      const dark = this.blur(mask, 9);
      const [dx, dy] = [Math.round(5 * pixels), Math.round(8 * pixels)];
      for (let y = dy; y < h; y++) {
        for (let x = dx; x < w; x++) {
          const i = y * w + x;
          light[i] *= 1 - shadow * dark[i - dy * w - dx] * (1 - mask[i]);
        }
      }
    }
    const inner = edge ? this.blur(mask, 2.2) : mask;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = y * w + x;
        const m = mask[i];
        if (m < 0.003) continue;
        const [l, r] = [x ? i - 1 : i, x < w - 1 ? i + 1 : i];
        const [u, d] = [y ? i - w : i, y < h - 1 ? i + w : i];
        const [gx, gy] = [(height[r] - height[l]) * 0.5 * relief, (height[d] - height[u]) * 0.5 * relief];
        const n = facing
          ? normal([facing[0][i] - gx * 0.6, facing[1][i] - gy * 0.6, facing[2][i]])
          : normal([-gx, -gy, 1]);
        const lit = n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2];
        // A cold light comes back from the other side, so the shadows keep their shape.
        const back = Math.max(0, n[0] * 0.75 + n[1] * 0.6) ** 2 * 0.24;
        let value = 0.13 + 0.82 * Math.max(0, lit) ** 1.25 + back;
        value *= typeof tone === 'function' ? tone(x / pixels, y / pixels) : tone;
        if (shade) value *= shade[i];
        // Dry brush, and pencil strokes that follow the light.
        const [px, py] = [x / pixels, y / pixels];
        value *= 1 - wash + wash * 2 * clouds(px / 26, py / 26);
        value += (noise((px + py) / 1.5, (px - py) / 26) - 0.5) * 0.1 * (0.4 + value);
        if (edge) value *= 1 - edge * smooth(0.86, 0.5, inner[i]);
        const a = m * opacity;
        light[i] = mix(light[i], value, a / Math.max(1e-4, a + cover[i] * (1 - a)));
        cover[i] = a + cover[i] * (1 - a);
        this.sway[i] = mix(this.sway[i], sway ? sway[i] : 0, a);
      }
    }
  }

  /** A flat shape that swells like a cushion. `dents` are lines pressed into it: [points, width, depth]. */
  form(draw, { round = 40, dents = [], ...rest } = {}) {
    const mask = this.mask(draw);
    const height = this.layer();
    for (const [r, k] of [
      [1, 1],
      [0.5, 0.55],
      [0.22, 0.3],
      [0.09, 0.14],
    ]) {
      const soft = this.blur(mask, round * r);
      for (let i = 0; i < soft.length; i++) height[i] += soft[i] * mask[i] * k * round * this.pixels * 1.1;
    }
    this.press(height, dents);
    this.lay(mask, height, rest);
    return mask;
  }

  press(height, dents) {
    for (const [points, width, depth] of dents) {
      const line = through(points, 40);
      const mark = this.mask((c) => {
        line.slice(1).forEach(([x, y], i) => {
          c.lineWidth = width * Math.sin(Math.PI * clamp((i + 1) / 40, 0.06, 0.94)) ** 0.6;
          c.beginPath();
          c.moveTo(...line[i].slice(0, 2));
          c.lineTo(x, y);
          c.stroke();
        });
      });
      const soft = this.blur(mark, width * 0.45);
      for (let i = 0; i < soft.length; i++) height[i] -= soft[i] * depth * this.pixels;
    }
  }

  /**
   * A sheet stretched over some lines, each a list of points from its root to its end. `relief(u, v)` is the height,
   * `cover(u, v)` the opacity, `tone(u, v)` the brightness and `sway(u, v)` the wind. `u` goes across, `v` along.
   */
  sheet(points, options) {
    const lines = points.map((l) => l.map(([a, b]) => [a + this.left, b + this.top]));
    const xs = lines.flat().map((q) => q[0]);
    const ys = lines.flat().map((q) => q[1]);
    const [x, y] = [
      Math.max(0, Math.floor(Math.min(...xs) - 40)),
      Math.max(0, Math.floor(Math.min(...ys) - 40)),
    ];
    const right = Math.min(this.width, Math.max(...xs) + 40);
    const bottom = Math.min(this.height, Math.max(...ys) + 40);
    this.window(x, y, right - x, bottom - y, (part) =>
      part.stretch(
        lines.map((l) => l.map(([a, b]) => [a - x, b - y])),
        options,
      ),
    );
  }

  /** Works on a part of the painting only, which is much faster for small things. */
  window(x, y, width, height, work) {
    if (width < 4 || height < 4) return;
    const part = new Painting(width, height, { pixels: this.pixels });
    const [ox, oy] = [Math.round(x * this.pixels), Math.round(y * this.pixels)];
    const copy = (back) => {
      for (const name of ['light', 'cover', 'sway']) {
        for (let j = 0; j < part.h && j + oy < this.h; j++) {
          for (let i = 0; i < part.w && i + ox < this.w; i++) {
            const [a, b] = [j * part.w + i, (j + oy) * this.w + i + ox];
            if (back) this[name][b] = part[name][a];
            else part[name][a] = this[name][b];
          }
        }
      }
    };
    copy(false);
    work(part);
    copy(true);
  }

  stretch(lines, { relief, cover, tone, sway, fine = 160, ...rest }) {
    const across = Math.max(24, lines.length * 24);
    const rails = lines.map((l) => through(l, fine));
    const mesh = [];
    for (let v = 0; v <= fine; v++)
      mesh.push(
        through(
          rails.map((r) => r[v]),
          across,
        ),
      );
    const { w, h, pixels } = this;
    const mask = this.layer();
    const height = this.layer();
    const shade = this.layer().fill(1);
    const wind = this.layer();
    const corner = (u, v) => {
      const [x, y] = mesh[v][u];
      return [x * pixels, y * pixels, u / across, v / fine];
    };
    const fill = (a, b, c) => {
      const area = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]);
      if (Math.abs(area) < 1e-6) return;
      const x0 = Math.max(0, Math.floor(Math.min(a[0], b[0], c[0])));
      const x1 = Math.min(w - 1, Math.ceil(Math.max(a[0], b[0], c[0])));
      const y0 = Math.max(0, Math.floor(Math.min(a[1], b[1], c[1])));
      const y1 = Math.min(h - 1, Math.ceil(Math.max(a[1], b[1], c[1])));
      for (let y = y0; y <= y1; y++) {
        for (let x = x0; x <= x1; x++) {
          const p = ((b[0] - x) * (c[1] - y) - (c[0] - x) * (b[1] - y)) / area;
          const q = ((c[0] - x) * (a[1] - y) - (a[0] - x) * (c[1] - y)) / area;
          const r = 1 - p - q;
          if (p < -0.001 || q < -0.001 || r < -0.001) continue;
          const u = p * a[2] + q * b[2] + r * c[2];
          const v = p * a[3] + q * b[3] + r * c[3];
          const i = y * w + x;
          mask[i] = cover ? clamp(cover(u, v)) : 1;
          height[i] = relief(u, v) * pixels;
          if (tone) shade[i] = tone(u, v);
          if (sway) wind[i] = clamp(sway(u, v));
        }
      }
    };
    for (let v = 0; v < fine; v++) {
      for (let u = 0; u < across; u++) {
        const [a, b, c, d] = [corner(u, v), corner(u + 1, v), corner(u, v + 1), corner(u + 1, v + 1)];
        fill(a, b, c);
        fill(b, d, c);
      }
    }
    this.lay(this.blur(mask, 0.5), this.blur(height, 0.6), { sway: sway ? wind : undefined, shade, ...rest });
  }

  /** Cloth: folds that start at the root and open towards the end. */
  cloth(lines, { folds = 6, depth = 12, seed = 1, wave = 0.5, torn = 0, sway = 0, end = 1, ...rest }) {
    this.sheet(lines, {
      relief: (u, v) => {
        const bend = u * folds + (noise(v * 2.4 + seed * 9, u * 1.5) - 0.5) * wave * 3;
        const ridge = Math.abs(Math.sin(bend * Math.PI + seed)) ** 0.75;
        const small = Math.abs(Math.sin(bend * Math.PI * 2.3 + seed * 5 + v * 2));
        return (
          depth * (ridge + small * 0.3) * (0.5 + 0.7 * v) + (noise(u * 9 + seed, v * 5) - 0.5) * depth * 0.4
        );
      },
      cover: (u, v) => {
        const rag = torn * (0.35 + 0.65 * noise(u * folds * 2.2 + seed * 3, seed));
        return smooth(end, end - 0.02 - rag * 0.12, v + rag * noise(u * 26, seed * 2));
      },
      sway: (_, v) => sway * v * v,
      ...rest,
    });
  }

  /** Hair, or smoke: many threads in locks, which come apart at the end. */
  hair(lines, { locks = 9, depth = 9, seed = 1, sway = 1, fray = 0.5, thin = 0.35, start = 0, ...rest }) {
    const drift = (u, v) => u + (noise(v * 2.2 + seed, u * 2.5 + seed * 4) - 0.5) * 0.2 * v;
    this.sheet(lines, {
      relief: (u, v) => {
        const t = drift(u, v);
        const lock = Math.abs(Math.sin(t * locks * 2 + seed + noise(t * 9, seed) * 4)) ** 0.8;
        const threads =
          noise(t * locks * 7, seed) * 0.4 +
          noise(t * locks * 19, seed + 4) * 0.42 +
          noise(t * locks * 40, seed) * 0.2;
        return depth * (lock * 0.8 + threads);
      },
      cover: (u, v) => {
        const t = drift(u, v);
        const reach = 1 - fray * noise(t * locks * 1.7, seed + 8) - 0.1 * noise(t * locks * 14, seed);
        const gaps = mix(1, smooth(0.12, 0.6, noise(t * locks * 11, seed + v * 1.4)), thin * v);
        const side = smooth(0, 0.05 + 0.1 * v, u) * smooth(1, 0.95 - 0.1 * v, u);
        return smooth(reach, reach * 0.72, v) * gaps * side * (start ? smooth(0, start, v) : 1);
      },
      sway: (_, v) => sway * v ** 1.6,
      edge: 0,
      fine: 220,
      shadow: 0.35,
      ...rest,
    });
  }

  /** Solid shapes joined like clay: cones with round ends, [from, radius, to, radius], with depth towards the eye. */
  clay(solids, { blend = 9, skin, ...rest } = {}) {
    const shift = ([x, y, z]) => [x + this.left, y + this.top, z];
    const parts = solids.map(([a, ra, b, rb]) => [shift(a), ra, shift(b), rb]);
    const { w, h, pixels } = this;
    const step = 2 / pixels;
    const [cw, ch] = [Math.ceil(this.width / step) + 1, Math.ceil(this.height / step) + 1];
    const set = parts.map(([a, ra, b, rb]) => {
      const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
      return { a, ra, d, l: d[0] ** 2 + d[1] ** 2 + d[2] ** 2 || 1e-6, dr: rb - ra };
    });
    const top = Math.max(...parts.map(([a, ra, b, rb]) => Math.max(a[2] + ra, b[2] + rb))) + 4;
    const low = Math.min(...parts.map(([a, ra, b, rb]) => Math.min(a[2] - ra, b[2] - rb)));
    const far = (x, y, z) => {
      let best = 1e9;
      for (const { a, ra, d, l, dr } of set) {
        const [px, py, pz] = [x - a[0], y - a[1], z - a[2]];
        let t = (px * d[0] + py * d[1] + pz * d[2]) / l;
        t = clamp(t);
        const v = Math.sqrt((px - d[0] * t) ** 2 + (py - d[1] * t) ** 2 + (pz - d[2] * t) ** 2) - ra - dr * t;
        const k = Math.max(0, blend - Math.abs(best - v)) / blend;
        best = Math.min(best, v) - k * k * blend * 0.25;
      }
      return best;
    };
    const near = new Float32Array(cw * ch).fill(99);
    const deep = new Float32Array(cw * ch).fill(low);
    const face = [0, 1, 2].map(() => new Float32Array(cw * ch));
    const reach = blend + 6;
    const box = [0, 1].map((k) => [
      Math.min(...parts.map(([p, ra, q, rb]) => Math.min(p[k] - ra, q[k] - rb))) - reach,
      Math.max(...parts.map(([p, ra, q, rb]) => Math.max(p[k] + ra, q[k] + rb))) + reach,
    ]);
    for (let j = 0; j < ch; j++) {
      const y = j * step;
      if (y < box[1][0] || y > box[1][1]) continue;
      for (let i = 0; i < cw; i++) {
        const x = i * step;
        if (x < box[0][0] || x > box[0][1]) continue;
        let z = top;
        let least = 1e9;
        let rest = low;
        for (let n = 0; n < 60 && z > low; n++) {
          const v = far(x, y, z);
          if (v < least) [least, rest] = [v, z];
          if (v < 0.15) break;
          z -= v;
        }
        const k = j * cw + i;
        near[k] = least;
        if (least > 6) continue;
        deep[k] = rest;
        const e = 0.6;
        const n = normal([
          far(x + e, y, rest) - far(x - e, y, rest),
          far(x, y + e, rest) - far(x, y - e, rest),
          Math.max(0, far(x, y, rest + e) - far(x, y, rest - e)),
        ]);
        for (let m = 0; m < 3; m++) face[m][k] = n[m];
      }
    }
    const at = (map, x, y) => {
      const [i, j] = [Math.min(cw - 2, Math.floor(x)), Math.min(ch - 2, Math.floor(y))];
      const [u, v] = [x - i, y - j];
      const k = j * cw + i;
      return mix(mix(map[k], map[k + 1], u), mix(map[k + cw], map[k + cw + 1], u), v);
    };
    const [mask, height, extra] = [this.layer(), this.layer(), this.layer()];
    const facing = face.map(() => this.layer());
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const [gx, gy] = [x / pixels / step, y / pixels / step];
        const i = y * w + x;
        mask[i] = smooth(1.1, 0.1, at(near, gx, gy));
        if (!mask[i]) continue;
        height[i] = at(deep, gx, gy);
        for (let m = 0; m < 3; m++) facing[m][i] = at(face[m], gx, gy);
        if (skin) extra[i] = skin(x / pixels, y / pixels) * pixels;
      }
    }
    // Hollows are darker than what stands out.
    const own = this.blur(mask, 14);
    const wide = this.blur(height, 14);
    const shade = this.layer();
    for (let i = 0; i < shade.length; i++) {
      shade[i] = own[i] > 0.02 ? clamp(1 + (height[i] - wide[i] / own[i]) * 0.012, 0.5, 1.15) : 1;
    }
    this.lay(mask, extra, { shade, facing, ...rest });
  }

  /** Fades a side of the painting into the sky: `amount(x, y)` from 0 to 1. */
  fade(amount) {
    for (let y = 0; y < this.h; y++) {
      for (let x = 0; x < this.w; x++)
        this.cover[y * this.w + x] *= clamp(amount(x / this.pixels - this.left, y / this.pixels - this.top));
    }
  }

  /** The three layers, one under the other, in grey. */
  panels() {
    const { w, h } = this;
    const canvas = new OffscreenCanvas(w, h * 3);
    const c = canvas.getContext('2d');
    [this.light, this.cover, this.sway].forEach((layer, n) => {
      const image = c.createImageData(w, h);
      // The light goes on a little past the edge, so no dark line appears around the figure.
      for (let i = 0; i < layer.length; i++) {
        const v = clamp(layer[i]) * 255;
        image.data.set([v, v, v, 255], i * 4);
      }
      c.putImageData(image, 0, h * n);
    });
    return canvas;
  }
}

/** A direction on the painting, with some of it towards the eye. */
const way = (angle, depth = 0) => {
  const flat = Math.sqrt(Math.max(0, 1 - depth * depth));
  const r = (angle * Math.PI) / 180;
  return [Math.sin(r) * flat, Math.cos(r) * flat, depth];
};

export { way };
export const add = (p, d, l = 1) => [p[0] + d[0] * l, p[1] + d[1] * l, p[2] + (d[2] ?? 0) * l];

/**
 * A person, about eight heads tall. `hips` is where they are, `head` the size of the head. `spine` and the limbs are
 * [angle, depth]. `turn` turns the shoulders and `twist` the hips: 0 faces the eye, 90 looks right.
 */
export function person({
  hips,
  head: s,
  spine,
  neck = spine,
  gaze = neck,
  turn = 0,
  twist = turn,
  arms,
  legs,
  build = 1,
}) {
  const across = (angle, spineAngle) => {
    const r = (angle * Math.PI) / 180;
    const up = way(spineAngle[0]);
    // At right angles to the spine, on the painting.
    return [-up[1] * Math.cos(r), up[0] * Math.cos(r), -Math.sin(r)];
  };
  const up = way(...spine);
  const root = [...hips, 0];
  const waist = add(root, up, 0.75 * s);
  const chest = add(root, up, 1.75 * s);
  const nape = add(root, up, 2.45 * s);
  const jaw = add(nape, way(...neck), 0.42 * s);
  const skull = add(jaw, way(...gaze), 0.42 * s);
  const wide = across(turn, spine);
  const base = across(twist, spine);
  const out = { nape, chest, waist, root, jaw, skull, parts: [], head: [], arms: [], legs: [] };
  const b = build;
  const front = [Math.sin((turn * Math.PI) / 180), 0, Math.cos((turn * Math.PI) / 180)];
  const [sl, sr] = [-1, 1].map((k) => add(add(nape, up, -0.32 * s), wide, k * 0.72 * s * b));
  out.shoulders = [sl, sr];
  const [hl, hr] = [-1, 1].map((k) => add(root, base, k * 0.38 * s));
  const body = out.parts;
  const breast = add(chest, front, 0.12 * s);
  body.push(
    [add(sl, up, -0.12 * s), 0.3 * s * b, add(sr, up, -0.12 * s), 0.3 * s * b],
    [add(breast, wide, -0.3 * s * b), 0.42 * s * b, waist, 0.42 * s],
    [add(breast, wide, 0.3 * s * b), 0.42 * s * b, waist, 0.42 * s],
    [waist, 0.42 * s, root, 0.46 * s],
    [hl, 0.42 * s, hr, 0.42 * s],
    [add(nape, up, -0.15 * s), 0.27 * s, jaw, 0.2 * s],
    [nape, 0.2 * s, sl, 0.2 * s],
    [nape, 0.2 * s, sr, 0.2 * s],
  );
  const face = add([0, 0, 0], front, 1);
  out.head.push(
    [add(skull, face, -0.06 * s), 0.36 * s, add(skull, way(...gaze), 0.12 * s), 0.35 * s],
    [add(skull, face, 0.1 * s), 0.27 * s, add(add(jaw, face, 0.2 * s), way(...gaze), -0.02 * s), 0.16 * s],
  );
  arms.forEach(([upper, lower, hand = lower, grip = 0], n) => {
    const from = n ? sr : sl;
    const elbow = add(from, way(...upper), 1.42 * s);
    const wrist = add(elbow, way(...lower), 1.22 * s);
    const palm = add(wrist, way(...hand), 0.36 * s);
    out.arms.push({ from, elbow, wrist, palm });
    body.push(
      [from, 0.27 * s * b, add(from, way(...upper), 0.35 * s), 0.25 * s * b],
      [add(from, way(...upper), 0.4 * s), 0.21 * s * b, elbow, 0.15 * s],
      [elbow, 0.155 * s, add(elbow, way(...lower), 0.35 * s), 0.175 * s * b],
      [add(elbow, way(...lower), 0.35 * s), 0.175 * s * b, wrist, 0.095 * s],
      [wrist, 0.1 * s, palm, 0.13 * s],
    );
    // Four fingers and a thumb, open or closed.
    const side = way(hand[0] + 90);
    for (let f = 0; f < 4; f++) {
      const root0 = add(palm, side, (f - 1.5) * 0.075 * s);
      const open = way(hand[0] + (f - 1.5) * 9 * (1 - grip), hand[1] ?? 0);
      const knuckle = add(root0, open, 0.2 * s);
      const tip = add(knuckle, way(hand[0] + (f - 1.5) * 7 + grip * 120, grip * 0.6), 0.2 * s);
      body.push([root0, 0.055 * s, knuckle, 0.05 * s], [knuckle, 0.048 * s, tip, 0.036 * s]);
    }
    const thumb = add(wrist, side, -0.1 * s);
    body.push([thumb, 0.055 * s, add(thumb, way(hand[0] - 40 + grip * 30), 0.34 * s), 0.042 * s]);
  });
  legs.forEach(([thigh, shin, foot], n) => {
    const from = n ? hr : hl;
    const knee = add(from, way(...thigh), 1.95 * s);
    const ankle = add(knee, way(...shin), 1.85 * s);
    const toe = add(ankle, way(...foot), 0.62 * s);
    out.legs.push({ from, knee, ankle, toe });
    const back = way(shin[0] + (n ? 1 : -1) * 90);
    body.push(
      [from, 0.42 * s, add(from, way(...thigh), 0.7 * s), 0.35 * s],
      [add(from, way(...thigh), 0.7 * s), 0.35 * s, knee, 0.215 * s],
      [knee, 0.215 * s, add(add(knee, way(...shin), 0.55 * s), back, 0.03 * s), 0.235 * s],
      [add(add(knee, way(...shin), 0.55 * s), back, 0.03 * s), 0.235 * s, ankle, 0.11 * s],
      [add(ankle, way(...foot), -0.14 * s), 0.13 * s, toe, 0.095 * s],
    );
  });
  return out;
}

/** Draws a closed smooth shape. A point with a third value is a corner. */
export function blob(points) {
  return (c) => {
    const n = points.length;
    const at = (i) => points[(i + n) % n];
    c.beginPath();
    c.moveTo(points[0][0], points[0][1]);
    for (let i = 0; i < n; i++) {
      const [a, b, d, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
      const h1 = b[2] ? b : [b[0] + (d[0] - a[0]) / 6, b[1] + (d[1] - a[1]) / 6];
      const h2 = d[2] ? d : [d[0] - (e[0] - b[0]) / 6, d[1] - (e[1] - b[1]) / 6];
      c.bezierCurveTo(h1[0], h1[1], h2[0], h2[1], d[0], d[1]);
    }
    c.fill();
  };
}
