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
  // A wide screen turns the sky on its side. A tall sky would become a thin strip, so it is folded shorter.
  const heights = stars.map((s) => s.group.center[1]);
  const fold = Math.min(1, Math.sqrt(115 / (Math.max(...heights) - Math.min(...heights) || 1)));
  const home = stars.map(({ group: { center } }): Point => {
    const [x, y, z] = center;
    return landscape ? [y * 1.75 * fold, (-x * 0.8) / fold ** 2, z] : [x, y, z];
  });
  // Flat lists of numbers: a big saga has thousands of pairs of stars, and a phone has to be quick too.
  const goal = Float64Array.from(home.flat());
  const at = goal.map((v) => v + (next() - 0.5) * 22);
  const speed = new Float64Array(at.length);
  const force = new Float64Array(at.length);
  const index = new Map(stars.map((s, i) => [s, i * 3]));
  const ends = links.map((l) => [index.get(l.from)!, index.get(l.to)!] as const);

  for (let round = 0; round < ROUNDS; round++) {
    for (let k = 0; k < at.length; k++) force[k] = (goal[k]! - at[k]!) * (k % 3 === 2 ? 0.09 : 0.05);
    for (let i = 0; i < stars.length; i++) {
      for (let j = i + 1; j < stars.length; j++) {
        const [a, b] = [i * 3, j * 3];
        const dx = at[a]! - at[b]!;
        const dy = at[a + 1]! - at[b + 1]!;
        const dz = at[a + 2]! - at[b + 2]!;
        const room = 5 + (stars[i]!.weight + stars[j]!.weight) * 0.5;
        const push = (0.55 * room) / (dx * dx + dy * dy + dz * dz * 0.25 + 1);
        force[a]! += dx * push;
        force[a + 1]! += dy * push;
        force[a + 2]! += dz * push;
        force[b]! -= dx * push;
        force[b + 1]! -= dy * push;
        force[b + 2]! -= dz * push;
      }
    }
    for (const [a, b] of ends) {
      const length = Math.hypot(at[b]! - at[a]!, at[b + 1]! - at[a + 1]!, at[b + 2]! - at[a + 2]!) || 1;
      const pull = ((length - REST_LENGTH) / length) * 0.0035;
      for (let k = 0; k < 3; k++) {
        const gap = (at[b + k]! - at[a + k]!) * pull;
        force[a + k]! += gap;
        force[b + k]! -= gap;
      }
    }
    for (let k = 0; k < at.length; k++) {
      speed[k] = (speed[k]! + force[k]!) * 0.72;
      at[k]! += Math.max(-2, Math.min(2, speed[k]!));
    }
  }
  return new Map(stars.map((s, i) => [s.key, [at[i * 3]!, at[i * 3 + 1]!, at[i * 3 + 2]!]]));
}
