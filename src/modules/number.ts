import type { Engine } from "../core/engine.js";
import { forkStream } from "../core/fork-stream.js";

export interface NumberRange {
  min?: number;
  max?: number;
}

function bounds({ min = 0, max = 100 }: NumberRange): [number, number] {
  if (!Number.isFinite(min) || !Number.isFinite(max) || min > max) throw new Error(`Off beat: no number from ${min} to ${max}`);
  return [min, max];
}

/** Whole and decimal numbers; the module draws from its own stream. */
export class NumberModule {
  private stream: () => Engine;

  constructor(parent: Engine) {
    this.stream = forkStream(parent, "number");
  }

  private get engine(): Engine {
    return this.stream();
  }

  /** A whole number from min to max, both included. Default 0 to 100. */
  int(range: NumberRange = {}): number {
    const [min, max] = bounds(range);
    const [low, high] = [Math.ceil(min), Math.floor(max)];
    if (low > high) throw new Error(`Off beat: no whole number from ${min} to ${max}`);
    return this.engine.int(low, high);
  }

  /** A decimal number from min to max, rounded to fractionDigits. Default 0 to 100 with 2 decimals. */
  float(options: NumberRange & { fractionDigits?: number } = {}): number {
    const [min, max] = bounds(options);
    const value = Number((min + this.engine.next() * (max - min)).toFixed(options.fractionDigits ?? 2));
    return Math.min(max, Math.max(min, value));
  }
}
