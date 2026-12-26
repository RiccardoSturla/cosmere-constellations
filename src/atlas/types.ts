/** Kinds of bond. `self` joins two appearances of one person in different sagas. */
export type BondKind = 'family' | 'love' | 'mentor' | 'alliance' | 'conflict' | 'self';

/** How the sky of a saga looks once a given book is finished. Colours are sRGB hex. */
export interface SkyMood {
  zenith: string;
  haze: string;
  horizon: string;
  mist: string;
  sun: string;
  /** 0 to 1. */
  mistAmount: number;
  /** 0 to 1: how much ash falls. */
  ash: number;
}

export interface Book {
  /** 1-based reading order inside the saga. */
  number: number;
  title: string;
  mood: SkyMood;
}

export interface Group {
  id: string;
  name: string;
  color: string;
  /** Where the group gathers on a portrait screen: right, up, towards the viewer. */
  center: [number, number, number];
}

/** What a reader knows about a character once `book` is finished. */
export interface Entry {
  book: number;
  role: string;
  text: string;
  /** Name shown up to the next entry, when the real one would be a spoiler. */
  alias?: string;
}

/** A character as seen in one saga. The same `character` id can appear in many sagas. */
export interface Appearance {
  character: string;
  name: string;
  /** Page on the Coppermind. */
  wiki: string;
  group: string;
  /** Importance in this saga, from 1 to 10. */
  weight: number;
  /** Last book of this saga in which the character is alive. */
  diesIn?: number;
  entries: Entry[];
}

export interface Bond {
  between: [string, string];
  stages: { book: number; kind: BondKind; text: string }[];
}

export interface Moon {
  color: string;
  /** Size and distance are measured in radii of the planet. */
  size: number;
  distance: number;
  /** Radians per second. */
  speed: number;
}

/** How a planet is painted. Colours are sRGB hex. */
export interface WorldLook {
  sea: string;
  land: string;
  high: string;
  ice: string;
  cloud: string;
  /** Air lit by the sun around the edge. */
  glow: string;
  /** 0 to 1: height of the sea. */
  water: number;
  /** 0 to 1: how much of the sky is covered. */
  clouds: number;
  /** Size of the lands: a bigger number makes smaller shapes. */
  detail: number;
  /** All the land gathers on one side. */
  continent?: boolean;
  /** 0 to 1: volcanoes that glow in the dark. */
  embers?: number;
  moons?: Moon[];
}

/** A planet. Many sagas can happen on the same one. */
export interface World {
  id: string;
  name: string;
  /** What the back cover would tell: it must not spoil any book. */
  premise: string;
  /** Right, up, towards the viewer on a wide screen. */
  place: [number, number, number];
  radius: number;
  look: WorldLook;
}

export interface Saga {
  id: string;
  title: string;
  /** Id of the world where it happens. */
  world: string;
  author: string;
  books: Book[];
  groups: Group[];
  appearances: Appearance[];
  bonds: Bond[];
  /** Silhouette on the horizon. */
  skyline?: 'spires';
}

/** A saga that is announced on its world but has no data yet. */
export interface PlannedSaga {
  id: string;
  title: string;
  world: string;
}

/** Last finished book for each saga. A missing saga has not been read. */
export type Reading = Record<string, number>;

/** A bond that leaves its saga. Ends are written as `saga-id/character-id`. */
export interface Crossing {
  between: [string, string];
  /** Every saga in `after` must be read at least up to that book. */
  stages: { after: Reading; kind: BondKind; text: string }[];
}

export interface Atlas {
  worlds: World[];
  sagas: Saga[];
  planned: PlannedSaga[];
  crossings: Crossing[];
}
