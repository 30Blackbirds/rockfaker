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
