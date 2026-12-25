/** Entry with optional weight – higher weight = more likely to be picked */
export type Weighted<T> = { value: T; weight: number };

/** A data source can be plain items or weighted items */
export type DataSource<T> = T[] | Weighted<T>[];

/** Vocabulary for the music-industry modules (all optional per locale). */
export interface IndustryLocale {
  instruments: string[];
  /** Words for "major" and "minor", e.g. ["major", "minor"]. */
  modes: [string, string];
  /** Evocative words for invented band, song, album and label names. */
  words: string[];
  /** Leading article for some band names ("The", "De"). */
  article: string;
  labelSuffixes: string[];
  /** Venue kinds with a plausible capacity range. */
  venueKinds: { kind: string; min: number; max: number }[];
  tourSuffixes: string[];
  cities: { city: string; country: string }[];
  /** ISO country code used for ISRC prefixes. */
  isrcCountry: string;
  glossary: { term: string; definition: string }[];
}

/** Built-in locales. Per-module word tables are keyed by this, so a new locale cannot be half done. */
export type LocaleCode = "da" | "en" | "sv";

/** Locale data shape */
export interface RockstarLocale {
  code: string;
  person: {
    firstName: DataSource<string>;
    lastName: DataSource<string>;
    prefix?: DataSource<string>;
    suffix?: DataSource<string>;
    /** Full names of world-famous musicians (used for demo members when present). */
    worldNames?: string[];
  };
  band: {
    name: DataSource<string>;
    genre: DataSource<string>;
    album: DataSource<string>;
  };
  industry?: IndustryLocale;
  places?: PlacesLocale;
  intranet?: IntranetLocale;
  education: {
    courseTitle: DataSource<string>;
    moduleTitle: DataSource<string>;
    subject: DataSource<string>;
    /** Demo data below is optional per locale; modules throw a clear error if absent. */
    organisation?: { name: string; slug: string }[];
    lessonTitle?: string[];
    lessonBody?: string[];
    quiz?: QuizTemplate[];
  };
}

/** Multiple-choice template; `answer` is the correct option, `distractors` the wrong ones. */
export interface QuizTemplate {
  question: string;
  answer: string;
  distractors: string[];
}

/** Kinds of place in Backtone (matches PlaceKind in backtone's places.proto, lower snake case). */
export type PlaceKind = "studio_house" | "rehearsal_association" | "band";

/** Roles a person can hold at a place. */
export type PlaceRole = "owner" | "board_member" | "tenant" | "time_share" | "engineer" | "internal";

export type RoomKind =
  | "live_room"
  | "control_room"
  | "vocal_booth"
  | "mixing_suite"
  | "drum_room"
  | "rehearsal_room";

/** Wording and invented-name building blocks for places (all optional per locale). */
export interface PlacesLocale {
  kindLabels: Record<PlaceKind, string>;
  /** Default role words; `roleLabelsByKind` overrides them per kind (an owner is "Board" in an association). */
  roleLabels: Record<PlaceRole, string>;
  roleLabelsByKind: Partial<Record<PlaceKind, Partial<Record<PlaceRole, string>>>>;
  /** Room kinds with a label, a size range in m² and a capacity range in people. */
  roomKinds: Record<RoomKind, { label: string; size: [number, number]; capacity: [number, number] }>;
  /**
   * Name patterns per place kind. Placeholders: {word} (industry word), {area}, {band}.
   */
  placeNames: Record<PlaceKind, string[]>;
  /**
   * Room name patterns per place kind. Placeholders: {letter} (A, B, ...), {n} (1, 2, ...),
   * {legend} (surname of a world-famous musician), {word} (industry word).
   */
  roomNames: Record<PlaceKind, string[]>;
  areas: { area: string; city: string; country: string }[];
}

/** Who a house room or an official notice is for (Backtone US-016, US-020, US-021). */
export type HouseAudience = "house" | "tenants" | "studios";

/**
 * Text building blocks for a place's intranet: shared rooms, messages, notices, house rules and
 * contact details. Placeholders: {room} (a studio name), {weekday}, {time}, {word}.
 */
export interface IntranetLocale {
  /** Shared rooms every place starts with; `audience` is "house" or "tenants". */
  houseRooms: { key: string; name: string; audience: Exclude<HouseAudience, "studios"> }[];
  weekdays: string[];
  messages: string[];
  notices: { title: string; body: string; urgent?: boolean }[];
  /** Lines of house rules; a version is a selection of them. */
  ruleLines: string[];
  streets: string[];
  postcodes: { postcode: string; city: string }[];
  /** Local part of a place's contact mail address, e.g. "kontakt". */
  contactLocal: string;
}
