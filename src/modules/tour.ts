import type { Engine } from "../core/engine.js";
import { forkStream } from "../core/fork-stream.js";
import type { LocaleCode, RockstarLocale } from "../core/types.js";
import { FERRIES, gigWords, ROUTES, type CrewRole, type Leg, type RouteCity } from "../locales/gig.js";
import { inventTitle } from "./catalog.js";
import { currencyOf, inventVenue, type Currency } from "./gig.js";
import { IndustryModule } from "./industry.js";
import { PersonModule } from "./person.js";
import { parseDate } from "./time.js";

export type TravelMode = "van" | "ferry" | "flight";

export interface TourDay {
  /** YYYY-MM-DD */
  date: string;
  type: "show" | "off";
  leg: Leg;
  city: string;
  country: string;
  /** Set on show days only. */
  venue: string | null;
  capacity: number | null;
  currency: Currency;
  /** How the party got here, when the city changed. */
  travel: { from: string; mode: TravelMode } | null;
}

export interface TourRun {
  name: string;
  band: string;
  legs: Leg[];
  days: TourDay[];
  showCount: number;
}

export interface TourOptions {
  band?: string;
  legs?: Leg[];
  /** Capped by the number of cities on the leg's route. */
  showsPerLeg?: number;
  /** YYYY-MM-DD; default 30 days after refDate. */
  from?: string;
}

export interface CrewMember {
  role: string;
  name: string;
}

export interface TourBudget {
  currency: "EUR";
  perDay: { van: number; fuel: number; rider: number; crew: number };
  days: number;
  showDays: number;
  flights: number;
  lines: { item: "van" | "fuel" | "rider" | "crew" | "flights"; amount: number }[];
  total: number;
}

const DAY = 86_400_000;
const FLIGHT_PER_LEG = 2800;

function travelMode(from: RouteCity, to: RouteCity, fromLeg: Leg, toLeg: Leg): TravelMode {
  if (fromLeg !== toLeg) return fromLeg === "US" || toLeg === "US" ? "flight" : "ferry";
  const crossing = FERRIES.some(([a, b]) => (a === from.city && b === to.city) || (a === to.city && b === from.city));
  return crossing ? "ferry" : "van";
}

/** Tours with logistics: routed legs, off days, crew and a simple budget. */
export class TourModule {
  private stream: () => Engine;

  constructor(
    parent: Engine,
    private locale: () => RockstarLocale,
    private refDate: Date,
  ) {
    this.stream = forkStream(parent, "tour");
  }

  private get engine(): Engine {
    return this.stream();
  }

  /**
   * One day per entry, without gaps. Each leg follows its route without doubling back, never
   * more than three shows in a row, and two days off between legs.
   */
  run(options: TourOptions = {}): TourRun {
    const engine = this.engine;
    const locale = this.locale();
    const band = options.band ?? new IndustryModule(engine, locale).bandName();
    const legs: Leg[] = options.legs ?? ["EU"];
    const start = options.from ?? new Date(this.refDate.getTime() + 30 * DAY).toISOString().slice(0, 10);
    let day = parseDate(start);
    const days: TourDay[] = [];
    let previous: { place: RouteCity; leg: Leg } | null = null;
    let inARow = 0;

    const push = (entry: Omit<TourDay, "date">) => {
      days.push({ date: new Date(day).toISOString().slice(0, 10), ...entry });
      day += DAY;
    };
    const offDay = () => {
      const { place, leg } = previous!;
      push({ type: "off", leg, ...place, venue: null, capacity: null, currency: currencyOf(place.country), travel: null });
      inARow = 0;
    };

    for (const leg of legs) {
      const route = ROUTES[leg];
      const shows = Math.max(1, Math.min(route.length, Math.floor(options.showsPerLeg ?? 6)));
      const first = engine.int(0, route.length - shows);
      if (previous) {
        offDay();
        offDay();
      }
      for (const place of route.slice(first, first + shows)) {
        if (inARow >= 3) offDay();
        const travel = previous
          ? { from: previous.place.city, mode: travelMode(previous.place, place, previous.leg, leg) }
          : null;
        const venue = inventVenue(engine, locale);
        push({ type: "show", leg, ...place, ...venue, currency: currencyOf(place.country), travel });
        previous = { place, leg };
        inARow++;
      }
    }

    return {
      name: `${inventTitle(engine, locale, engine.pickFrom(locale.band.genre))} Tour`,
      band,
      legs: [...legs],
      days,
      showCount: days.filter((d) => d.type === "show").length,
    };
  }

  /** The five people every small tour needs. */
  crew(): CrewMember[] {
    const engine = this.engine;
    const locale = this.locale();
    const person = new PersonModule(engine, locale);
    const roles = gigWords[locale.code as LocaleCode].crew;
    const names = engine.unique(() => person.fullName(), { count: 5, maxAttempts: 500 });
    return (Object.keys(roles) as CrewRole[]).map((key, index) => ({ role: roles[key], name: names[index]! }));
  }

  /** Round per-day costs for finance demos. Invented numbers in EUR, not a quote. */
  budget(run: TourRun = this.run()): TourBudget {
    const engine = this.engine;
    const perDay = {
      van: engine.int(9, 16) * 10,
      fuel: engine.int(8, 18) * 10,
      rider: engine.int(4, 12) * 10,
      crew: engine.int(70, 120) * 10,
    };
    const showDays = run.days.filter((d) => d.type === "show").length;
    const drivingDays = run.days.filter((d) => d.travel?.mode === "van" || d.travel?.mode === "ferry").length;
    const flights = run.days.filter((d) => d.travel?.mode === "flight").length;
    const lines: TourBudget["lines"] = [
      { item: "van", amount: perDay.van * run.days.length },
      { item: "fuel", amount: perDay.fuel * drivingDays },
      { item: "rider", amount: perDay.rider * showDays },
      { item: "crew", amount: perDay.crew * run.days.length },
      { item: "flights", amount: FLIGHT_PER_LEG * flights },
    ];
    const total = lines.reduce((sum, line) => sum + line.amount, 0);
    return { currency: "EUR", perDay, days: run.days.length, showDays, flights, lines, total };
  }
}
