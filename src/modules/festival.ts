import type { Engine } from "../core/engine.js";
import { forkStream } from "../core/fork-stream.js";
import type { RockstarLocale } from "../core/types.js";
import {
  ARTIST_GENRES,
  artistsByGenre,
  festivals,
  type ArtistGenre,
  type FestivalEntry,
} from "../locales/music-world.js";
import { IndustryModule } from "./industry.js";

export type FestivalBilling = "headliner" | "main" | "afternoon" | "opener";

export interface LineupSlot {
  billing: FestivalBilling;
  time: string;
  artist: string;
}

export interface FestivalLineup {
  festival: string;
  /** True when the festival itself is invented, and then so are the acts. */
  invented: boolean;
  /** Always true: no lineup here was ever announced by anyone. */
  fictional: true;
  days: { day: number; slots: LineupSlot[] }[];
}

/** Headliner first. */
const SLOTS: { billing: FestivalBilling; time: string }[] = [
  { billing: "headliner", time: "23:00" },
  { billing: "main", time: "21:00" },
  { billing: "afternoon", time: "17:00" },
  { billing: "opener", time: "14:00" },
];

const ACTIVE = festivals.filter((f) => f.kind === "festival" && !f.defunct);

function artistGenre(festival: FestivalEntry): ArtistGenre {
  if (/metal|doom|stoner/.test(festival.genre)) return "metal";
  if (festival.genre === "jazz") return "jazz";
  if (festival.genre === "folk") return "blues";
  return festival.genre === "rock" ? "rock" : "post-punk";
}

/** Made-up festival programmes. */
export class FestivalModule {
  private stream: () => Engine;

  constructor(
    parent: Engine,
    private locale: () => RockstarLocale,
  ) {
    this.stream = forkStream(parent, "festival");
  }

  /**
   * A fictional lineup. A festival known to `world` gets real artists, mostly from its genre; any
   * other name is treated as invented and gets invented acts.
   */
  lineup(festival?: string, options: { days?: number } = {}): FestivalLineup {
    const engine = this.stream();
    const name = festival ?? engine.pick(ACTIVE).name;
    const known = festivals.find((f) => f.name === name);
    const dayCount = Math.max(1, Math.min(8, Math.floor(options.days ?? 3)));
    const industry = new IndustryModule(engine, this.locale());
    const others = ARTIST_GENRES.flatMap((g) => artistsByGenre[g]);
    const act = () => {
      if (!known) return industry.bandName();
      return engine.pick(engine.bool(0.8) ? artistsByGenre[artistGenre(known)] : others);
    };
    const count = dayCount * SLOTS.length;
    const acts = engine.unique(act, { count, maxAttempts: count * 100 });
    return {
      festival: name,
      invented: !known,
      fictional: true,
      days: Array.from({ length: dayCount }, (_, day) => ({
        day: day + 1,
        slots: SLOTS.map((slot, i) => ({ ...slot, artist: acts[day * SLOTS.length + i]! })),
      })),
    };
  }
}
