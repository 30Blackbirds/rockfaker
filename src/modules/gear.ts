import type { Engine } from "../core/engine.js";
import { forkStream } from "../core/fork-stream.js";
import type { LocaleCode, RockstarLocale } from "../core/types.js";
import {
  gearModels,
  gearWords,
  PEDAL_ORDER,
  pedalModels,
  type GearWords,
  type PedalSlot,
  type RealProduct,
} from "../locales/gear.js";
import { IndustryModule } from "./industry.js";

export interface Tuning {
  name: string;
  /** Guitar strings from lowest to highest. */
  notes: string[];
}

export interface GearItem {
  /** The real maker. */
  brandFamily: string;
  model: string;
  /** A category such as "semi-hollow" or "tube combo". */
  type: string;
  year: number;
}

export interface GearInstrument extends GearItem {
  tuning: Tuning;
}

export interface GearAmp extends GearItem {
  watts: number;
}

export interface GearDrumKit extends GearItem {
  pieces: number;
  cymbals: number;
}

export interface GearSynth extends GearItem {
  keys: number;
}

export interface GearPedal {
  slot: PedalSlot;
  brandFamily: string;
  model: string;
  year: number;
}

export type RoomSize = "small" | "medium" | "large";

export interface RehearsalRoomKit {
  size: RoomSize;
  paChannels: number;
  guitarAmps: GearAmp[];
  bassAmp: GearAmp;
  drumKit: GearDrumKit;
  vocalMics: number;
  extras: string[];
}

export interface Rider {
  artist: string;
  items: string[];
  note: string;
}

export interface FaultReport {
  item: string;
  issue: string;
  severity: "minor" | "major" | "show-stopper";
  text: string;
}

const TUNINGS: Record<string, string[]> = {
  "E standard": ["E", "A", "D", "G", "B", "E"],
  "Eb standard": ["Eb", "Ab", "Db", "Gb", "Bb", "Eb"],
  "D standard": ["D", "G", "C", "F", "A", "D"],
  "Drop D": ["D", "A", "D", "G", "B", "E"],
  "Drop C": ["C", "G", "C", "F", "A", "D"],
  "Drop A#": ["A#", "F", "A#", "D#", "G", "C"],
  "Open G": ["D", "G", "D", "G", "B", "D"],
};

type TuningWeights = { value: string; weight: number }[];
const HEAVY_TUNINGS: TuningWeights = [
  { value: "Drop C", weight: 3 },
  { value: "D standard", weight: 3 },
  { value: "Drop D", weight: 2 },
  { value: "Drop A#", weight: 2 },
];
const SLUDGE_TUNINGS: TuningWeights = [
  { value: "Drop D", weight: 3 },
  { value: "D standard", weight: 3 },
  { value: "Eb standard", weight: 2 },
  { value: "E standard", weight: 1 },
];
const BLUES_TUNINGS: TuningWeights = [
  { value: "E standard", weight: 6 },
  { value: "Open G", weight: 2 },
  { value: "Eb standard", weight: 2 },
];
const PLAIN_TUNINGS: TuningWeights = [
  { value: "E standard", weight: 8 },
  { value: "Eb standard", weight: 1 },
  { value: "Drop D", weight: 1 },
];

function tuningsFor(genre: string): TuningWeights {
  const name = genre.toLowerCase();
  if (name.includes("metal")) return HEAVY_TUNINGS;
  if (name === "grunge" || name.includes("stoner")) return SLUDGE_TUNINGS;
  if (name.includes("blues")) return BLUES_TUNINGS;
  return PLAIN_TUNINGS;
}

const ROOMS: Record<RoomSize, { pa: number; guitarAmps: number; watts: number; pieces: number; mics: number }> = {
  small: { pa: 6, guitarAmps: 1, watts: 30, pieces: 4, mics: 2 },
  medium: { pa: 12, guitarAmps: 2, watts: 50, pieces: 5, mics: 3 },
  large: { pa: 16, guitarAmps: 2, watts: 100, pieces: 7, mics: 4 },
};

/**
 * What stands in a rehearsal room or on a stage. Makers and models are real products; years,
 * faults and riders are made up. Drawn from the module's own stream.
 */
export class GearModule {
  private stream: () => Engine;

  constructor(
    parent: Engine,
    private locale: () => RockstarLocale,
    private refDate: Date,
  ) {
    this.stream = forkStream(parent, "gear");
  }

  private get engine(): Engine {
    return this.stream();
  }

  private get words(): GearWords {
    return gearWords[this.locale().code as LocaleCode];
  }

  private year(since: number): number {
    const last = this.refDate.getUTCFullYear();
    return this.engine.int(Math.min(since, last), last);
  }

  private item(products: RealProduct[], types: string[]): GearItem & { product: RealProduct } {
    const product = this.engine.pick(products);
    return {
      brandFamily: product.brand,
      model: product.model,
      type: types[product.type ?? 0]!,
      year: this.year(product.since),
      product,
    };
  }

  /** A tuning weighted by genre: metal tunes low, classic rock stays in E. */
  tuning(genre: string = this.engine.pickFrom(this.locale().band.genre)): Tuning {
    const name = this.engine.weightedPick(tuningsFor(genre));
    return { name, notes: [...TUNINGS[name]!] };
  }

  guitar(options: { genre?: string } = {}): GearInstrument {
    const { product: _, ...item } = this.item(gearModels.guitar, this.words.guitarTypes);
    return { ...item, tuning: this.tuning(options.genre) };
  }

  /** A bass; `tuning` names the tuning of the band's guitars. */
  bass(options: { genre?: string } = {}): GearInstrument {
    const { product: _, ...item } = this.item(gearModels.bass, this.words.bassTypes);
    return { ...item, tuning: this.tuning(options.genre) };
  }

  drumKit(options: { pieces?: number } = {}): GearDrumKit {
    const engine = this.engine;
    const { product: _, ...item } = this.item(gearModels.drumKit, this.words.drumShells);
    const pieces = options.pieces ?? engine.pick([4, 5, 5, 7]);
    return { ...item, pieces, cymbals: pieces - 2 + engine.int(0, 2) };
  }

  /** With `watts`, the real amp closest to that power. */
  amp(options: { for?: "guitar" | "bass"; watts?: number } = {}): GearAmp {
    const bass = options.for === "bass";
    let models = bass ? gearModels.bassAmp : gearModels.guitarAmp;
    if (options.watts !== undefined) {
      const distance = (p: RealProduct) => Math.abs(p.watts! - options.watts!);
      const best = Math.min(...models.map(distance));
      models = models.filter((p) => distance(p) === best);
    }
    const { product, ...item } = this.item(models, bass ? this.words.bassAmpTypes : this.words.guitarAmpTypes);
    return { ...item, watts: product.watts! };
  }

  synth(): GearSynth {
    const { product, ...item } = this.item(gearModels.synth, this.words.synthTypes);
    return { ...item, keys: product.keys! };
  }

  pedal(slot: PedalSlot = this.engine.pick(PEDAL_ORDER)): GearPedal {
    const product = this.engine.pick(pedalModels[slot]);
    return { slot, brandFamily: product.brand, model: product.model, year: this.year(product.since) };
  }

  /** An ordered chain of 1 to 7 pedals: the tuner first, then a drive, then the rest in signal order. */
  pedalboard(count: number = this.engine.int(3, PEDAL_ORDER.length)): GearPedal[] {
    const size = Math.max(1, Math.min(PEDAL_ORDER.length, Math.floor(count)));
    const fixed: PedalSlot[] = (["tuner", "drive"] as const).slice(0, size);
    const others = PEDAL_ORDER.filter((slot) => !fixed.includes(slot));
    const chosen = new Set([...fixed, ...this.engine.shuffle(others).slice(0, size - fixed.length)]);
    return PEDAL_ORDER.filter((slot) => chosen.has(slot)).map((slot) => this.pedal(slot));
  }

  /** Backline and PA of a rehearsal room, sized for the room. */
  rehearsalRoomKit(options: { size?: RoomSize } = {}): RehearsalRoomKit {
    const engine = this.engine;
    const size = options.size ?? engine.pick(["small", "medium", "large"] as const);
    const room = ROOMS[size];
    return {
      size,
      paChannels: room.pa,
      guitarAmps: Array.from({ length: room.guitarAmps }, () => this.amp({ watts: room.watts })),
      bassAmp: this.amp({ for: "bass", watts: room.watts * 3 }),
      drumKit: this.drumKit({ pieces: room.pieces }),
      vocalMics: room.mics,
      extras: engine.shuffle(this.words.extras).slice(0, 2),
    };
  }

  /** A clearly fictional backstage rider. */
  rider(artist?: string): Rider {
    const engine = this.engine;
    const name = artist ?? new IndustryModule(engine, this.locale()).bandName();
    const items = engine.shuffle(this.words.riderItems).slice(0, 4);
    return { artist: name, items: [...items, engine.pick(this.words.riderJokes)], note: this.words.riderNote };
  }

  /** Something broke in the rehearsal room. The issue always fits the item. */
  faultReport(): FaultReport {
    const engine = this.engine;
    const { item, issues } = engine.pick(this.words.faults);
    const issue = engine.pick(issues);
    const severity = engine.weightedPick([
      { value: "minor", weight: 6 },
      { value: "major", weight: 3 },
      { value: "show-stopper", weight: 1 },
    ] as const);
    return { item, issue, severity, text: `${item[0]!.toUpperCase()}${item.slice(1)}: ${issue}` };
  }
}
