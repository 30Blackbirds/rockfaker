import { describe, expect, test } from "bun:test";
import { gearModels, PEDAL_ORDER } from "../locales/gear.js";
import { createRockstarFaker } from "../index.js";

const faker = (seed = 42, locale: "da" | "en" = "en") => createRockstarFaker({ seed, locale, refDate: "2026-01-01" });

describe("gear module", () => {
  test("pedalboards follow the signal chain", () => {
    const { gear } = faker();
    for (let i = 0; i < 200; i++) {
      const count = 1 + (i % 7);
      const slots = gear.pedalboard(count).map((pedal) => pedal.slot);
      expect(slots).toHaveLength(count);
      expect(slots).toEqual(PEDAL_ORDER.filter((slot) => slots.includes(slot)));
      expect(slots[0]).toBe("tuner");
      if (count > 1) expect(slots).toContain("drive");
    }
    expect(gear.pedalboard(99)).toHaveLength(7);
    expect(gear.pedalboard(0)).toHaveLength(1);
  });

  test("tunings follow the genre", () => {
    const { gear } = faker();
    for (let i = 0; i < 100; i++) {
      expect(["Drop C", "D standard", "Drop D", "Drop A#"]).toContain(gear.tuning("Thrash Metal").name);
      expect(["E standard", "Eb standard", "Drop D"]).toContain(gear.tuning("Classic Rock").name);
      expect(gear.guitar().tuning.notes).toHaveLength(6);
    }
  });

  test("returned tuning notes are a copy", () => {
    const { gear } = faker();
    gear.tuning("Grunge").notes.length = 0;
    for (let i = 0; i < 50; i++) expect(gear.tuning("Grunge").notes).toHaveLength(6);
  });

  test("rehearsal room kits grow with the room", () => {
    const { gear } = faker();
    const small = gear.rehearsalRoomKit({ size: "small" });
    const large = gear.rehearsalRoomKit({ size: "large" });
    expect(small.paChannels).toBeLessThan(large.paChannels);
    expect(small.drumKit.pieces).toBeLessThan(large.drumKit.pieces);
    expect(small.guitarAmps.length).toBeLessThan(large.guitarAmps.length);
    expect(large.bassAmp.watts).toBeGreaterThan(large.guitarAmps[0]!.watts);
  });

  test("no gear is newer than refDate", () => {
    const { gear } = faker();
    for (let i = 0; i < 100; i++) {
      for (const item of [gear.guitar(), gear.bass(), gear.amp(), gear.synth(), gear.drumKit(), gear.pedal()]) {
        expect(item.year).toBeLessThanOrEqual(2026);
      }
    }
  });

  test("riders and fault reports are localized", () => {
    expect(faker(1, "da").gear.rider("Velvet Wolves").note).toStartWith("Fiktiv");
    expect(faker(1, "en").gear.rider("Velvet Wolves").artist).toBe("Velvet Wolves");
    const report = faker(1, "da").gear.faultReport();
    expect(report.text.toLowerCase()).toBe(`${report.item}: ${report.issue}`.toLowerCase());
  });

  test("same seed and reseed give the same output", () => {
    const a = faker(7);
    const first = a.gear.rehearsalRoomKit();
    a.seed(7);
    expect(a.gear.rehearsalRoomKit()).toEqual(first);
    expect(faker(7).gear.rehearsalRoomKit()).toEqual(first);
  });

  test("works in templates", () => {
    expect(faker().template("{{gear.guitar.model}} / {{gear.faultReport.text}}")).toMatch(/.+ \/ .+: .+/);
  });
});

describe("real products", () => {
  test("maker, model, type and year belong together", () => {
    const { gear } = createRockstarFaker({ seed: 5, refDate: "2026-01-01" });
    for (let i = 0; i < 100; i++) {
      const guitar = gear.guitar();
      const real = gearModels.guitar.find((p) => p.brand === guitar.brandFamily && p.model === guitar.model);
      expect(real).toBeDefined();
      expect(guitar.year).toBeGreaterThanOrEqual(real!.since);
      expect([30, 50, 100]).toContain(gear.amp({ watts: [30, 50, 100][i % 3]! }).watts);
    }
  });
});
