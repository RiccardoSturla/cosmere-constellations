export type BondKind = 'family' | 'love' | 'mentor' | 'alliance' | 'conflict';

/** How the sky of a saga looks once a given book is finished. Colours are sRGB hex. */
export interface SkyMood {
  zenith: string;
  haze: string;
  horizon: string;
  mist: string;
  sun: string;
  /** 0 to 1. */
  mistAmount: number;
  /** 0 to 1: how much floats in the air, be it ash, light, sand or spores. */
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
  /** What they can do, from this book on. It replaces the one said before. */
  powers?: string;
  /** Other names the reader has heard by the end of this book. */
  also?: string[];
}

/** A character as seen in one saga. The same `character` id can appear in many sagas. */
export interface Appearance {
  character: string;
  name: string;
  /**
   * Who they are when they come on stage: true from their first pages, and safe for somebody
   * who is still in the middle of that book.
   */
  intro: string;
  /** Even their name or their presence is a surprise: hidden until the book is finished. */
  late?: true;
  /** Page on the Coppermind, if there is one. */
  wiki?: string;
  group: string;
  /** Importance in this saga, from 1 to 10. */
  weight: number;
  /** Last book of this saga in which the character is alive. */
  diesIn?: number;
  entries: Entry[];
}

export interface Bond {
  between: [string, string];
  /** What is plain as soon as both have come on stage, for somebody still in the middle of the first book. */
  start?: { kind: BondKind; text: string };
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

export type SceneryId =
  | 'spires'
  | 'afterlife'
  | 'elendel'
  | 'storm'
  | 'elantris'
  | 'palace'
  | 'tropics'
  | 'dunes'
  | 'forest'
  | 'islands'
  | 'spores'
  | 'hion'
  | 'dawn'
  | 'trenches'
  | 'reef'
  | 'embers';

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
  /** What stands on the horizon and floats in the air. */
  scenery?: SceneryId;
  /** Said before opening the sky, when it would spoil another saga. */
  notice?: string;
}

/** A saga that has no sky yet. Its books still count, because travellers pass through them. */
export interface PlannedSaga {
  id: string;
  title: string;
  world: string;
  /** Titles in reading order. */
  books: string[];
}

/**
 * How far the reader is in each saga. A whole number is the last book finished; with a half,
 * the next one is still open: 1.5 is somebody in the middle of book 2. A missing saga has not been read.
 */
export type Reading = Record<string, number>;

/** A traveller met in one book. If that saga has a sky, its star has the same `character` id. */
export interface Sighting {
  saga: string;
  book: number;
  /** Who they seem to be there. */
  as: string;
  text: string;
  /** Other books that must be finished before readers can tell who this is. */
  after?: Reading;
}

/** Somebody who walks from one saga to another, often under a new name. */
export interface Traveller {
  character: string;
  /** Shown only to readers who can tell, so it is the real one. */
  name: string;
  sightings: Sighting[];
}

export interface Atlas {
  worlds: World[];
  sagas: Saga[];
  planned: PlannedSaga[];
  travellers: Traveller[];
}
