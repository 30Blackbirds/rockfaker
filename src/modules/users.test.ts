import { describe, expect, test } from "bun:test";
import { createRockstarFaker } from "../index.js";

const LOCALES = ["da", "en", "sv"] as const;
const faker = (seed = 42, locale: (typeof LOCALES)[number] = "en") =>
  createRockstarFaker({ seed, locale, refDate: "2026-01-01" });

describe("users and address", () => {
  test("users have unique test e-mails and dates in order", () => {
    for (const locale of LOCALES) {
      const users = faker(5, locale).users.users(50);
      expect(new Set(users.map((user) => user.email)).size).toBe(50);
      for (const user of users) {
        expect(user.email).toMatch(/^[a-z0-9.]+@example\.test$/);
        expect(user.name).toBe(`${user.firstName} ${user.lastName}`);
        expect(user.createdAt < "2026-01-01").toBe(true);
        if (user.lastSeenAt !== null) {
          expect(user.lastSeenAt >= user.createdAt && user.lastSeenAt <= "2026-01-01").toBe(true);
        }
      }
    }
  });

  test("a role can be asked for", () => {
    expect(faker().users.users(5, { role: "guest" }).every((user) => user.role === "guest")).toBe(true);
    expect(() => faker().users.user({ role: "drummer" as "guest" })).toThrow("unknown role");
  });

  test("postal codes follow the locale", () => {
    const shapes = { da: /^[1-9]\d{3}$/, en: /^[1-9]\d{4}$/, sv: /^[1-9]\d{2} \d{2}$/ };
    for (const locale of LOCALES) {
      const { address } = faker(3, locale);
      for (let i = 0; i < 100; i++) expect(address.postalCode()).toMatch(shapes[locale]);
      expect(address.street()).toMatch(/ \d+$/);
    }
  });
});
