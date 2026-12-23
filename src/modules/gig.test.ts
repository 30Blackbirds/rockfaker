import { describe, expect, test } from "bun:test";
import { ROUTES } from "../locales/gig.js";
import { artistsByGenre } from "../locales/music-world.js";
import { createRockstarFaker } from "../index.js";

const faker = (seed = 42, locale: "da" | "en" = "en") => createRockstarFaker({ seed, locale, refDate: "2026-01-01" });

describe("gig, tour, festival and soundcheck", () => {
  test("show times are in order and the date is in the future", () => {
    const { gig } = faker();
    for (let i = 0; i < 200; i++) {
      const show = gig.show();
      expect(show.doors < show.setTime && show.setTime < show.curfew).toBe(true);
      expect(show.date > "2026-01-01").toBe(true);
      expect(show.support.length).toBeGreaterThan(0);
    }
    expect(gig.show({ city: "Copenhagen" }).currency).toBe("DKK");
  });

  test("setlists have an opener, an encore and at most one cover", () => {
    const { gig } = faker();
    for (let i = 0; i < 200; i++) {
      const { songs } = gig.setlist("Velvet Wolves", { length: 1 + (i % 20) });
      expect(songs).toHaveLength(1 + (i % 20));
      expect(songs[0]!.role).toBe("opener");
      expect(new Set(songs.map((s) => s.title)).size).toBe(songs.length);
      expect(songs.filter((s) => s.role === "cover").length).toBeLessThanOrEqual(1);
      if (songs.length >= 6) expect(songs.slice(-2).map((s) => s.role)).toEqual(["encore", "encore"]);
    }
  });

  test("tours follow their routes without doubling back", () => {
    for (let seed = 1; seed <= 50; seed++) {
      const run = faker(seed).tour.run({ legs: ["EU", "UK", "US"], showsPerLeg: 7 });
      expect(run.showCount).toBe(21);
      let inARow = 0;
      for (const [i, day] of run.days.entries()) {
        inARow = day.type === "show" ? inARow + 1 : 0;
        expect(inARow).toBeLessThanOrEqual(3);
        if (i > 0) expect(Date.parse(day.date) - Date.parse(run.days[i - 1]!.date)).toBe(86_400_000);
      }
      for (const leg of run.legs) {
        const order = run.days
          .filter((d) => d.leg === leg && d.type === "show")
          .map((d) => ROUTES[leg].findIndex((c) => c.city === d.city));
        expect(order).toEqual(order.map((_, n) => order[0]! + n));
      }
      expect(run.days.filter((d) => d.travel?.mode === "flight")).toHaveLength(1);
    }
  });

  test("budget adds up", () => {
    const { tour } = faker();
    const run = tour.run({ legs: ["UK", "US"] });
    const budget = tour.budget(run);
    expect(budget.total).toBe(budget.lines.reduce((sum, line) => sum + line.amount, 0));
    expect(budget.days).toBe(run.days.length);
    expect(budget.flights).toBe(1);
  });

  test("crew roles are localized and names unique", () => {
    const crew = faker(1, "da").tour.crew();
    expect(crew[0]!.role).toBe("Turnéleder");
    expect(new Set(crew.map((c) => c.name)).size).toBe(5);
  });

  test("lineups are fictional, without repeats, with invented acts for invented festivals", () => {
    const { festival } = faker();
    const real = festival.lineup("Copenhell", { days: 8 });
    const artists = real.days.flatMap((d) => d.slots.map((s) => s.artist));
    expect(real.fictional).toBe(true);
    expect(real.invented).toBe(false);
    expect(new Set(artists).size).toBe(32);
    const invented = festival.lineup("Ragnarock Meadows");
    expect(invented.invented).toBe(true);
    const known = new Set(Object.values(artistsByGenre).flat());
    for (const slot of invented.days.flatMap((d) => d.slots)) expect(known.has(slot.artist)).toBe(false);
  });

  test("soundcheck times increase", () => {
    const log = faker(3, "da").soundcheck.log();
    const times = log.lines.map((l) => l.time);
    expect(times).toEqual([...times].sort());
    expect(log.text.split("\n")).toHaveLength(log.lines.length);
  });

  test("same seed and reseed give the same output, and templates work", () => {
    const a = faker(7);
    const first = [a.gig.show(), a.tour.run(), a.festival.lineup(), a.soundcheck.log()];
    a.seed(7);
    expect([a.gig.show(), a.tour.run(), a.festival.lineup(), a.soundcheck.log()]).toEqual(first);
    expect(a.template("{{gig.show.city}}|{{tour.budget.total}}")).toMatch(/.+\|\d+/);
  });
});
