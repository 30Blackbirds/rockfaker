import type { Engine } from "../core/engine.js";
import { forkStream } from "../core/fork-stream.js";
import { wholeNumber } from "./range.js";

const HEX = "0123456789abcdef";
const ALPHANUMERIC = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

function draw(engine: Engine, alphabet: string, length: number): string {
  return Array.from({ length }, () => alphabet[engine.int(0, alphabet.length - 1)]).join("");
}

/** Identifiers and codes; the module draws from its own stream. */
export class StringModule {
  private stream: () => Engine;

  constructor(parent: Engine) {
    this.stream = forkStream(parent, "string");
  }

  private get engine(): Engine {
    return this.stream();
  }

  /** A version 4 UUID. Seeded, so never use it as a secret. */
  uuid(): string {
    const hex = draw(this.engine, HEX, 30);
    const variant = HEX[this.engine.int(8, 11)];
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-4${hex.slice(12, 15)}-${variant}${hex.slice(15, 18)}-${hex.slice(18)}`;
  }

  /** Letters and digits. */
  alphanumeric(length = 8): string {
    return draw(this.engine, ALPHANUMERIC, wholeNumber(length, "length"));
  }

  /** Digits only; may start with zero. */
  numeric(length = 6): string {
    return draw(this.engine, "0123456789", wholeNumber(length, "length"));
  }
}
