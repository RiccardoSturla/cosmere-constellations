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

export interface Saga {
  id: string;
  title: string;
  world: string;
  author: string;
  books: Book[];
  groups: Group[];
  appearances: Appearance[];
  bonds: Bond[];
  /** Silhouette on the horizon. */
  skyline?: 'spires';
}

/** A saga that is announced in the picker but has no data yet. */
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
  sagas: Saga[];
  planned: PlannedSaga[];
  crossings: Crossing[];
}
