import { describe, expect, test } from "bun:test";
import { createRockstarFaker } from "../index.js";

const faker = (seed = 42, locale: "da" | "en" = "en") => createRockstarFaker({ seed, locale, refDate: "2026-01-01" });

describe("catalog module", () => {
  test("albums are coherent for every genre in both locales", () => {
    for (const locale of ["da", "en"] as const) {
      const { catalog } = faker(42, locale);
      for (let i = 0; i < 200; i++) {
        const album = catalog.album();
        expect(album.releaseDate.weekday).toBe("friday");
        expect(album.releaseDate.date <= "2026-01-01").toBe(true);
        expect(album.tracks.map((t) => t.number)).toEqual(album.tracks.map((_, n) => n + 1));
        expect(new Set(album.tracks.map((t) => t.title)).size).toBe(album.tracks.length);
        expect(album.durationMin).toBeGreaterThan(0);
        if (album.format.kind === "CD" || album.format.kind === "WAV") expect(album.format.variant).toBeNull();
        if (album.format.kind === '7"') expect(album.tracks).toHaveLength(2);
      }
    }
  });

  test("tracks have roles by position", () => {
    const tracks = faker().catalog.tracklist({ genre: "Progressive Rock", count: 10 });
    expect(tracks[0]!.role).toBe("opener");
    expect(tracks[9]!.role).toBe("closer");
    expect(tracks[8]!.role).toBe("epic");
    expect(tracks[8]!.durationSec).toBe(840);
    expect([tracks[4]!.role, tracks[5]!.role]).toContain("ballad");
  });

  test("discography rises in time and changes labels", () => {
    for (const genre of ["Grunge", "Hygge Pop"]) {
      const albums = faker().catalog.discography("Velvet Wolves", { albums: 5, genre });
      const years = albums.map((a) => a.year);
      expect(years).toEqual([...years].sort((a, b) => a - b));
      expect(new Set(years).size).toBe(5);
      expect(years[4]!).toBeLessThan(2026);
      expect(albums[0]!.label).not.toBe(albums[1]!.label);
      expect(albums[1]!.label).toBe(albums[3]!.label);
      expect(albums[4]!.label).not.toBe(albums[3]!.label);
      expect(albums.every((a) => a.artist === "Velvet Wolves")).toBe(true);
    }
  });

  test("blurbs name the album and artist and come from fictional magazines", () => {
    const blurb = faker().catalog.reviewBlurb({ title: "Iron Sermon", artist: "Velvet Wolves" });
    expect(blurb.text).toContain("Iron Sermon");
    expect(blurb.text).not.toContain("{");
    expect(blurb.publication.length).toBeGreaterThan(0);
  });

  test("credits are filled in, and the module keeps to its own stream", () => {
    const untouched = faker().band.name();
    const f = faker();
    const credits = f.catalog.credits();
    expect(Object.values(credits).every((value) => value.length > 0)).toBe(true);
    expect(f.band.name()).toBe(untouched);
    expect(f.seed(42).catalog.credits()).toEqual(credits);
  });
});
