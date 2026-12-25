import { findArtist, pickArtist, pickSong, releasedBy, songsOf } from "../core/artists.js";
import type { Engine } from "../core/engine.js";
import { forkStream } from "../core/fork-stream.js";
import type { LocaleCode, RockstarLocale } from "../core/types.js";
import { catalogWords, type CatalogWords, type TitleFamily } from "../locales/catalog.js";
import type { Artist, Release } from "../locales/discography.js";
import { moreStudios, recordLabels } from "../locales/music-world.js";
import { masteringHouses, producers } from "../locales/venues.js";
import { PersonModule } from "./person.js";
import { musicDate, type MusicDate } from "./time.js";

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

/**
 * What a band releases: real albums with tracklists and discographies, plus made-up credits,
 * formats and review blurbs from fictional magazines. Everything is counted from `refDate` and drawn from the module's own stream.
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
    return catalogWords[this.locale().code as LocaleCode];
  }

  /** A real song title, from the genre when we have it. */
  title(genre?: string): string {
    return pickSong(this.engine, this.locale(), genre);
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
    const artist = pickArtist(engine, this.locale(), options.genre);
    const genre = options.genre ?? artist.genre;
    const count = options.count ?? engine.int(8, 12);
    const titles = engine.shuffle(songsOf(artist)).slice(0, count);
    const ballad = count >= 7 ? engine.int(5, 6) : 0;
    const epic = count >= 4 && genre.toLowerCase().includes("progressive") ? count - 1 : 0;
    return titles.map((title, index) => {
      const number = index + 1;
      let role: TrackRole = "album";
      if (number === 1) role = "opener";
      else if (number === titles.length) role = "closer";
      else if (number === epic) role = "epic";
      else if (number === ballad) role = "ballad";
      else if (number === 2) role = "single";
      const durationSec =
        role === "epic" ? 840 : role === "ballad" ? engine.int(260, 380) : engine.int(140, 300);
      return { number, title, durationSec, role };
    });
  }

  /**
   * A real album: by \`band\` when we know it, otherwise by an artist of the genre. With \`year\`, the
   * album closest to that year. An unknown band keeps its name and borrows another's album.
   */
  album(options: AlbumOptions = {}): CatalogAlbum {
    const engine = this.engine;
    const artist =
      (options.band === undefined ? undefined : findArtist(options.band)) ??
      pickArtist(engine, this.locale(), options.genre);
    const releases = this.releases(artist);
    const wanted = options.year;
    const distance = (release: Release) => Math.abs(Number(release.released.slice(0, 4)) - (wanted ?? 0));
    const release =
      wanted === undefined ? engine.pick(releases) : [...releases].sort((a, b) => distance(a) - distance(b))[0]!;
    return this.toAlbum(artist, release, options.band ?? artist.name);
  }

  /** The band's real albums, oldest first; an unknown band borrows another's. */
  discography(band?: string, options: { albums?: number; genre?: string } = {}): CatalogAlbum[] {
    const artist =
      (band === undefined ? undefined : findArtist(band)) ?? pickArtist(this.engine, this.locale(), options.genre);
    return this.releases(artist)
      .slice(0, options.albums ?? 4)
      .map((release) => this.toAlbum(artist, release, band ?? artist.name));
  }

  private releases(artist: Artist): Release[] {
    const releases = releasedBy(artist, this.refDate);
    if (!releases.length) throw new Error(`Too early: ${artist.name} had no album before refDate`);
    return releases;
  }

  private toAlbum(artist: Artist, release: Release, name: string): CatalogAlbum {
    const engine = this.engine;
    const [year, month = "01", day = "01"] = release.released.split("-");
    const tracks: CatalogTrack[] = release.tracks.map(([title, seconds], index) => {
      let role: TrackRole = "album";
      if (index === 0) role = "opener";
      else if (index === release.tracks.length - 1) role = "closer";
      else if (index === 1) role = "single";
      return { number: index + 1, title, durationSec: seconds || engine.int(140, 300), role };
    });
    let format = this.format();
    while (format.kind === '7"') format = this.format();
    return {
      title: release.title,
      artist: name,
      genre: artist.genre,
      year: Number(year),
      releaseDate: musicDate(`${year}-${month}-${day}`),
      label: release.label ?? engine.pick(recordLabels).name,
      format,
      tracks,
      durationMin: Math.round(tracks.reduce((sum, track) => sum + track.durationSec, 0) / 60),
    };
  }

  credits(): AlbumCredits {
    const engine = this.engine;
    const person = new PersonModule(engine, this.locale());
    return {
      producer: engine.pick(producers),
      engineer: person.fullName(),
      studio: engine.pick(moreStudios).name,
      masteringHouse: engine.pick(masteringHouses),
    };
  }

  /** A clearly fictional blurb from a fictional magazine. */
  reviewBlurb(album: { title?: string; artist?: string } = {}): ReviewBlurb {
    const engine = this.engine;
    const picked = pickArtist(engine, this.locale());
    const artist = album.artist ?? picked.name;
    const title = album.title ?? engine.pick(picked.albums).title;
    return {
      publication: engine.pick(this.words.magazines),
      rating: engine.int(2, 6),
      text: engine.pick(this.words.blurbs).replace("{album}", title).replace("{artist}", artist),
    };
  }
}
