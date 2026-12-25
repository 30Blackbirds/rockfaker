import type { Engine } from "../core/engine.js";
import { forkStream } from "../core/fork-stream.js";
import { slugify } from "../core/text.js";
import type { LocaleCode, RockstarLocale } from "../core/types.js";
import { fanWords } from "../locales/fans.js";
import { gearMakers } from "../locales/gear.js";
import { PRICE_RANGES, SHOP_CATEGORIES, shopModels, shopWords, type ReturnReason, type ShopCategory } from "../locales/shop.js";
import { PersonModule } from "./person.js";

export type { ReturnReason, ShopCategory };

export type ShopCurrency = "DKK" | "SEK" | "EUR";

export type StockStatus = "in_stock" | "few_left" | "backorder" | "sold_out";

export interface Product {
  sku: string;
  brand: string;
  name: string;
  category: ShopCategory;
  categoryLabel: string;
  description: string;
  /** Whole amounts in `currency`, VAT included. */
  price: number;
  /** The price before a sale, otherwise null. */
  listPrice: number | null;
  currency: ShopCurrency;
  stock: { status: StockStatus; quantity: number };
  /** 1 to 5 in halves; null before the first review. */
  rating: number | null;
  reviewCount: number;
  deliveryDays: number;
}

export interface ProductReview {
  sku: string;
  author: string;
  rating: number;
  text: string;
  /** YYYY-MM-DD */
  date: string;
  verifiedPurchase: boolean;
}

export type OrderStatus = "received" | "paid" | "packed" | "shipped" | "delivered";

export interface OrderLine {
  sku: string;
  name: string;
  quantity: number;
  unitPrice: number;
}

export interface ShopOrder {
  orderId: string;
  status: OrderStatus;
  /** YYYY-MM-DD */
  placedAt: string;
  customer: { name: string; email: string };
  shipTo: { street: string; city: string; country: string };
  currency: ShopCurrency;
  lines: OrderLine[];
  subtotal: number;
  shipping: number;
  total: number;
}

export interface ReturnRequest {
  returnId: string;
  orderId: string;
  sku: string;
  reason: ReturnReason;
  note: string;
  status: "requested" | "approved" | "received" | "refunded";
}

const DAY = 86_400_000;
const CURRENCY: Record<LocaleCode, ShopCurrency> = { da: "DKK", sv: "SEK", en: "EUR" };
/** Rough, made-up exchange factors from EUR. */
const FACTOR: Record<ShopCurrency, number> = { EUR: 1, DKK: 7.5, SEK: 11 };
/** Orders from this EUR amount ship free; smaller ones pay `SHIPPING`. */
const FREE_FROM = 100;
const SHIPPING = 6;

/**
 * An invented music store: products, stock, reviews, orders and returns. Prices follow the
 * locale's currency and the module draws from its own stream.
 */
export class ShopModule {
  private stream: () => Engine;

  constructor(
    parent: Engine,
    private locale: () => RockstarLocale,
    private refDate: Date,
  ) {
    this.stream = forkStream(parent, "shop");
  }

  private get engine(): Engine {
    return this.stream();
  }

  private get code(): LocaleCode {
    return this.locale().code as LocaleCode;
  }

  product(options: { category?: ShopCategory } = {}): Product {
    const engine = this.engine;
    const category = options.category ?? engine.pick(SHOP_CATEGORIES);
    if (!SHOP_CATEGORIES.includes(category)) throw new Error(`Off beat: unknown category "${category}"`);
    const words = shopWords[this.code];
    const currency = CURRENCY[this.code];
    const brand = engine.pick(gearMakers);
    const name = `${brand} ${engine.pick(shopModels[category])}`;
    const [min, max] = PRICE_RANGES[category];
    const listed = Math.round(engine.int(min, max) * FACTOR[currency]);
    const onSale = engine.bool(0.2);
    const status = engine.weightedPick<StockStatus>([
      { value: "in_stock", weight: 7 },
      { value: "few_left", weight: 2 },
      { value: "backorder", weight: 1 },
      { value: "sold_out", weight: 0.5 },
    ]);
    const quantity = status === "in_stock" ? engine.int(5, 80) : status === "few_left" ? engine.int(1, 4) : 0;
    const reviewCount = engine.bool(0.1) ? 0 : engine.int(1, 900);
    const label = words.categories[category];
    return {
      sku: `${slugify(name).slice(0, 24).replace(/-+$/, "")}-${engine.pattern("####")}`,
      brand,
      name,
      category,
      categoryLabel: label,
      description: engine.pick(words.descriptions).replace("{name}", name).replace("{category}", label.toLowerCase()),
      price: onSale ? Math.round(listed * 0.85) : listed,
      listPrice: onSale ? listed : null,
      currency,
      stock: { status, quantity },
      rating: reviewCount === 0 ? null : engine.int(4, 10) / 2,
      reviewCount,
      deliveryDays: status === "backorder" || status === "sold_out" ? engine.int(14, 90) : engine.int(1, 4),
    };
  }

  /** A shelf of products with unique SKUs. */
  products(count = 12, options: { category?: ShopCategory } = {}): Product[] {
    return this.engine.unique(() => this.product(options), { count, maxAttempts: count * 10, key: (p) => p.sku });
  }

  review(product?: Pick<Product, "sku" | "name">): ProductReview {
    const engine = this.engine;
    const item = product ?? this.product();
    const rating = engine.int(1, 5);
    const [low, middle, high] = shopWords[this.code].reviews;
    const texts = rating < 3 ? low : rating < 4 ? middle : high;
    return {
      sku: item.sku,
      author: new PersonModule(engine, this.locale()).fullName(),
      rating,
      text: engine.pick(texts).replace("{name}", () => item.name),
      date: this.daysAgo(engine.int(1, 720)),
      verifiedPurchase: engine.bool(0.8),
    };
  }

  /** An order whose lines, shipping and total add up. */
  order(options: { lines?: number } = {}): ShopOrder {
    const engine = this.engine;
    const locale = this.locale();
    const currency = CURRENCY[this.code];
    const count = Math.max(1, Math.min(10, options.lines ?? engine.int(1, 4)));
    const lines = this.products(count).map((product) => ({
      sku: product.sku,
      name: product.name,
      quantity: product.category === "accessory" ? engine.int(1, 5) : 1,
      unitPrice: product.price,
    }));
    const subtotal = lines.reduce((sum, line) => sum + line.quantity * line.unitPrice, 0);
    const shipping = subtotal >= FREE_FROM * FACTOR[currency] ? 0 : Math.round(SHIPPING * FACTOR[currency]);
    const name = new PersonModule(engine, locale).fullName();
    const place = engine.pick(locale.places?.areas ?? [{ area: "", city: "Aarhus", country: "Denmark" }]);
    return {
      orderId: `ord-${engine.pattern("######")}`,
      status: engine.pick<OrderStatus>(["received", "paid", "packed", "shipped", "delivered"]),
      placedAt: this.daysAgo(engine.int(0, 60)),
      customer: { name, email: `${slugify(name).replace(/-/g, ".") || "roadie"}@example.test` },
      shipTo: {
        street: `${engine.pick(fanWords[this.code].streets)} ${engine.int(1, 99)}`,
        city: place.city,
        country: place.country,
      },
      currency,
      lines,
      subtotal,
      shipping,
      total: subtotal + shipping,
    };
  }

  /** A return for one line of the order, or of a new order. */
  returnRequest(order: Pick<ShopOrder, "orderId" | "lines"> = this.order()): ReturnRequest {
    const engine = this.engine;
    const reason = engine.pick<ReturnReason>(["faulty", "wrongItem", "changedMind", "damagedInTransit"]);
    return {
      returnId: `ret-${engine.pattern("######")}`,
      orderId: order.orderId,
      sku: engine.pick(order.lines).sku,
      reason,
      note: shopWords[this.code].returnReasons[reason],
      status: engine.pick<ReturnRequest["status"]>(["requested", "approved", "received", "refunded"]),
    };
  }

  private daysAgo(days: number): string {
    return new Date(this.refDate.getTime() - days * DAY).toISOString().slice(0, 10);
  }
}
