import { createRockstarFaker } from "../index.js";
import { findArtist } from "../core/artists.js";
import { describe, expect, test } from "bun:test";
import { createRockstarFaker } from "../index.js";

const faker = (seed = 42, locale: "da" | "en" = "en") => createRockstarFaker({ seed, locale, refDate: "2026-01-01" });

describe("catalog module", () => {
  test("albums are coherent for every genre in both locales", () => {
    for (const locale of ["da", "en"] as const) {
      const { catalog } = faker(42, locale);
      for (let i = 0; i < 200; i++) {
        const album = catalog.album();
        expect(findArtist(album.artist)!.albums.map((a) => a.title)).toContain(album.title);
        expect(album.releaseDate.date <= "2026-01-01").toBe(true);
        expect(album.tracks.map((t) => t.number)).toEqual(album.tracks.map((_, n) => n + 1));
        expect(new Set(album.tracks.map((t) => t.title)).size).toBe(album.tracks.length);
        expect(album.durationMin).toBeGreaterThan(0);
        if (album.format.kind === "CD" || album.format.kind === "WAV") expect(album.format.variant).toBeNull();
        expect(album.format.kind).not.toBe('7"');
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

  test("discography is the band's real albums, oldest first", () => {
    const albums = faker().catalog.discography("Nirvana", { albums: 3 });
    expect(albums.map((a) => a.title)).toEqual(["Bleach", "Nevermind", "In Utero"]);
    expect(albums[1]!.year).toBe(1991);
    expect(albums[1]!.tracks[0]!.title).toBe("Smells Like Teen Spirit");
    const borrowed = faker().catalog.discography("Velvet Wolves", { genre: "Grunge" });
    expect(borrowed.every((a) => a.artist === "Velvet Wolves")).toBe(true);
    expect(() => createRockstarFaker({ refDate: "1960-01-01" }).catalog.album()).toThrow("Too early");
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
