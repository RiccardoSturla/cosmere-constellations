import {
  type Graph,
  isDead,
  isKnown,
  isNew,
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
/** From this weight on, somebody belongs to the first look at a crowded sky... */
const MAIN = 8;
/** ...where at least so many names are always written. */
const FEW = 8;
/** Somebody met in a book still open looks like everybody else: a bigger star would tell too much. */
const NEW_WEIGHT = 5;

export interface Attention {
  focus?: Star | undefined;
  path?: Step[] | undefined;
  /** Kinds of bond switched off in the legend. */
  muted?: ReadonlySet<BondKind>;
  /** People the reader has met in other sagas too. */
  travellers?: ReadonlySet<Star>;
  /** Dims everything, when a page lies over the sky. */
  asleep?: boolean;
  /** There is little room for each star, so a sky at rest shows only the main characters and their bonds. */
  crowded?: boolean;
  /** Only the shape of the sky, for the home page: no names, and nobody looks dead. */
  silhouette?: boolean;
}

export interface StarView {
  known: boolean;
  lit: boolean;
  dead: boolean;
  travels: boolean;
  /** Nothing when they are not known: a hidden name must not be in the page at all. */
  name: string;
  weight: number;
  /** One of those who are named even when there is little room. */
  main: boolean;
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
  /** Only the main names have a place, until the reader comes closer. */
  crowded: boolean;
}

/** Decides what is drawn and what stands out, without knowing anything about WebGL. */
export function look(
  graph: Graph,
  reading: Reading,
  { focus, path, muted, travellers, asleep, crowded = false, silhouette = false }: Attention,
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
  const calm = !lit.size && (!asleep || silhouette);
  const size = (s: Star) => (isNew(s, reading) ? NEW_WEIGHT : s.weight);
  const known = graph.stars.filter((s) => isKnown(s, reading)).sort((a, b) => size(b) - size(a));
  const main = new Set(known.filter((s, i) => size(s) >= MAIN || i < FEW));
  if (calm && crowded && !silhouette) {
    for (const l of [...stages.keys()]) if (!main.has(l.from) || !main.has(l.to)) stages.delete(l);
  }
  const weight = (l: Link) => l.from.weight * l.to.weight;
  const faint = new Set(
    calm ? [...stages.keys()].sort((a, b) => weight(b) - weight(a)).slice(CROWD) : undefined,
  );
  return {
    crowded: crowded && calm,
    stars: new Map(
      graph.stars.map((s) => [
        s,
        {
          known: isKnown(s, reading),
          lit: calm || lit.has(s),
          dead: !silhouette && isDead(s, reading),
          travels: travellers?.has(s) ?? false,
          name: isKnown(s, reading) && !silhouette ? nameOf(s, reading) : '',
          weight: size(s),
          main: main.has(s),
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
