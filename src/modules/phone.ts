import type { Engine } from "../core/engine.js";
import { forkStream } from "../core/fork-stream.js";
import type { LocaleCode, RockstarLocale } from "../core/types.js";
import { musicAreaCodes, phonePatterns } from "../locales/phone.js";

/** A phone number drawn from the given engine, from a range that cannot reach a subscriber. */
export function inventPhone(engine: Engine, locale: RockstarLocale): string {
  return engine.pattern(
    phonePatterns[locale.code as LocaleCode]
      .replace("{area}", () => engine.pick(musicAreaCodes))
      .replace("{nn}", () => String(engine.int(5, 99)).padStart(2, "0")),
  );
}

/** Phone numbers that reach no one; the module draws from its own stream. */
export class PhoneModule {
  private stream: () => Engine;

  constructor(
    parent: Engine,
    private locale: () => RockstarLocale,
  ) {
    this.stream = forkStream(parent, "phone");
  }

  private get engine(): Engine {
    return this.stream();
  }

  /** A phone number in the locale's shape, from a range that cannot reach a subscriber. */
  number(): string {
    return inventPhone(this.engine, this.locale());
  }
}
