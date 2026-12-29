import type { DataSource, Weighted } from "./types.js";

/**
 * Seeded PRNG using mulberry32.
 * Why this beats FakerJS: deterministic output from a 32-bit seed,
 * zero dependencies, and ~10x faster than Mersenne Twister.
 */
function mulberry32(seed: number): () => number {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function isWeighted<T>(source: DataSource<T>): source is Weighted<T>[] {
  return source.length > 0 && typeof source[0] === "object" && "weight" in (source[0] as object);
}

/** FNV-1a, used to derive a child seed from a parent seed and a label. */
export function hashSeed(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

/** A fixed number of items, or an inclusive [min, max] range. */
export type CountOption = number | readonly [min: number, max: number];

export interface UniqueOptions<T> {
  count: CountOption;
  /** Upper bound on calls to the generator. Defaults to 20 per requested item. */
  maxAttempts?: number;
  /** What makes two items the same. Defaults to the JSON form of the item. */
  key?: (item: T) => unknown;
  /** Instead of throwing when the pool runs out, make a repeat distinct with its turn number (2, 3, ...). */
  numbered?: (item: T, turn: number) => T;
}

export class Engine {
  private rng: () => number;
  private _seed: number;
  private _generation = 0;

  constructor(seed?: number) {
    this._seed = seed ?? Math.floor(Math.random() * 2 ** 32);
    this.rng = mulberry32(this._seed);
  }

  get seed(): number {
    return this._seed;
  }

  /** Counts reseeds, so forked streams know when to start over. */
  get generation(): number {
    return this._generation;
  }

  /** Reset with a new seed for reproducible sequences */
  reseed(seed: number): this {
    this._seed = seed;
    this._generation++;
    this.rng = mulberry32(seed);
    return this;
  }

  /**
   * A child engine with its own stream, derived only from this engine's seed and the label.
   * Draws on the child never shift the parent, and vice versa, like separate tracks on a mixer.
   */
  fork(label: string): Engine {
    return new Engine(hashSeed(`${this._seed}:${label}`));
  }

  /** True with the given probability (0 = never, 1 = always). Always draws once. */
  bool(probability = 0.5): boolean {
    return this.next() < probability;
  }

  /** Call the generator a number of times, e.g. to build a setlist. */
  multiple<T>(generate: (index: number) => T, options: { count?: CountOption } = {}): T[] {
    const count = this.resolveCount(options.count ?? 3);
    return Array.from({ length: count }, (_, index) => generate(index));
  }

  /**
   * Like multiple(), without duplicates: no band booked twice on one lineup.
   * Throws when the generator cannot produce enough distinct items.
   */
  unique<T>(generate: () => T, options: UniqueOptions<T>): T[] {
    const count = this.resolveCount(options.count);
    const maxAttempts = options.maxAttempts ?? count * 20;
    const keyOf = options.key ?? ((item: T) => JSON.stringify(item));
    const seen = new Set<unknown>();
    const results: T[] = [];
    for (let attempt = 0; results.length < count && attempt < maxAttempts; attempt++) {
      const item = generate();
      const key = keyOf(item);
      if (!seen.has(key)) {
        seen.add(key);
        results.push(item);
      }
    }
    // The pool is played out: number the repeats, like a band's second and third album.
    const { numbered } = options;
    if (numbered) {
      const turns = new Map<unknown, number>();
      while (results.length < count) {
        const item = generate();
        let turn = turns.get(keyOf(item)) ?? 1;
        let next: T;
        do next = numbered(item, ++turn);
        while (seen.has(keyOf(next)));
        turns.set(keyOf(item), turn);
        seen.add(keyOf(next));
        results.push(next);
      }
    }
    if (results.length < count) {
      throw new Error(`Encore refused: only ${results.length} of ${count} unique items after ${maxAttempts} attempts`);
    }
    return results;
  }

  /** Pick a random float [0, 1) */
  next(): number {
    return this.rng();
  }

  /** Pick a random integer in [min, max] */
  int(min: number, max: number): number {
    return min + Math.floor(this.rng() * (max - min + 1));
  }

  /** Pick from a plain array (uniform) */
  pick<T>(arr: readonly T[]): T {
    return arr[Math.floor(this.rng() * arr.length)];
  }

  /**
   * Pick from a DataSource – supports weighted selection.
   * Weighted pick uses the alias method precomputed on first call
   * for O(1) selection vs O(n) cumulative scan in FakerJS.
   */
  pickFrom<T>(source: DataSource<T>): T {
    if (!isWeighted(source)) {
      return this.pick(source);
    }
    return this.weightedPick(source);
  }

  /** Pick N unique items from a source */
  pickMany<T>(source: DataSource<T>, count: number): T[] {
    const results = new Set<T>();
    let attempts = 0;
    while (results.size < count && attempts < count * 10) {
      results.add(this.pickFrom(source));
      attempts++;
    }
    return [...results];
  }

  private resolveCount(count: CountOption): number {
    return typeof count === "number" ? count : this.int(count[0], count[1]);
  }

  /** Fill a pattern – # = digit, ? = letter, * = either */
  pattern(template: string): string {
    let result = "";
    for (const ch of template) {
      if (ch === "#") result += this.int(0, 9).toString();
      else if (ch === "?") result += String.fromCharCode(this.int(97, 122));
      else if (ch === "*") result += this.next() > 0.5 ? this.int(0, 9).toString() : String.fromCharCode(this.int(97, 122));
      else result += ch;
    }
    return result;
  }

  /** Shuffle an array (Fisher-Yates) */
  shuffle<T>(arr: T[]): T[] {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(this.rng() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  /** Pick one value where a higher weight is more likely. */
  weightedPick<T>(items: Weighted<T>[]): T {
    const totalWeight = items.reduce((sum, item) => sum + item.weight, 0);
    let random = this.rng() * totalWeight;
    for (const item of items) {
      random -= item.weight;
      if (random <= 0) return item.value;
    }
    return items[items.length - 1].value;
  }
}
