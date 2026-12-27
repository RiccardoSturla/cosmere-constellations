import {
  type Graph,
  isDead,
  isKnown,
  type Link,
  nameOf,
  type Stage,
  type Star,
  type Step,
  stageOf,
} from './atlas/graph';
import type { BondKind, Reading } from './atlas/types';

/** With more bonds than this, a sky at rest draws the lesser ones faintly. */
const CROWD = 110;

export interface Attention {
  focus?: Star | undefined;
  path?: Step[] | undefined;
  /** Kinds of bond switched off in the legend. */
  muted?: ReadonlySet<BondKind>;
  /** People the reader has met in other sagas too. */
  travellers?: ReadonlySet<Star>;
  /** Dims everything, when a page lies over the sky. */
  asleep?: boolean;
}

export interface StarView {
  known: boolean;
  lit: boolean;
  dead: boolean;
  travels: boolean;
  name: string;
}

export interface LinkView {
  /** Missing when the bond must not be drawn. */
  stage: Stage | undefined;
  lit: boolean;
  /** Still there, but it leaves room for the bonds that matter more. */
  faint: boolean;
  active: boolean;
  /** Position along the traced path. */
  step: number | undefined;
  /** True when the path walks the link from its end to its start. */
  reversed: boolean;
}

export interface View {
  stars: Map<Star, StarView>;
  links: Map<Link, LinkView>;
}

/** Decides what is drawn and what stands out, without knowing anything about WebGL. */
export function look(
  graph: Graph,
  reading: Reading,
  { focus, path, muted, travellers, asleep }: Attention,
): View {
  const lit = new Set<Star>();
  const active = new Set<Link>();
  const stages = new Map<Link, Stage>();
  for (const link of graph.links) {
    const stage = stageOf(link, reading);
    const onPath = path?.some((s) => s.link === link);
    if (stage && (onPath || !muted?.has(stage.kind))) stages.set(link, stage);
  }
  if (path) {
    for (const { from, to, link } of path) {
      lit.add(from).add(to);
      active.add(link);
    }
  } else if (focus) {
    lit.add(focus);
    for (const link of stages.keys()) {
      if (link.from !== focus && link.to !== focus) continue;
      lit.add(link.from).add(link.to);
      active.add(link);
    }
  }
  const calm = !lit.size && !asleep;
  const weight = (l: Link) => l.from.weight * l.to.weight;
  const faint = new Set(
    calm ? [...stages.keys()].sort((a, b) => weight(b) - weight(a)).slice(CROWD) : undefined,
  );
  return {
    stars: new Map(
      graph.stars.map((s) => [
        s,
        {
          known: isKnown(s, reading),
          lit: calm || lit.has(s),
          dead: isDead(s, reading),
          travels: travellers?.has(s) ?? false,
          name: nameOf(s, reading),
        },
      ]),
    ),
    links: new Map(
      graph.links.map((l) => {
        const step = path?.findIndex((s) => s.link === l) ?? -1;
        return [
          l,
          {
            stage: stages.get(l),
            lit: calm || active.has(l),
            faint: faint.has(l),
            active: active.has(l),
            step: step < 0 ? undefined : step,
            reversed: step >= 0 && path![step]!.from !== l.from,
          },
        ];
      }),
    ),
  };
}
