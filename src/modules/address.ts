import type { Engine } from "../core/engine.js";
import { forkStream } from "../core/fork-stream.js";
import type { LocaleCode, RockstarLocale } from "../core/types.js";
import { postalPatterns, streetNames } from "../locales/address.js";

export interface Address {
  street: string;
  postalCode: string;
  area: string;
  city: string;
  country: string;
}

/** An address drawn from the given engine: an invented street in a real city. */
export function inventAddress(engine: Engine, locale: RockstarLocale): Address {
  const code = locale.code as LocaleCode;
  const place = engine.pick(locale.places?.areas ?? [{ area: "Trøjborg", city: "Aarhus", country: "Denmark" }]);
  return {
    street: `${engine.pick(streetNames[code])} ${engine.int(1, 199)}`,
    // A leading zero is not a valid postal code in any of the three patterns.
    postalCode: `${engine.int(1, 9)}${engine.pattern(postalPatterns[code].slice(1))}`,
    area: place.area,
    city: place.city,
    country: place.country,
  };
}

/** Postal addresses with invented, musical street names in real cities; the module draws from its own stream. */
export class AddressModule {
  private stream: () => Engine;

  constructor(
    parent: Engine,
    private locale: () => RockstarLocale,
  ) {
    this.stream = forkStream(parent, "address");
  }

  private get engine(): Engine {
    return this.stream();
  }

  /** A whole address. */
  full(): Address {
    return inventAddress(this.engine, this.locale());
  }

  /** A street with a house number. */
  street(): string {
    return this.full().street;
  }

  /** A real city that fits the locale. */
  city(): string {
    return this.full().city;
  }

  /** A postal code in the locale's shape; it is not tied to the city. */
  postalCode(): string {
    return this.full().postalCode;
  }
}
