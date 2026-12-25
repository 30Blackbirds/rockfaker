import { pickArtist } from "../core/artists.js";
import type { Engine } from "../core/engine.js";
import { forkStream } from "../core/fork-stream.js";
import type { LocaleCode, RockstarLocale } from "../core/types.js";
import { genreEras } from "../locales/eras.js";
import { fanWords, TASTE_ERAS, type MerchKind, type ReviewKind } from "../locales/fans.js";
import { ROUTES, type RouteCity } from "../locales/gig.js";
import { ARTIST_GENRES, type ArtistGenre } from "../locales/music-world.js";
import { currencyOf, pickVenue, type Currency } from "./gig.js";
import { inventHandle } from "./handle.js";
import { IndustryModule } from "./industry.js";
import { PersonModule } from "./person.js";

export type { MerchKind, ReviewKind };

/** How much a fan likes each genre, 0 to 100. */
export type Taste = Record<ArtistGenre, number>;

export interface FirstGig {
  band: string;
  venue: string;
  city: string;
  year: number;
}

export interface FanProfile {
  handle: string;
  email: string;
  firstGig: FirstGig;
  /** An era within the fan's highest rated genre. */
  favouriteEra: { genre: string; from: number; to: number };
  taste: Taste;
}

export interface FanReview {
  author: string;
  kind: ReviewKind;
  /** A band for a gig, an album title for an album. */
  target: string;
  /** 1 to 6, as Danish papers count stars. */
  rating: number;
  text: string;
}

export type MerchSize = "XS" | "S" | "M" | "L" | "XL" | "XXL";

export interface MerchItem {
  kind: MerchKind;
  name: string;
  /** null for things that are not worn. */
  size: MerchSize | null;
  colourway: string;
  quantity: number;
  /** Price per piece. */
  price: number;
}

export interface MerchOrder {
  orderId: string;
  band: string;
  currency: Currency;
  items: MerchItem[];
  total: number;
  /** An invented person at an invented street in a real city. */
  shipTo: { name: string; email: string; street: string; city: string; country: string };
}

const CITIES: RouteCity[] = Object.values(ROUTES).flat();
const SIZES: MerchSize[] = ["XS", "S", "M", "L", "XL", "XXL"];
const WORN: MerchKind[] = ["t-shirt", "hoodie", "longsleeve"];
/** Made-up prices in EUR or GBP or USD; DKK is eight times as much. */
const PRICES: Record<MerchKind, number> = { "t-shirt": 25, hoodie: 50, longsleeve: 32, tote: 15, vinyl: 30 };
const MERCH = Object.keys(PRICES) as MerchKind[];

const words = (locale: RockstarLocale) => fanWords[locale.code as LocaleCode];

function firstVenue(engine: Engine, locale: RockstarLocale): { venue: string; city: string } {
  const city = engine.pick(CITIES).city;
  return { venue: pickVenue(engine, locale, city).venue, city };
}

/** The people in front of the stage. Everyone is invented and drawn from the module's own stream. */
export class FansModule {
  private stream: () => Engine;

  constructor(
    parent: Engine,
    private locale: () => RockstarLocale,
    private refDate: Date,
  ) {
    this.stream = forkStream(parent, "fans");
  }

  private get engine(): Engine {
    return this.stream();
  }

  profile(): FanProfile {
    const engine = this.engine;
    const locale = this.locale();
    const handle = inventHandle(engine, locale);
    const taste = Object.fromEntries(ARTIST_GENRES.map((genre) => [genre, engine.int(0, 100)])) as Taste;
    const top = ARTIST_GENRES.reduce((best, genre) => (taste[genre] > taste[best] ? genre : best));
    const era = engine.pick(TASTE_ERAS[top]);
    const [from, to] = genreEras[era]!;
    return {
      handle,
      email: `${handle.replace(/_/g, ".")}@example.test`,
      firstGig: {
        band: new IndustryModule(engine, locale).bandName(),
        ...firstVenue(engine, locale),
        year: engine.int(1975, this.refDate.getUTCFullYear() - 1),
      },
      favouriteEra: { genre: era, from, to },
      taste,
    };
  }

  /** A short invented review in a fan's voice. */
  review(options: { target?: string; kind?: ReviewKind } = {}): FanReview {
    const engine = this.engine;
    const locale = this.locale();
    const kind = options.kind ?? engine.pick<ReviewKind>(["gig", "album"]);
    const templates = words(locale).reviews[kind];
    if (!templates) throw new Error(`Off beat: unknown review kind "${kind}"`);
    const target =
      options.target ??
      (kind === "gig"
        ? new IndustryModule(engine, locale).bandName()
        : pickArtist(engine, locale).albums[0]!.title);
    return {
      author: inventHandle(engine, locale),
      kind,
      target,
      rating: engine.int(1, 6),
      text: engine.pick(templates).replace("{target}", () => target),
    };
  }

  /** A merch order with sizes and colourways. The e-mail host is always `example.test`. */
  merchOrder(band?: string): MerchOrder {
    const engine = this.engine;
    const locale = this.locale();
    const text = words(locale);
    const place = engine.pick(CITIES);
    const currency = currencyOf(place.country);
    const kinds = engine.unique(() => engine.pick(MERCH), { count: engine.int(1, 3), maxAttempts: 100 });
    const items = kinds.map((kind) => ({
      kind,
      name: text.merchItems[kind],
      size: WORN.includes(kind) ? engine.pick(SIZES) : null,
      colourway: engine.pick(text.colourways),
      quantity: engine.int(1, 3),
      price: PRICES[kind] * (currency === "DKK" ? 8 : 1),
    }));
    const handle = inventHandle(engine, locale);
    return {
      orderId: `merch-${engine.pattern("######")}`,
      band: band ?? new IndustryModule(engine, locale).bandName(),
      currency,
      items,
      total: items.reduce((sum, item) => sum + item.quantity * item.price, 0),
      shipTo: {
        name: new PersonModule(engine, locale).fullName(),
        email: `${handle.replace(/_/g, ".")}@example.test`,
        street: `${engine.pick(text.streets)} ${engine.int(1, 99)}`,
        city: place.city,
        country: place.country,
      },
    };
  }
}
