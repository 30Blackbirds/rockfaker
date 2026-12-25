import type { Engine } from "../core/engine.js";
import { forkStream } from "../core/fork-stream.js";
import { allEras, genreEras } from "../locales/eras.js";

export type Weekday = "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday" | "sunday";

/** A calendar date (no clock, no time zone) with its helpers. */
export interface MusicDate {
  /** YYYY-MM-DD */
  date: string;
  year: number;
  weekday: Weekday;
}

export interface GenreEra {
  genre: string;
  from: number;
  to: number;
}

export type SetKind = "doors" | "support" | "headliner";

export type FestivalName = "Copenhell" | "Glastonbury" | "Hellfest" | "Roskilde Festival" | "Wacken Open Air";

export interface FestivalWeekend {
  festival: FestivalName;
  start: MusicDate;
  end: MusicDate;
  /** Always true: the dates follow the festival's usual slot, not its announced programme. */
  approximate: true;
}

export interface RehearsalSlot extends MusicDate {
  /** Local wall-clock time, HH:MM, in `timeZone`. */
  start: string;
  end: string;
  timeZone: string;
}

const DAY = 86_400_000;
const WEEKDAYS: Weekday[] = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];

export const SET_TIMES: Record<SetKind, string[]> = {
  doors: ["18:00", "19:00", "19:30"],
  support: ["20:00", "20:15", "20:30"],
  headliner: ["21:00", "21:30", "22:00"],
};

/** Typical slot: the n-th Saturday of a month, with the festival starting some days before. */
const FESTIVALS: Record<FestivalName, { month: number; saturday: number; days: number }> = {
  Copenhell: { month: 6, saturday: 3, days: 4 },
  Glastonbury: { month: 6, saturday: 4, days: 5 },
  Hellfest: { month: 6, saturday: 3, days: 4 },
  "Roskilde Festival": { month: 7, saturday: 1, days: 8 },
  "Wacken Open Air": { month: 8, saturday: 1, days: 4 },
};

/** Weekly rehearsal grid: weekday evenings are popular, Sunday afternoons too. Day 0 is Monday. */
const REHEARSAL_GRID = [
  ...[0, 1, 2, 3].flatMap((day) => [
    { value: { day, start: "17:00", end: "20:00" }, weight: 3 },
    { value: { day, start: "20:00", end: "23:00" }, weight: 4 },
  ]),
  { value: { day: 4, start: "16:00", end: "19:00" }, weight: 2 },
  { value: { day: 5, start: "12:00", end: "16:00" }, weight: 2 },
  { value: { day: 6, start: "13:00", end: "17:00" }, weight: 5 },
];

const UNIT_MS = { minute: 60_000, hour: 3_600_000, day: DAY, week: 7 * DAY } as const;

function toMusicDate(ms: number): MusicDate {
  const date = new Date(ms);
  return { date: date.toISOString().slice(0, 10), year: date.getUTCFullYear(), weekday: WEEKDAYS[date.getUTCDay()]! };
}

export function musicDate(value: string): MusicDate {
  return toMusicDate(parseDate(value));
}

export function parseDate(value: string): number {
  const ms = Date.parse(`${value}T00:00:00.000Z`);
  if (Number.isNaN(ms) || toMusicDate(ms).date !== value) throw new Error(`Off beat: "${value}" is not a date`);
  return ms;
}

/** A random Friday in [first, last] (UTC midnight timestamps), or null if there is none. */
export function fridayBetween(engine: Engine, first: number, last: number): MusicDate | null {
  const start = first + ((5 - new Date(first).getUTCDay() + 7) % 7) * DAY;
  if (start > last) return null;
  return toMusicDate(start + engine.int(0, Math.floor((last - start) / (7 * DAY))) * 7 * DAY);
}

/** Calendar months, clamped so "1 month ago" from 31 March lands on the last day of February. */
function addMonths(from: Date, months: number): Date {
  const result = new Date(from);
  result.setUTCDate(1);
  result.setUTCMonth(result.getUTCMonth() + months);
  const lastDay = new Date(Date.UTC(result.getUTCFullYear(), result.getUTCMonth() + 1, 0)).getUTCDate();
  result.setUTCDate(Math.min(from.getUTCDate(), lastDay));
  return result;
}

/**
 * Dates that mean something in a music career. Everything is counted from `refDate`, never the
 * clock, and draws from its own stream so it cannot shift other modules' seeded output.
 */
export class TimeModule {
  private stream: () => Engine;

  constructor(
    parent: Engine,
    private refDate: Date,
  ) {
    this.stream = forkStream(parent, "time");
  }

  private get engine(): Engine {
    return this.stream();
  }

  /** The active period of a genre, e.g. grunge 1988-1998. */
  eraOf(genre: string = this.engine.pick(Object.keys(genreEras))): GenreEra {
    const key = genre.toLowerCase();
    if (!Object.hasOwn(allEras, key)) throw new Error(`Off beat: no era for genre "${genre}"`);
    const [from, to] = allEras[key]!;
    return { genre, from, to };
  }

  /**
   * A Friday release date, never after `refDate`. An album's year wins over its genre's era;
   * a year or era without any Friday on or before `refDate` throws.
   */
  releaseDate(album: string | { genre?: string; year?: number } = {}): MusicDate {
    const { genre, year } = typeof album === "string" ? { genre: album, year: undefined } : album;
    const era = year === undefined ? this.eraOf(genre) : { from: year, to: year };
    const last = Math.min(Date.UTC(era.to, 11, 31), this.refDate.getTime());
    const friday = fridayBetween(this.engine, Date.UTC(era.from, 0, 1), last);
    if (!friday) throw new Error(`Too early: no release Friday from ${era.from} before refDate`);
    return friday;
  }

  /**
   * An ordered run of show dates. Never more than three nights in a row, the odd travel day,
   * and Monday or Tuesday are often skipped. Starts around `from` (default 30 days after refDate).
   */
  tourDates(count = 8, options: { from?: string } = {}): MusicDate[] {
    let day = options.from ? parseDate(options.from) : Date.parse(toMusicDate(this.refDate.getTime() + 30 * DAY).date);
    const shows: MusicDate[] = [];
    let inARow = 0;
    while (shows.length < count) {
      const weekday = new Date(day).getUTCDay();
      const quietNight = weekday === 1 || weekday === 2;
      const weekend = weekday === 5 || weekday === 6;
      const play = inARow < 3 && this.engine.bool(weekend ? 0.95 : quietNight ? 0.35 : 0.75);
      if (play) {
        shows.push(toMusicDate(day));
        inARow++;
      } else {
        inARow = 0;
      }
      day += DAY;
    }
    return shows;
  }

  /** Local set time (HH:MM) at the venue. */
  setTime(kind: SetKind = "headliner"): string {
    return this.engine.pick(SET_TIMES[kind]);
  }

  /** The festival's weekend in its usual slot; approximate by design. */
  festivalWeekend(
    year: number = this.refDate.getUTCFullYear(),
    festival: FestivalName = this.engine.pick(Object.keys(FESTIVALS) as FestivalName[]),
  ): FestivalWeekend {
    const { month, saturday, days } = FESTIVALS[festival];
    const monthStart = Date.UTC(year, month - 1, 1);
    const firstSaturday = (6 - new Date(monthStart).getUTCDay() + 7) % 7;
    const end = monthStart + (firstSaturday + (saturday - 1) * 7) * DAY;
    return { festival, start: toMusicDate(end - (days - 1) * DAY), end: toMusicDate(end), approximate: true };
  }

  /** Distinct rehearsal slots in the week (Monday to Sunday) that contains `week`. */
  rehearsalSlots(week?: string, options: { count?: number; timeZone?: string } = {}): RehearsalSlot[] {
    const anchor = week ? parseDate(week) : Date.parse(toMusicDate(this.refDate.getTime()).date);
    const monday = anchor - ((new Date(anchor).getUTCDay() + 6) % 7) * DAY;
    const count = Math.min(options.count ?? 3, REHEARSAL_GRID.length);
    const timeZone = options.timeZone ?? "Europe/Copenhagen";
    return this.engine
      .unique(() => this.engine.weightedPick(REHEARSAL_GRID), { count, maxAttempts: 10_000 })
      .sort((a, b) => a.day - b.day || a.start.localeCompare(b.start))
      .map(({ day, start, end }) => ({ ...toMusicDate(monday + day * DAY), start, end, timeZone }));
  }

  /** ISO timestamp for texts such as "3 weeks ago", "in 2 months" or "yesterday". */
  relative(text: string = "yesterday"): string {
    const phrase = text.trim().toLowerCase();
    const normalized = phrase === "yesterday" ? "1 day ago" : phrase === "tomorrow" ? "in 1 day" : phrase;
    const match = /^(in )?(\d+) (minute|hour|day|week|month|year)s?( ago)?$/.exec(normalized);
    if (!match || Boolean(match[1]) === Boolean(match[4])) throw new Error(`Off beat: cannot read "${text}"`);
    const amount = Number(match[2]) * (match[4] ? -1 : 1);
    const unit = match[3] as keyof typeof UNIT_MS | "month" | "year";
    if (unit === "month" || unit === "year") {
      return addMonths(this.refDate, amount * (unit === "year" ? 12 : 1)).toISOString();
    }
    return new Date(this.refDate.getTime() + amount * UNIT_MS[unit]).toISOString();
  }
}
