import type { Engine } from "../core/engine.js";
import { forkStream } from "../core/fork-stream.js";
import type { LocaleCode, RockstarLocale } from "../core/types.js";
import {
  businessWords,
  CONTRACT_KINDS,
  INVOICE_KINDS,
  type ContractKind,
  type InvoiceKind,
  type RoyaltySource,
} from "../locales/business.js";

export type { ContractKind, InvoiceKind, RoyaltySource };

export type BusinessCurrency = "DKK" | "SEK" | "EUR";

export interface Contract {
  contractId: string;
  kind: ContractKind;
  title: string;
  act: string;
  company: string;
  /** YYYY-MM-DD */
  signedAt: string;
  termYears: number;
  territory: string;
  /** The act's share of the money the deal is about. */
  artistSharePercent: number;
  advance: number;
  currency: BusinessCurrency;
  /** Years after the term before the rights return to the act; null when no rights are transferred. */
  reversionYears: number | null;
  clause: string;
  invented: true;
}

export interface RoyaltyLine {
  source: RoyaltySource;
  label: string;
  units: number;
  amount: number;
}

export interface RoyaltyStatement {
  statementId: string;
  act: string;
  /** The last full quarter before `refDate`, such as 2025-Q4. */
  period: string;
  currency: BusinessCurrency;
  lines: RoyaltyLine[];
  gross: number;
  artistSharePercent: number;
  /** The act's share of `gross`. */
  earned: number;
  /** The part of `earned` that goes against the advance. */
  recouped: number;
  payable: number;
  unrecoupedBalance: number;
  invented: true;
}

export type InvoiceStatus = "draft" | "sent" | "paid" | "overdue";

export interface InvoiceLine {
  description: string;
  quantity: number;
  unitPrice: number;
  amount: number;
}

export interface Invoice {
  invoiceId: string;
  kind: InvoiceKind;
  title: string;
  seller: string;
  buyer: string;
  /** YYYY-MM-DD */
  issuedAt: string;
  /** YYYY-MM-DD */
  dueAt: string;
  status: InvoiceStatus;
  currency: BusinessCurrency;
  lines: InvoiceLine[];
  net: number;
  /** A sample rate, not tax advice. */
  vatPercent: number;
  vat: number;
  total: number;
  invented: true;
}

export interface Grant {
  grantId: string;
  fund: string;
  programme: string;
  act: string;
  amount: number;
  currency: BusinessCurrency;
  /** YYYY-MM-DD */
  deadline: string;
  status: "draft" | "submitted";
  invented: true;
}

const DAY = 86_400_000;
const CURRENCY: Record<LocaleCode, BusinessCurrency> = { da: "DKK", sv: "SEK", en: "EUR" };
/** Rough, made-up exchange factors from EUR. */
const FACTOR: Record<BusinessCurrency, number> = { EUR: 1, DKK: 7.5, SEK: 11 };
const VAT: Record<BusinessCurrency, number> = { EUR: 20, DKK: 25, SEK: 25 };

/** Lowest and highest share to the act, and advance in EUR, per kind of deal. */
const TERMS: Record<ContractKind, { share: [number, number]; advance: [number, number]; reverts: boolean }> = {
  record: { share: [15, 50], advance: [2_000, 80_000], reverts: true },
  publishing: { share: [60, 80], advance: [1_000, 30_000], reverts: true },
  booking: { share: [80, 90], advance: [0, 0], reverts: false },
  merch: { share: [20, 35], advance: [500, 8_000], reverts: false },
  management: { share: [80, 85], advance: [0, 0], reverts: false },
};

/** Units sold in a quarter and EUR cents per unit. */
const SALES: Record<RoyaltySource, { units: [number, number]; cents: number }> = {
  streaming: { units: [5_000, 900_000], cents: 0.3 },
  vinyl: { units: [20, 1_500], cents: 900 },
  cd: { units: [10, 600], cents: 500 },
  sync: { units: [0, 3], cents: 150_000 },
};

/** YYYY-MM-DD, `offset` days from `refDate`. */
function dayFrom(refDate: Date, offset: number): string {
  return new Date(refDate.getTime() + offset * DAY).toISOString().slice(0, 10);
}

/**
 * Music-business paperwork: contracts, royalty statements, invoices and grant applications. Every act,
 * company and figure is invented, there are no account, VAT or company numbers, and the module draws from
 * its own stream.
 */
export class BusinessModule {
  private stream: () => Engine;

  constructor(
    parent: Engine,
    private locale: () => RockstarLocale,
    private refDate: Date,
  ) {
    this.stream = forkStream(parent, "business");
  }

  private get engine(): Engine {
    return this.stream();
  }

  private get words() {
    return businessWords[this.locale().code as LocaleCode];
  }

  private get currency(): BusinessCurrency {
    return CURRENCY[this.locale().code as LocaleCode];
  }

  /** A deal between an invented act and an invented company. */
  contract(options: { kind?: ContractKind } = {}): Contract {
    const engine = this.engine;
    const kind = options.kind ?? engine.pick(CONTRACT_KINDS);
    if (!CONTRACT_KINDS.includes(kind)) throw new Error(`Off beat: unknown contract "${kind}"`);
    const words = this.words;
    const currency = this.currency;
    const terms = TERMS[kind];
    return {
      contractId: `con-${engine.pattern("######")}`,
      kind,
      title: words.contracts[kind].label,
      act: engine.pick(words.acts),
      company: engine.pick(words.contracts[kind].companies),
      signedAt: dayFrom(this.refDate, -engine.int(1, 1_800)),
      termYears: engine.int(1, 5),
      territory: engine.pick(words.territories),
      artistSharePercent: engine.int(...terms.share),
      advance: Math.round((engine.int(...terms.advance) * FACTOR[currency]) / 100) * 100,
      currency,
      reversionYears: terms.reverts ? engine.int(3, 15) : null,
      clause: engine.pick(words.clauses),
      invented: true,
    };
  }

  /** A quarter's royalties on a record deal; the amounts add up and the advance is recouped first. */
  royaltyStatement(options: { act?: string } = {}): RoyaltyStatement {
    const engine = this.engine;
    const words = this.words;
    const currency = this.currency;
    const lines = (Object.keys(SALES) as RoyaltySource[]).map((source) => {
      const units = engine.int(...SALES[source].units);
      const cents = Math.round(units * SALES[source].cents * FACTOR[currency]);
      return { source, label: words.sources[source], units, cents };
    });
    const gross = lines.reduce((sum, line) => sum + line.cents, 0);
    const artistSharePercent = engine.int(...TERMS.record.share);
    const earned = Math.round((gross * artistSharePercent) / 100);
    const balance = engine.bool(0.6) ? engine.int(0, 20_000) * 100 * FACTOR[currency] : 0;
    const recouped = Math.min(earned, Math.round(balance));
    const quarter = Math.floor(this.refDate.getUTCMonth() / 3);
    const year = this.refDate.getUTCFullYear();
    return {
      statementId: `roy-${engine.pattern("######")}`,
      act: options.act ?? engine.pick(words.acts),
      period: quarter === 0 ? `${year - 1}-Q4` : `${year}-Q${quarter}`,
      currency,
      lines: lines.map(({ cents, ...line }) => ({ ...line, amount: cents / 100 })),
      gross: gross / 100,
      artistSharePercent,
      earned: earned / 100,
      recouped: recouped / 100,
      payable: (earned - recouped) / 100,
      unrecoupedBalance: (Math.round(balance) - recouped) / 100,
      invented: true,
    };
  }

  /** An invoice to an invented act for the rehearsal room, the studio or the backline. */
  invoice(options: { kind?: InvoiceKind } = {}): Invoice {
    const engine = this.engine;
    const kind = options.kind ?? engine.pick(INVOICE_KINDS);
    if (!INVOICE_KINDS.includes(kind)) throw new Error(`Off beat: unknown invoice "${kind}"`);
    const words = this.words.invoices[kind];
    const currency = this.currency;
    const lines = engine.pickMany(words.lines, engine.int(1, words.lines.length)).map((description) => {
      const quantity = engine.int(1, 4);
      const unitPrice = Math.round(engine.int(20, 300) * FACTOR[currency]);
      return { description, quantity, unitPrice, amount: quantity * unitPrice };
    });
    const net = lines.reduce((sum, line) => sum + line.amount, 0);
    const vatPercent = VAT[currency];
    const vat = Math.round(net * vatPercent) / 100;
    const age = engine.int(0, 60);
    const terms = 14;
    const status = engine.pick<InvoiceStatus>(age > terms ? ["paid", "paid", "overdue"] : ["draft", "sent", "paid"]);
    return {
      invoiceId: `inv-${engine.pattern("######")}`,
      kind,
      title: words.label,
      seller: engine.pick(words.sellers),
      buyer: engine.pick(this.words.acts),
      issuedAt: dayFrom(this.refDate, -age),
      dueAt: dayFrom(this.refDate, terms - age),
      status,
      currency,
      lines,
      net,
      vatPercent,
      vat,
      total: Math.round((net + vat) * 100) / 100,
      invented: true,
    };
  }

  /** An application to an invented music fund. */
  grant(options: { act?: string } = {}): Grant {
    const engine = this.engine;
    const words = this.words;
    const currency = this.currency;
    return {
      grantId: `gra-${engine.pattern("######")}`,
      fund: engine.pick(words.funds),
      programme: engine.pick(words.programmes),
      act: options.act ?? engine.pick(words.acts),
      amount: Math.round((engine.int(5, 150) * 100 * FACTOR[currency]) / 100) * 100,
      currency,
      deadline: dayFrom(this.refDate, engine.int(14, 180)),
      status: engine.pick<Grant["status"]>(["draft", "submitted"]),
      invented: true,
    };
  }
}
