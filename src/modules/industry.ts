import { findArtist, pickArtist, pickSong } from "../core/artists.js";
import type { Engine } from "../core/engine.js";
import type { IndustryLocale, RockstarLocale } from "../core/types.js";
import { recordLabels } from "../locales/music-world.js";
import { realVenues } from "../locales/venues.js";
import { PersonModule } from "./person.js";

const NOTES = ["C", "C#", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B"];
const TIME_SIGNATURES = ["4/4", "3/4", "6/8", "5/4", "7/8", "12/8"];

export interface MemberProfile {
  name: string;
  stageName: string;
  instrument: string;
}

export interface BandProfile {
  name: string;
  genre: string;
  formedYear: number;
  origin: { city: string; country: string };
  members: MemberProfile[];
}

export interface TrackFixture {
  number: number;
  title: string;
  durationSec: number;
  bpm: number;
  key: string;
  timeSignature: string;
  isrc: string;
}

export interface AlbumRecord {
  title: string;
  artist: string;
  year: number;
  label: string;
  genre: string;
  tracks: TrackFixture[];
}

export interface VenueFixture {
  name: string;
  city: string;
  country: string;
  capacity: number;
}

export interface TourDate {
  date: string;
  venue: string;
  city: string;
  country: string;
  ticketPrice: number;
}

export interface TourFixture {
  name: string;
  artist: string;
  dates: TourDate[];
}

/**
 * Music-industry vocabulary and whole, coherent objects (band, album, venue, tour).
 * Bands, albums, songs, labels and venues are real.
 */
export class IndustryModule {
  private person: PersonModule;

  constructor(
    private engine: Engine,
    private locale: RockstarLocale,
  ) {
    this.person = new PersonModule(engine, locale);
  }

  private get data(): IndustryLocale {
    if (!this.locale.industry) {
      throw new Error(`locale "${this.locale.code}" has no music-industry data`);
    }
    return this.locale.industry;
  }

  private genre(): string {
    return this.engine.pickFrom(this.locale.band.genre);
  }

  instrument(): string {
    return this.engine.pick(this.data.instruments);
  }

  bpm(): number {
    return this.engine.int(60, 190);
  }

  /** Musical key, e.g. "Eb minor" / "Eb mol". */
  key(): string {
    const mode = this.engine.pick(this.data.modes);
    return `${this.engine.pick(NOTES)} ${mode}`;
  }

  timeSignature(): string {
    return this.engine.pick(TIME_SIGNATURES);
  }

  /** ISRC in the hyphenated form CC-XXX-YY-NNNNN. */
  isrc(year = this.engine.int(1995, 2026)): string {
    const registrant = this.engine.pattern("???").toUpperCase();
    const yy = String(year % 100).padStart(2, "0");
    return `${this.data.isrcCountry}-${registrant}-${yy}-${this.engine.pattern("#####")}`;
  }

  /** A glossary entry such as "Rider" or "Soundcheck". */
  term(): { term: string; definition: string } {
    return this.engine.pick(this.data.glossary);
  }

  /** A real band. */
  bandName(): string {
    return pickArtist(this.engine, this.locale).name;
  }

  /** A real song title. */
  songTitle(): string {
    return pickSong(this.engine, this.locale);
  }

  /** A real record label. */
  labelName(): string {
    return this.engine.pick(recordLabels).name;
  }

  /** A real band with three to five of its members. */
  band(): BandProfile {
    let artist = pickArtist(this.engine, this.locale);
    while (artist.members.length < 3) artist = pickArtist(this.engine, this.locale);
    return {
      name: artist.name,
      genre: artist.genre,
      formedYear: artist.formed,
      origin: { ...artist.origin },
      members: artist.members.map((member) => ({ name: member.name, stageName: member.name, instrument: member.instrument })),
    };
  }

  /**
   * A real album with its tracklist; tempo, key and ISRC are made up. Without a known artist the
   * album is picked at random and keeps the name you pass.
   */
  album(artist?: string): AlbumRecord {
    const known = (artist === undefined ? undefined : findArtist(artist)) ?? pickArtist(this.engine, this.locale);
    const release = this.engine.pick(known.albums);
    const year = Number(release.released.slice(0, 4));
    return {
      title: release.title,
      artist: artist ?? known.name,
      year,
      label: release.label ?? this.labelName(),
      genre: known.genre,
      tracks: release.tracks.map(([title, seconds], index) => ({
        number: index + 1,
        title,
        durationSec: seconds || this.engine.int(150, 330),
        bpm: this.bpm(),
        key: this.key(),
        timeSignature: this.engine.next() < 0.8 ? "4/4" : this.timeSignature(),
        isrc: this.isrc(year),
      })),
    };
  }

  /** A real venue; capacity is approximate. */
  venue(city?: string): VenueFixture {
    const nearby = realVenues.filter((venue) => venue.city === city);
    return { ...this.engine.pick(nearby.length ? nearby : realVenues) };
  }

  /** A tour with dated shows; dates start at `startDate` (default fixed, never the clock). */
  tour(options: { artist?: string; shows?: number; startDate?: string } = {}): TourFixture {
    const artist = options.artist ?? this.bandName();
    const shows = options.shows ?? this.engine.int(6, 12);
    let day = Date.parse(`${options.startDate ?? "2027-03-01"}T00:00:00.000Z`);
    const dates: TourDate[] = [];
    for (let i = 0; i < shows; i++) {
      day += this.engine.int(1, 4) * 86_400_000;
      const venue = this.venue();
      dates.push({
        date: new Date(day).toISOString().slice(0, 10),
        venue: venue.name,
        city: venue.city,
        country: venue.country,
        ticketPrice: this.engine.int(15, 90) * 10,
      });
    }
    return {
      name: `${this.songTitle()} ${this.engine.pick(this.data.tourSuffixes)}`,
      artist,
      dates,
    };
  }
}
