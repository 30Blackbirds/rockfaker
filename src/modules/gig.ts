import type { Engine } from "../core/engine.js";
import { forkStream } from "../core/fork-stream.js";
import type { LocaleCode, RockstarLocale } from "../core/types.js";
import { gigWords, ROUTES, type RouteCity } from "../locales/gig.js";
import { inventTitle } from "./catalog.js";
import { IndustryModule } from "./industry.js";
import { SET_TIMES } from "./time.js";

export type Currency = "DKK" | "GBP" | "USD" | "EUR";

export interface Show {
  band: string;
  venue: string;
  city: string;
  country: string;
  /** YYYY-MM-DD */
  date: string;
  doors: string;
  setTime: string;
  curfew: string;
  capacity: number;
  ticketPrice: number;
  currency: Currency;
  support: string[];
}

export type SongRole = "opener" | "single" | "song" | "cover" | "encore";

export interface SetlistSong {
  number: number;
  title: string;
  role: SongRole;
  /** The invented act that "wrote" a cover, otherwise null. */
  originalBy: string | null;
}

export interface Setlist {
  band: string;
  songs: SetlistSong[];
}

const DAY = 86_400_000;
const CITIES: RouteCity[] = Object.values(ROUTES).flat();

export function currencyOf(country: string): Currency {
  if (country === "Denmark") return "DKK";
  if (country === "United Kingdom") return "GBP";
  return country === "United States" ? "USD" : "EUR";
}

/** An invented venue name and its capacity. */
export function inventVenue(engine: Engine, locale: RockstarLocale): { venue: string; capacity: number } {
  const venue = new IndustryModule(engine, locale).venue();
  return { venue: venue.name, capacity: venue.capacity };
}

/** One show and its setlist. Acts, venues and song titles are invented. */
export class GigModule {
  private stream: () => Engine;

  constructor(
    parent: Engine,
    private locale: () => RockstarLocale,
    private refDate: Date,
  ) {
    this.stream = forkStream(parent, "gig");
  }

  private get engine(): Engine {
    return this.stream();
  }

  /** A show after `refDate`, unless a date is given. Doors, support, set time and curfew in order. */
  show(options: { band?: string; venue?: string; city?: string; date?: string } = {}): Show {
    const engine = this.engine;
    const industry = new IndustryModule(engine, this.locale());
    const place = options.city
      ? (CITIES.find((c) => c.city === options.city) ?? { city: options.city, country: "" })
      : engine.pick(CITIES);
    const venue = inventVenue(engine, this.locale());
    const step = venue.capacity < 500 ? 10 : venue.capacity < 2000 ? 20 : 40;
    const price = step + engine.int(0, 10);
    const currency = currencyOf(place.country);
    return {
      band: options.band ?? industry.bandName(),
      venue: options.venue ?? venue.venue,
      city: place.city,
      country: place.country,
      date: options.date ?? new Date(this.refDate.getTime() + engine.int(14, 365) * DAY).toISOString().slice(0, 10),
      doors: engine.pick(SET_TIMES.doors),
      setTime: engine.pick(SET_TIMES.headliner),
      curfew: engine.pick(["23:00", "23:30"]),
      capacity: venue.capacity,
      ticketPrice: currency === "DKK" ? price * 8 : price,
      currency,
      support: engine.unique(() => industry.bandName(), { count: engine.int(1, 2), maxAttempts: 100 }),
    };
  }

  /**
   * A setlist: an opener, singles spread out, at most one cover (never first or in the encore)
   * and a two-song encore. All titles are invented.
   */
  setlist(band?: string, options: { length?: number; genre?: string } = {}): Setlist {
    const engine = this.engine;
    const locale = this.locale();
    const industry = new IndustryModule(engine, locale);
    const name = band ?? industry.bandName();
    const genre = options.genre ?? engine.pickFrom(locale.band.genre);
    const length = Math.max(1, Math.min(30, Math.floor(options.length ?? 12)));
    const titles = engine.unique(() => inventTitle(engine, locale, genre), { count: length, maxAttempts: length * 100 });
    const encoreFrom = length >= 6 ? length - 1 : length + 1;
    const singles = new Set([2, Math.ceil(length / 2), encoreFrom - 1]);
    const free = titles.map((_, i) => i + 1).filter((n) => n > 1 && n < encoreFrom && !singles.has(n));
    const cover = free.length > 0 && engine.bool(0.6) ? engine.pick(free) : 0;
    const songs = titles.map((title, index) => {
      const number = index + 1;
      let role: SongRole = "song";
      if (number === 1) role = "opener";
      else if (number >= encoreFrom) role = "encore";
      else if (number === cover) role = "cover";
      else if (singles.has(number)) role = "single";
      return { number, title, role, originalBy: role === "cover" ? industry.bandName() : null };
    });
    return { band: name, songs };
  }
}

export interface SoundcheckLine {
  /** HH:MM */
  time: string;
  channel: number;
  source: string;
  note: string;
}

export interface SoundcheckLog {
  band: string;
  lines: SoundcheckLine[];
  /** The lines as one text, for notices. */
  text: string;
}

/** Line-by-line soundcheck notes. */
export class SoundcheckModule {
  private stream: () => Engine;

  constructor(
    parent: Engine,
    private locale: () => RockstarLocale,
  ) {
    this.stream = forkStream(parent, "soundcheck");
  }

  log(band?: string): SoundcheckLog {
    const engine = this.stream();
    const locale = this.locale();
    const name = band ?? new IndustryModule(engine, locale).bandName();
    let minutes = engine.pick([15, 16, 17]) * 60;
    const lines = gigWords[locale.code as LocaleCode].soundcheck.map(({ source, notes }, index) => {
      minutes += engine.int(4, 9);
      const time = `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
      return { time, channel: index + 1, source, note: engine.pick(notes) };
    });
    const text = lines.map((l) => `${l.time} ch ${l.channel} ${l.source}: ${l.note}`).join("\n");
    return { band: name, lines, text };
  }
}
