import { describe, expect, test } from "bun:test";
import { createRockstarFaker } from "../index.js";
import { genreEras } from "../locales/eras.js";
import en from "../locales/en/index.js";
import da from "../locales/da/index.js";

const DAY = 86_400_000;
const faker = (seed = 42) => createRockstarFaker({ seed, refDate: "2026-01-01" });

describe("time module", () => {
  test("every locale genre has an era", () => {
    for (const locale of [en, da]) {
      for (const entry of locale.band.genre) {
        const genre = typeof entry === "string" ? entry : entry.value;
        expect(Object.keys(genreEras)).toContain(genre.toLowerCase());
      }
    }
    expect(faker().time.eraOf("Grunge")).toEqual({ genre: "Grunge", from: 1988, to: 1998 });
    expect(() => faker().time.eraOf("Kazoo Core")).toThrow("Off beat");
  });

  test("release dates are Fridays inside the era and never after refDate", () => {
    const { time } = faker();
    for (let i = 0; i < 200; i++) {
      const release = time.releaseDate("Hygge Pop");
      expect(release.weekday).toBe("friday");
      expect(release.year).toBeGreaterThanOrEqual(2010);
      expect(release.date <= "2026-01-01").toBe(true);
    }
    expect(time.releaseDate({ genre: "Grunge", year: 1991 }).year).toBe(1991);
    expect(() => time.releaseDate({ year: 2030 })).toThrow("Too early");
  });

  test("tour dates rise and never run more than three nights in a row", () => {
    const shows = faker(7).time.tourDates(60, { from: "2026-03-01" });
    expect(shows).toHaveLength(60);
    let inARow = 1;
    for (let i = 1; i < shows.length; i++) {
      const gap = (Date.parse(shows[i]!.date) - Date.parse(shows[i - 1]!.date)) / DAY;
      expect(gap).toBeGreaterThan(0);
      inARow = gap === 1 ? inARow + 1 : 1;
      expect(inARow).toBeLessThanOrEqual(3);
    }
  });

  test("festival weekends sit in their usual slot", () => {
    const wacken = faker().time.festivalWeekend(2027, "Wacken Open Air");
    expect([wacken.start.date, wacken.end.date, wacken.approximate]).toEqual(["2027-08-04", "2027-08-07", true]);
    expect(wacken.end.weekday).toBe("saturday");
  });

  test("rehearsal slots are distinct, ordered and inside the week", () => {
    const slots = faker().time.rehearsalSlots("2026-05-07", { count: 11 });
    expect(slots).toHaveLength(11);
    expect(new Set(slots.map((s) => `${s.date} ${s.start}`)).size).toBe(11);
    expect(slots.map((s) => s.date)).toEqual([...slots.map((s) => s.date)].sort());
    expect(slots[0]!.date >= "2026-05-04" && slots[10]!.date <= "2026-05-10").toBe(true);
    expect(slots[0]!.timeZone).toBe("Europe/Copenhagen");
  });

  test("relative counts from refDate and clamps months", () => {
    expect(faker().time.relative("3 weeks ago")).toBe("2025-12-11T00:00:00.000Z");
    expect(faker().time.relative("in 2 hours")).toBe("2026-01-01T02:00:00.000Z");
    const march = createRockstarFaker({ refDate: "2026-03-31T12:00:00.000Z" });
    expect(march.time.relative("1 month ago")).toBe("2026-02-28T12:00:00.000Z");
    expect(() => faker().time.relative("after the encore")).toThrow("Off beat");
  });

  test("time uses its own stream and restarts on reseed", () => {
    const untouched = faker().band.name();
    const played = faker();
    played.time.tourDates(20);
    expect(played.band.name()).toBe(untouched);
    const first = faker().time.tourDates(5);
    const again = faker(1);
    again.time.tourDates(5);
    expect(again.seed(42).time.tourDates(5)).toEqual(first);
    again.engine.reseed(42);
    expect(again.time.tourDates(5)).toEqual(first);
  });

  test("template can use time fields", () => {
    expect(faker().template("Out {{time.releaseDate.date}}")).toMatch(/^Out \d{4}-\d{2}-\d{2}$/);
  });
});
