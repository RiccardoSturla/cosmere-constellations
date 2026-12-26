import type { Graph } from './graph';

export type Point = [number, number, number];

/** Small seeded generator, so the same data always draws the same sky. */
export function random(seed: number) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

const ROUNDS = 420;
const REST_LENGTH = 19;

/**
 * Places the stars of one saga with a spring simulation: groups gather around their centre,
 * bonds pull, and all stars push each other away. All bonds count, also those still hidden,
 * so stars never move when the reader finishes a book.
 */
export function layout(graph: Graph, landscape: boolean): Map<string, Point> {
  const next = random(7);
  const { stars, links } = graph;
  const home = stars.map(({ group: { center } }): Point => {
    const [x, y, z] = center;
    return landscape ? [y * 1.75, -x * 0.8, z] : [x, y, z];
  });
  const at = home.map((h) => h.map((v) => v + (next() - 0.5) * 22) as Point);
  const speed = stars.map((): Point => [0, 0, 0]);
  const index = new Map(stars.map((s, i) => [s, i]));
  const ends = links.map((l) => [index.get(l.from)!, index.get(l.to)!] as const);

  for (let round = 0; round < ROUNDS; round++) {
    const force = at.map((p, i) => p.map((v, k) => (home[i]![k]! - v) * (k === 2 ? 0.09 : 0.05)) as Point);
    for (let i = 0; i < stars.length; i++) {
      for (let j = i + 1; j < stars.length; j++) {
        const [dx, dy, dz] = [0, 1, 2].map((k) => at[i]![k]! - at[j]![k]!) as Point;
        const room = 5 + (stars[i]!.weight + stars[j]!.weight) * 0.5;
        const push = (0.55 * room) / (dx * dx + dy * dy + dz * dz * 0.25 + 1);
        [dx, dy, dz].forEach((d, k) => {
          force[i]![k]! += d * push;
          force[j]![k]! -= d * push;
        });
      }
    }
    for (const [i, j] of ends) {
      const d = [0, 1, 2].map((k) => at[j]![k]! - at[i]![k]!);
      const length = Math.hypot(...d) || 1;
      const pull = ((length - REST_LENGTH) / length) * 0.0035;
      d.forEach((v, k) => {
        force[i]![k]! += v * pull;
        force[j]![k]! -= v * pull;
      });
    }
    at.forEach((p, i) => {
      for (let k = 0; k < 3; k++) {
        speed[i]![k] = (speed[i]![k]! + force[i]![k]!) * 0.72;
        p[k]! += Math.max(-2, Math.min(2, speed[i]![k]!));
      }
    });
  }
  return new Map(stars.map((s, i) => [s.key, at[i]!]));
}
