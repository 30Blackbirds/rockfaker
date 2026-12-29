import type { Engine } from "../core/engine.js";
import { forkStream } from "../core/fork-stream.js";
import { slugify } from "../core/text.js";
import type { LocaleCode, RockstarLocale } from "../core/types.js";
import { eventWords, type EventType } from "../locales/events.js";

export type { EventType };

export const EVENT_TYPES: EventType[] = ["rehearsal", "concert", "meeting", "workshop", "party"];

export type EventStatus = "confirmed" | "tentative" | "cancelled";

export type EventResponse = "accepted" | "declined" | "tentative" | "pending";

export interface EventPerson {
  name: string;
  /** Under example.test. */
  email: string;
}

export interface EventAttendee extends EventPerson {
  response: EventResponse;
}

/** Named so it does not clash with the DOM's `Event`. */
export interface CalendarEvent {
  id: string;
  type: EventType;
  title: string;
  description: string;
  location: string;
  /** ISO 8601 (UTC), within the 90 days after `refDate`. */
  startsAt: string;
  endsAt: string;
  status: EventStatus;
  organizer: EventPerson;
  attendees: EventAttendee[];
  /** Never lower than the number of attendees. */
  capacity: number;
}

/** When each kind of event starts (UTC hour) and how long it can last. */
const TIMING: Record<EventType, { from: number; to: number; minutes: number[] }> = {
  rehearsal: { from: 16, to: 20, minutes: [120, 180] },
  concert: { from: 18, to: 21, minutes: [90, 120, 150] },
  meeting: { from: 8, to: 15, minutes: [30, 45, 60] },
  workshop: { from: 9, to: 13, minutes: [120, 180, 240] },
  party: { from: 17, to: 20, minutes: [240, 300] },
};

/**
 * Calendar and booking events for any app: rehearsals, concerts, meetings, workshops and parties.
 * The module draws from its own stream.
 */
export class EventsModule {
  private stream: () => Engine;

  constructor(
    parent: Engine,
    private locale: () => RockstarLocale,
    private refDate: Date,
  ) {
    this.stream = forkStream(parent, "events");
  }

  private get engine(): Engine {
    return this.stream();
  }

  /** One upcoming event. */
  event(options: { type?: EventType } = {}): CalendarEvent {
    const engine = this.engine;
    const locale = this.locale();
    if (options.type !== undefined && !EVENT_TYPES.includes(options.type)) {
      throw new Error(`Off beat: unknown event type "${options.type}"`);
    }
    const type = options.type ?? engine.pick(EVENT_TYPES);
    const words = eventWords[locale.code as LocaleCode];
    const { title, description } = engine.pick(words.types[type]);
    const timing = TIMING[type];
    const day = new Date(this.refDate);
    day.setUTCDate(day.getUTCDate() + engine.int(1, 90));
    day.setUTCHours(engine.int(timing.from, timing.to), engine.pick([0, 30]), 0, 0);
    const end = new Date(day.getTime() + engine.pick(timing.minutes) * 60_000);
    const [organizer, ...invited] = engine.unique(() => inventPerson(engine, locale), {
      count: engine.int(3, 9),
      maxAttempts: 100,
      key: (p) => p.email,
    });
    const attendees = invited.map((person) => ({
      ...person,
      response: engine.weightedPick<EventResponse>([
        { value: "accepted", weight: 6 },
        { value: "pending", weight: 2 },
        { value: "tentative", weight: 1 },
        { value: "declined", weight: 1 },
      ]),
    }));
    return {
      id: `evt-${engine.pattern("######")}`,
      type,
      title,
      description,
      location: engine.pick(words.locations),
      startsAt: day.toISOString(),
      endsAt: end.toISOString(),
      status: engine.weightedPick<EventStatus>([
        { value: "confirmed", weight: 8 },
        { value: "tentative", weight: 2 },
        { value: "cancelled", weight: 1 },
      ]),
      organizer,
      attendees,
      capacity: attendees.length + engine.int(0, 40),
    };
  }

  /** A list of events with unique ids, soonest first. */
  events(count = 10, options: { type?: EventType } = {}): CalendarEvent[] {
    return this.engine
      .unique(() => this.event(options), { count, maxAttempts: count * 10, key: (e) => e.id })
      .sort((a, b) => a.startsAt.localeCompare(b.startsAt));
  }

  /** An event title. */
  title(options: { type?: EventType } = {}): string {
    if (options.type !== undefined && !EVENT_TYPES.includes(options.type)) {
      throw new Error(`Off beat: unknown event type "${options.type}"`);
    }
    const type = options.type ?? this.engine.pick(EVENT_TYPES);
    return this.engine.pick(eventWords[this.locale().code as LocaleCode].types[type]).title;
  }

  /** A room or hall. */
  location(): string {
    return this.engine.pick(eventWords[this.locale().code as LocaleCode].locations);
  }
}

function inventPerson(engine: Engine, locale: RockstarLocale): EventPerson {
  const name = `${engine.pickFrom(locale.person.firstName)} ${engine.pickFrom(locale.person.lastName)}`;
  return { name, email: `${slugify(name).replace(/-/g, ".") || "roadie"}@example.test` };
}
