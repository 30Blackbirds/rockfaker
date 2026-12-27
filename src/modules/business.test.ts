import { describe, expect, test } from "bun:test";
import { businessWords, CONTRACT_KINDS, INVOICE_KINDS } from "../locales/business.js";
import { createRockstarFaker } from "../index.js";

const LOCALES = ["da", "en", "sv"] as const;
const faker = (seed = 42, locale: (typeof LOCALES)[number] = "en") =>
  createRockstarFaker({ seed, locale, refDate: "2026-01-01" });
const cents = (amount: number) => Math.round(amount * 100);

describe("business", () => {
  test("contracts follow their kind, and everything is marked invented", () => {
    for (const locale of LOCALES) {
      const { business } = faker(5, locale);
      for (const kind of CONTRACT_KINDS) {
        const contract = business.contract({ kind });
        const words = businessWords[locale];
        expect(contract.invented).toBe(true);
        expect(words.acts).toContain(contract.act);
        expect(words.contracts[kind].companies).toContain(contract.company);
        expect(contract.signedAt < "2026-01-01").toBe(true);
        expect(contract.reversionYears !== null).toBe(kind === "record" || kind === "publishing");
        if (kind === "booking" || kind === "management") expect(contract.advance).toBe(0);
      }
    }
    expect(() => faker().business.contract({ kind: "triangle" as "merch" })).toThrow("unknown contract");
  });

  test("royalty statements add up and recoup the advance first", () => {
    const { business } = faker(9, "sv");
    for (let i = 0; i < 200; i++) {
      const statement = business.royaltyStatement();
      expect(cents(statement.gross)).toBe(statement.lines.reduce((sum, line) => sum + cents(line.amount), 0));
      expect(cents(statement.earned)).toBe(Math.round((cents(statement.gross) * statement.artistSharePercent) / 100));
      expect(cents(statement.payable)).toBe(cents(statement.earned) - cents(statement.recouped));
      if (statement.unrecoupedBalance > 0) expect(statement.payable).toBe(0);
      expect(statement.unrecoupedBalance).toBeGreaterThanOrEqual(0);
      expect(statement.period).toBe("2025-Q4");
    }
  });

  test("invoices add up, and only old ones are overdue", () => {
    for (const locale of LOCALES) {
      const { business } = faker(11, locale);
      for (let i = 0; i < 100; i++) {
        const invoice = business.invoice({ kind: INVOICE_KINDS[i % INVOICE_KINDS.length]! });
        expect(invoice.net).toBe(invoice.lines.reduce((sum, line) => sum + line.quantity * line.unitPrice, 0));
        expect(cents(invoice.total)).toBe(cents(invoice.net) + cents(invoice.vat));
        expect(invoice.issuedAt <= "2026-01-01").toBe(true);
        if (invoice.status === "overdue") expect(invoice.dueAt < "2026-01-01").toBe(true);
      }
    }
    expect(() => faker().business.invoice({ kind: "triangle" as "studioDay" })).toThrow("unknown invoice");
  });

  test("no account, VAT or company numbers, and a grant deadline is ahead", () => {
    const { business } = faker();
    const documents = [business.contract(), business.royaltyStatement(), business.invoice(), business.grant()];
    for (const document of documents) {
      expect(Object.keys(document).join()).not.toMatch(/iban|account|cvr|vatId/i);
    }
    expect(business.grant().deadline > "2026-01-01").toBe(true);
  });
});
