import { describe, expect, it } from "bun:test";
import { createRockstarFaker } from "../index.js";

const make = (locale: "da" | "en" = "da") => createRockstarFaker({ locale, seed: 42 });

describe("industry module", () => {
  it("is deterministic for a fixed seed", () => {
    const a = make().industry;
    const b = make().industry;
    expect(a.band()).toEqual(b.band());
    expect(a.album()).toEqual(b.album());
    expect(a.tour()).toEqual(b.tour());
  });

  it("builds a band with 3-5 members and instruments", () => {
    const band = make().industry.band();
    expect(band.members.length).toBeGreaterThanOrEqual(3);
    expect(band.members.length).toBeLessThanOrEqual(5);
    for (const m of band.members) expect(m.instrument.length).toBeGreaterThan(0);
    expect(band.formedYear).toBeGreaterThanOrEqual(1965);
  });

  it("builds an album with unique, ordered tracks and valid ISRC codes", () => {
    const album = make("en").industry.album("Test Act");
    expect(album.artist).toBe("Test Act");
    expect(album.tracks.length).toBeGreaterThanOrEqual(8);
    expect(new Set(album.tracks.map((t) => t.title)).size).toBe(album.tracks.length);
    album.tracks.forEach((t, i) => {
      expect(t.number).toBe(i + 1);
      expect(t.isrc).toMatch(/^US-[A-Z]{3}-\d{2}-\d{5}$/);
      expect(t.bpm).toBeGreaterThanOrEqual(60);
      expect(t.durationSec).toBeGreaterThanOrEqual(150);
    });
  });

  it("uses the locale country code and mode words", () => {
    const f = make("da").industry;
    expect(f.isrc()).toMatch(/^DK-/);
    for (let i = 0; i < 10; i++) expect(f.key()).toMatch(/ (dur|mol)$/);
  });

  it("builds a tour with ordered ISO dates and a fixed start", () => {
    const tour = make().industry.tour({ shows: 8, startDate: "2027-03-01" });
    expect(tour.dates).toHaveLength(8);
    const dates = tour.dates.map((d) => d.date);
    expect([...dates].sort()).toEqual(dates);
    expect(dates[0] > "2027-03-01").toBe(true);
    for (const d of tour.dates) expect(d.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it("builds venues with capacities and glossary terms", () => {
    const f = make().industry;
    const venue = f.venue();
    expect(venue.capacity).toBeGreaterThan(0);
    expect(f.term().definition.length).toBeGreaterThan(0);
  });

  it("does not change existing education output", () => {
    const a = make();
    a.industry.band();
    const b = make();
    expect(a.education.courses(2)).not.toEqual([]);
    expect(make().education.courses(3)).toEqual(b.education.courses(3));
  });
});
