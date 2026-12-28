import type { Engine } from "../core/engine.js";
import { forkStream } from "../core/fork-stream.js";
import { wholeNumber } from "./range.js";

const DAY = 86_400_000;
const YEAR = 365 * DAY;

function parse(value: Date | string): number {
  const time = new Date(value).getTime();
  if (Number.isNaN(time)) throw new Error(`Off beat: "${String(value)}" is not a date`);
  return time;
}

function within(engine: Engine, from: number, to: number): string {
  if (from > to) throw new Error("Off beat: the range ends before it starts");
  return new Date(engine.int(from, to)).toISOString();
}

/** Plain dates for any app, counted from `refDate`, never the clock. Music dates live in `time`. */
export class DateModule {
  private stream: () => Engine;

  constructor(
    parent: Engine,
    private refDate: Date,
  ) {
    this.stream = forkStream(parent, "date");
  }

  private get engine(): Engine {
    return this.stream();
  }

  /** An ISO timestamp in the range, both ends included. */
  between(range: { from: Date | string; to: Date | string }): string {
    return within(this.engine, parse(range.from), parse(range.to));
  }

  /** Before refDate, at most `years` back. */
  past(options: { years?: number } = {}): string {
    const now = this.refDate.getTime();
    return within(this.engine, now - wholeNumber(options.years ?? 1, "years", 1) * YEAR, now - 1);
  }

  /** After refDate, at most `years` ahead. */
  future(options: { years?: number } = {}): string {
    const now = this.refDate.getTime();
    return within(this.engine, now + 1, now + wholeNumber(options.years ?? 1, "years", 1) * YEAR);
  }

  /** Before refDate, at most `days` back. */
  recent(options: { days?: number } = {}): string {
    const now = this.refDate.getTime();
    return within(this.engine, now - wholeNumber(options.days ?? 7, "days", 1) * DAY, now - 1);
  }

  /** After refDate, at most `days` ahead. */
  soon(options: { days?: number } = {}): string {
    const now = this.refDate.getTime();
    return within(this.engine, now + 1, now + wholeNumber(options.days ?? 7, "days", 1) * DAY);
  }

  /** A birth date (YYYY-MM-DD) for someone aged min to max on refDate. Default 18 to 80. */
  birthdate(ages: { min?: number; max?: number } = {}): string {
    const min = wholeNumber(ages.min ?? 18, "min");
    const max = wholeNumber(ages.max ?? Math.max(80, min), "max", min);
    const year = this.refDate.getUTCFullYear();
    const sameDay = (age: number) => Date.UTC(year - age, this.refDate.getUTCMonth(), this.refDate.getUTCDate());
    return within(this.engine, sameDay(max + 1) + DAY, sameDay(min)).slice(0, 10);
  }
}
