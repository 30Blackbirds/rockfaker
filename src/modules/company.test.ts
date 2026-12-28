import { describe, expect, test } from "bun:test";
import { createRockstarFaker } from "../index.js";

const LOCALES = ["da", "en", "sv"] as const;
const faker = (locale: (typeof LOCALES)[number] = "en") => createRockstarFaker({ seed: 42, locale, refDate: "2026-01-01" });

describe("company", () => {
  test("companies are unique, invented and reach no one", () => {
    for (const locale of LOCALES) {
      const companies = faker(locale).company.companies(50);
      expect(new Set(companies.map((company) => company.name)).size).toBe(50);
      for (const company of companies) {
        expect(company.invented).toBe(true);
        expect(company.name.endsWith(` ${company.legalForm}`)).toBe(true);
        expect(company.website).toMatch(/^https:\/\/[a-z0-9-]+\.example\.test$/);
        expect(company.email).toBe(`hello@${company.website.slice(8)}`);
        expect(company.registrationNumber.startsWith("00")).toBe(true);
        expect(company.founded).toBeLessThanOrEqual(2025);
      }
    }
  });

  test("single values come from the locale", () => {
    const { company } = faker("da");
    expect(company.name()).toMatch(/ (ApS|A\/S|I\/S)$/);
    for (const value of [company.department(), company.jobTitle(), company.slogan()]) expect(value.length).toBeGreaterThan(1);
  });
});
