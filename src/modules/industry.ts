import type { Engine } from "../core/engine.js";
import type { IndustryLocale, RockstarLocale } from "../core/types.js";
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
 * Names of bands, labels and venues are invented from evocative words, not real acts.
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

  /** Invented band name, e.g. "The Velvet Wolves". */
  bandName(): string {
    const { words, article } = this.data;
    const first = this.engine.pick(words);
    const roll = this.engine.next();
    if (roll < 0.35) return `${article} ${first}`;
    return `${first} ${this.engine.pick(words.filter((w) => w !== first))}`;
  }

  songTitle(): string {
    const { words } = this.data;
    const first = this.engine.pick(words);
    return this.engine.next() < 0.4 ? first : `${first} ${this.engine.pick(words.filter((w) => w !== first))}`;
  }

  labelName(): string {
    return `${this.engine.pick(this.data.words)} ${this.engine.pick(this.data.labelSuffixes)}`;
  }

  /** A band with 3-5 members, each with an instrument. */
  band(): BandProfile {
    const memberCount = this.engine.int(3, 5);
    const instruments = this.engine.shuffle(this.data.instruments);
    return {
      name: this.bandName(),
      genre: this.genre(),
      formedYear: this.engine.int(1965, 2024),
      origin: this.engine.pick(this.data.cities),
      members: Array.from({ length: memberCount }, (_, i) => ({
        name: this.person.fullName(),
        stageName: this.person.stageName(),
        instrument: instruments[i % instruments.length],
      })),
    };
  }

  /** An album with a tracklist; pass an artist name to attach it to a specific act. */
  album(artist: string = this.bandName()): AlbumRecord {
    const year = this.engine.int(1970, 2026);
    const trackCount = this.engine.int(8, 12);
    const titles = new Set<string>();
    while (titles.size < trackCount) titles.add(this.songTitle());
    return {
      title: this.songTitle(),
      artist,
      year,
      label: this.labelName(),
      genre: this.genre(),
      tracks: [...titles].map((title, index) => ({
        number: index + 1,
        title,
        durationSec: this.engine.int(150, 330),
        bpm: this.bpm(),
        key: this.key(),
        timeSignature: this.engine.next() < 0.8 ? "4/4" : this.timeSignature(),
        isrc: this.isrc(year),
      })),
    };
  }

  venue(): VenueFixture {
    const kind = this.engine.pick(this.data.venueKinds);
    const place = this.engine.pick(this.data.cities);
    return {
      name: `${this.engine.pick(this.data.words)} ${kind.kind}`,
      city: place.city,
      country: place.country,
      capacity: Math.round(this.engine.int(kind.min, kind.max) / 10) * 10,
    };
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
