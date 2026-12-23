import type { Engine } from "../core/engine.js";
import { forkStream } from "../core/fork-stream.js";
import type { RockstarLocale } from "../core/types.js";
import { catalogWords, type CatalogWords, type TitleFamily } from "../locales/catalog.js";
import { genreEras } from "../locales/eras.js";
import { moreStudios } from "../locales/music-world.js";
import { IndustryModule } from "./industry.js";
import { PersonModule } from "./person.js";
import { fridayBetween, type MusicDate } from "./time.js";

export type FormatKind = "LP" | '7"' | "cassette" | "CD" | "WAV";

export interface ReleaseFormat {
  kind: FormatKind;
  /** Coloured limited edition, for physical formats only. */
  variant: string | null;
}

export type TrackRole = "opener" | "single" | "ballad" | "epic" | "closer" | "album";

export interface CatalogTrack {
  number: number;
  title: string;
  durationSec: number;
  role: TrackRole;
}

export interface CatalogAlbum {
  title: string;
  artist: string;
  genre: string;
  year: number;
  releaseDate: MusicDate;
  label: string;
  format: ReleaseFormat;
  tracks: CatalogTrack[];
  durationMin: number;
}

export interface AlbumOptions {
  band?: string;
  genre?: string;
  year?: number;
}

export interface AlbumCredits {
  producer: string;
  engineer: string;
  /** A real studio from `world`; the session itself is invented. */
  studio: string;
  masteringHouse: string;
}

export interface ReviewBlurb {
  /** A fictional magazine. */
  publication: string;
  rating: number;
  text: string;
}

const FORMATS: { value: FormatKind; weight: number }[] = [
  { value: "LP", weight: 4 },
  { value: "CD", weight: 3 },
  { value: "WAV", weight: 2 },
  { value: "cassette", weight: 1 },
  { value: '7"', weight: 1 },
];
const VARIANTS = ["splatter", "oxblood", "coke bottle green", "smoke", "bone white"];
const TRACK_COUNTS: Record<FormatKind, [number, number]> = {
  LP: [8, 11],
  CD: [10, 14],
  WAV: [8, 12],
  cassette: [8, 12],
  '7"': [2, 2],
};

function familyOf(genre: string): TitleFamily {
  const name = genre.toLowerCase();
  if (name.includes("metal")) return "metal";
  if (name.includes("punk")) return "punk";
  if (name === "bebop" || name.includes("jazz")) return "jazz";
  if (/noir|electronica|acid|indie/.test(name)) return "nocturne";
  return "rock";
}

/** An invented title built from the genre's kind of words, drawn from the given engine. */
export function inventTitle(engine: Engine, locale: RockstarLocale, genre: string): string {
  const { first, second } = catalogWords[locale.code === "da" ? "da" : "en"].titles[familyOf(genre)];
  return `${engine.pick(first)} ${engine.pick(second)}`;
}

function pickReleaseDate(engine: Engine, refDate: Date, genre: string, year?: number): MusicDate {
  const era = genreEras[genre.toLowerCase()];
  const from = year ?? era?.[0] ?? 1965;
  const to = year ?? era?.[1] ?? refDate.getUTCFullYear();
  const last = Math.min(Date.UTC(to, 11, 31), refDate.getTime());
  const date = fridayBetween(engine, Date.UTC(from, 0, 1), last);
  if (!date) throw new Error(`Too early: no release Friday from ${from} before refDate`);
  return date;
}

/**
 * What a band releases: invented albums with tracklists, discographies, credits, formats and
 * review blurbs. Everything is counted from `refDate` and drawn from the module's own stream.
 */
export class CatalogModule {
  private stream: () => Engine;

  constructor(
    parent: Engine,
    private locale: () => RockstarLocale,
    private refDate: Date,
  ) {
    this.stream = forkStream(parent, "catalog");
  }

  private get engine(): Engine {
    return this.stream();
  }

  private get words(): CatalogWords {
    return catalogWords[this.locale().code === "da" ? "da" : "en"];
  }

  /** An invented title built from the genre's kind of words. */
  title(genre: string = this.engine.pickFrom(this.locale().band.genre)): string {
    return inventTitle(this.engine, this.locale(), genre);
  }

  format(): ReleaseFormat {
    const kind = this.engine.weightedPick(FORMATS);
    const physical = kind === "LP" || kind === '7"' || kind === "cassette";
    return { kind, variant: physical && this.engine.bool(0.3) ? this.engine.pick(VARIANTS) : null };
  }

  /**
   * Tracks with roles by position: opener, single, a ballad at track 5 or 6, closer, and a
   * 14-minute epic on progressive records.
   */
  tracklist(options: { genre?: string; count?: number } = {}): CatalogTrack[] {
    const engine = this.engine;
    const genre = options.genre ?? engine.pickFrom(this.locale().band.genre);
    const count = options.count ?? engine.int(8, 12);
    const titles = engine.unique(() => this.title(genre), { count, maxAttempts: count * 100 });
    const ballad = count >= 7 ? engine.int(5, 6) : 0;
    const epic = count >= 4 && genre.toLowerCase().includes("progressive") ? count - 1 : 0;
    return titles.map((title, index) => {
      const number = index + 1;
      let role: TrackRole = "album";
      if (number === 1) role = "opener";
      else if (number === count) role = "closer";
      else if (number === epic) role = "epic";
      else if (number === ballad) role = "ballad";
      else if (number === 2) role = "single";
      const durationSec =
        role === "epic" ? 840 : role === "ballad" ? engine.int(260, 380) : engine.int(140, 300);
      return { number, title, durationSec, role };
    });
  }

  /** An invented album. The release date is a Friday in `year`, or else in the genre's era. */
  album(options: AlbumOptions = {}): CatalogAlbum {
    const engine = this.engine;
    const industry = new IndustryModule(engine, this.locale());
    const genre = options.genre ?? engine.pickFrom(this.locale().band.genre);
    const releaseDate = pickReleaseDate(engine, this.refDate, genre, options.year);
    const format = this.format();
    const tracks = this.tracklist({ genre, count: engine.int(...TRACK_COUNTS[format.kind]) });
    return {
      title: this.title(genre),
      artist: options.band ?? industry.bandName(),
      genre,
      year: releaseDate.year,
      releaseDate,
      label: industry.labelName(),
      format,
      tracks,
      durationMin: Math.round(tracks.reduce((sum, track) => sum + track.durationSec, 0) / 60),
    };
  }

  /** Albums oldest first. The label goes from indie to major and back to indie. */
  discography(band?: string, options: { albums?: number; genre?: string } = {}): CatalogAlbum[] {
    const engine = this.engine;
    const industry = new IndustryModule(engine, this.locale());
    const artist = band ?? industry.bandName();
    const genre = options.genre ?? engine.pickFrom(this.locale().band.genre);
    const count = options.albums ?? 4;
    const gaps = Array.from({ length: count }, (_, i) => (i === 0 ? 0 : engine.int(1, 3)));
    const span = gaps.reduce((sum, gap) => sum + gap, 0);
    const era = genreEras[genre.toLowerCase()];
    const latestStart = this.refDate.getUTCFullYear() - 1 - span;
    let year = Math.min(era ? era[0] + engine.int(0, 2) : latestStart, latestStart);
    const [indie, major, lateIndie] = engine.unique(() => industry.labelName(), { count: 3 });
    return gaps.map((gap, index) => {
      year += gap;
      const label = index === 0 ? indie! : index === count - 1 && count > 2 ? lateIndie! : major!;
      return { ...this.album({ band: artist, genre, year }), label };
    });
  }

  credits(): AlbumCredits {
    const engine = this.engine;
    const person = new PersonModule(engine, this.locale());
    const words = this.locale().industry?.words ?? ["Vinyl"];
    return {
      producer: person.fullName(),
      engineer: person.fullName(),
      studio: engine.pick(moreStudios).name,
      masteringHouse: `${engine.pick(words)} Mastering`,
    };
  }

  /** A clearly fictional blurb from a fictional magazine. */
  reviewBlurb(album: { title?: string; artist?: string } = {}): ReviewBlurb {
    const engine = this.engine;
    const title = album.title ?? this.title();
    const artist = album.artist ?? new IndustryModule(engine, this.locale()).bandName();
    return {
      publication: engine.pick(this.words.magazines),
      rating: engine.int(2, 6),
      text: engine.pick(this.words.blurbs).replace("{album}", title).replace("{artist}", artist),
    };
  }
}
