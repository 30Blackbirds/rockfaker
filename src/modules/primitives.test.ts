import { describe, expect, test } from "bun:test";
import { createRockstarFaker } from "../index.js";

const faker = (locale: "da" | "en" | "sv" = "en", seed = 42) => createRockstarFaker({ seed, locale, refDate: "2026-01-01" });
const many = <T>(make: () => T): T[] => Array.from({ length: 300 }, make);

describe("primitives", () => {
  test("uuids are version 4 and distinct", () => {
    const { string } = faker();
    const ids = many(() => string.uuid());
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
    expect(string.alphanumeric(12)).toMatch(/^[A-Za-z0-9]{12}$/);
    expect(string.numeric()).toMatch(/^\d{6}$/);
    expect(() => string.numeric(-1)).toThrow("Off beat");
  });

  test("numbers stay in range", () => {
    const { number } = faker();
    for (const value of many(() => number.int({ min: -5, max: 5 }))) expect(Number.isInteger(value) && Math.abs(value) <= 5).toBe(true);
    for (const value of many(() => number.float({ min: 1.05, max: 1.06, fractionDigits: 1 }))) {
      expect(value >= 1.05 && value <= 1.06).toBe(true);
    }
    expect(() => number.int({ min: 2, max: 1 })).toThrow("Off beat");
    expect(() => number.int({ min: 1.2, max: 1.8 })).toThrow("Off beat");
  });

  test("dates are counted from refDate", () => {
    const { date } = faker();
    for (const value of many(() => date.past())) expect(value < "2026-01-01T00:00:00.000Z" && value >= "2025-01-01").toBe(true);
    for (const value of many(() => date.soon({ days: 2 }))) expect(value > "2026-01-01T00:00:00.000Z" && value <= "2026-01-03T00:00:00.000Z").toBe(true);
    for (const value of many(() => date.birthdate({ min: 18, max: 18 }))) expect(value >= "2007-01-02" && value <= "2008-01-01").toBe(true);
    expect(() => date.between({ from: "2026-01-02", to: "2026-01-01" })).toThrow("Off beat");
  });

  test("phone numbers come from ranges that reach no one", () => {
    const shapes = {
      da: /^\+45 00 \d\d \d\d \d\d$/,
      en: /^\+1-\d{3}-555-01\d\d$/,
      sv: /^\+46 70 174 06 (0[5-9]|[1-9]\d)$/,
    };
    for (const locale of ["da", "en", "sv"] as const) {
      const { phone } = faker(locale);
      for (const value of many(() => phone.number())) expect(value).toMatch(shapes[locale]);
    }
  });

  test("lorem builds sentences of the asked size", () => {
    const { lorem } = faker("da");
    expect(lorem.words(5).split(" ")).toHaveLength(5);
    expect(lorem.sentence(4)).toMatch(/^\p{Lu}[^.]*\.$/u);
    expect(lorem.paragraph(2).split(". ")).toHaveLength(2);
  });
});
