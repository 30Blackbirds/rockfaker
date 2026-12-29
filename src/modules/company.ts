import type { Engine } from "../core/engine.js";
import { forkStream } from "../core/fork-stream.js";
import { slugify } from "../core/text.js";
import type { LocaleCode, RockstarLocale } from "../core/types.js";
import { companyWords } from "../locales/company.js";
import { inventAddress, type Address } from "./address.js";
import { inventPhone } from "./phone.js";

export interface Company {
  id: string;
  name: string;
  legalForm: string;
  industry: string;
  slogan: string;
  /** Starts with zeros, so it matches no registered company. */
  registrationNumber: string;
  /** Always under example.test. */
  website: string;
  email: string;
  phone: string;
  address: Address;
  employees: number;
  founded: number;
  /** Always true: the company is made up. */
  invented: true;
}

function inventName(engine: Engine, locale: RockstarLocale): { name: string; legalForm: string } {
  const words = companyWords[locale.code as LocaleCode];
  const legalForm = engine.pick(words.legalForms);
  return { name: `${engine.pick(words.first)} ${engine.pick(words.business)} ${legalForm}`, legalForm };
}

/**
 * Invented companies for any app, with music wordplay in names, titles and slogans. The module draws
 * from its own stream.
 */
export class CompanyModule {
  private stream: () => Engine;

  constructor(
    parent: Engine,
    private locale: () => RockstarLocale,
    private refDate: Date,
  ) {
    this.stream = forkStream(parent, "company");
  }

  private get engine(): Engine {
    return this.stream();
  }

  /** A whole company. */
  company(): Company {
    const engine = this.engine;
    const locale = this.locale();
    const words = companyWords[locale.code as LocaleCode];
    const { name, legalForm } = inventName(engine, locale);
    const host = `${slugify(name.slice(0, -legalForm.length)) || "backstage"}.example.test`;
    return {
      id: `cmp-${engine.pattern("######")}`,
      name,
      legalForm,
      industry: engine.pick(words.industries),
      slogan: engine.pick(words.slogans),
      registrationNumber: engine.pattern(words.registration),
      website: `https://${host}`,
      email: `hello@${host}`,
      phone: inventPhone(engine, locale),
      address: inventAddress(engine, locale),
      employees: engine.int(1, 500),
      founded: engine.int(1965, Math.max(1965, this.refDate.getUTCFullYear() - 1)),
      invented: true,
    };
  }

  /** A list of companies with unique names; repeats get a number once the names run out. */
  companies(count = 10): Company[] {
    return this.engine.unique(() => this.company(), {
      count,
      maxAttempts: count * 10,
      key: (c) => c.name,
      numbered: (c, turn) => ({ ...c, name: `${c.name.slice(0, -c.legalForm.length).trimEnd()} ${turn} ${c.legalForm}` }),
    });
  }

  /** A company name with its legal form. */
  name(): string {
    return inventName(this.engine, this.locale()).name;
  }

  /** A department. */
  department(): string {
    return this.engine.pick(companyWords[this.locale().code as LocaleCode].departments);
  }

  /** A job title with a musical nod. */
  jobTitle(): string {
    return this.engine.pick(companyWords[this.locale().code as LocaleCode].jobTitles);
  }

  /** A slogan. */
  slogan(): string {
    return this.engine.pick(companyWords[this.locale().code as LocaleCode].slogans);
  }
}
