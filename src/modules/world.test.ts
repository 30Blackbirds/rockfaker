import { describe, expect, it } from "bun:test";
import { ARTIST_GENRES, createRockstarFaker } from "../index.js";
import {
  artistsByGenre,
  festivals,
  moreStudios,
  musicAddresses,
  musicianNames,
  recordLabels,
} from "../locales/music-world.js";
import { famousStudios } from "../locales/famous-places.js";

const make = () => createRockstarFaker({ locale: "en", seed: 42 }).world;

const unique = (xs: string[]) => new Set(xs.map((x) => x.toLowerCase())).size === xs.length;

describe("world module", () => {
  it("is deterministic for a fixed seed", () => {
    const a = make();
    const b = make();
    expect(a.musician()).toEqual(b.musician());
    expect(a.artist("metal")).toBe(b.artist("metal"));
    expect(a.label()).toEqual(b.label());
    expect(a.festival()).toEqual(b.festival());
    expect(a.address()).toEqual(b.address());
  });

  it("does not disturb the draw sequence of other modules", () => {
    const withWorld = createRockstarFaker({ locale: "en", seed: 42 });
    const plain = createRockstarFaker({ locale: "en", seed: 42 });
    expect(withWorld.person.fullName()).toBe(plain.person.fullName());
  });

  it("has at least 100 unique musicians; only mononyms lack a last name", () => {
    expect(musicianNames.length).toBeGreaterThanOrEqual(100);
    const full = musicianNames.map((n) => (n.last === null ? n.first : `${n.first} ${n.last}`));
    expect(unique(full)).toBe(true);
    const mononyms = musicianNames.filter((n) => n.last === null).map((n) => n.first);
    expect([...mononyms].sort()).toEqual(["Morrissey", "MØ", "Prince", "Slash"].sort());
    expect(make().musicianName().length).toBeGreaterThan(0);
  });

  it("covers every genre with unique artists, 100+ in total", () => {
    const all = ARTIST_GENRES.flatMap((g) => artistsByGenre[g]);
    for (const g of ARTIST_GENRES) expect(artistsByGenre[g].length).toBeGreaterThan(10);
    expect(all.length).toBeGreaterThanOrEqual(100);
    // An artist may appear in two genres on purpose (Brian Eno, Muddy Waters); check within genres.
    for (const g of ARTIST_GENRES) expect(unique(artistsByGenre[g])).toBe(true);
    expect(artistsByGenre.blues).toContain(make().artist("blues"));
  });

  it("lists unique labels, extra studios and festivals", () => {
    expect(recordLabels.length).toBe(30);
    expect(unique(recordLabels.map((l) => l.name))).toBe(true);
    expect(unique(festivals.map((x) => x.name))).toBe(true);
    const known = new Set(famousStudios.map((s) => s.name.toLowerCase()));
    for (const s of moreStudios) expect(known.has(s.name.toLowerCase())).toBe(false);
    expect(festivals.filter((x) => x.name.startsWith("Desertfest")).length).toBe(1);
  });

  it("keeps corrected addresses and unique street entries", () => {
    const byName = new Map(musicAddresses.map((x) => [x.name, x.street]));
    expect(byName.get("Village Vanguard")).toBe("178 7th Avenue South");
    expect(byName.get("Electric Lady Studios")).toBe("52 West 8th Street");
    expect(byName.get("Whisky a Go Go")).toBe("8901 Sunset Boulevard");
    expect(byName.get("The Roxy Theatre")).toBe("9009 Sunset Boulevard");
    expect(byName.get("Stax Museum of American Soul Music")).toBe("926 East McLemore Avenue");
    expect(byName.get("Chess Records")).toBe("2120 South Michigan Avenue");
    expect(byName.get("Capitol Records Building")).toBe("1750 Vine Street");
    expect(byName.get("Blue Note Jazz Club")).toBe("131 West 3rd Street");
    expect(unique(musicAddresses.map((x) => x.name))).toBe(true);
    expect(make().address("studio").kind).toBe("studio");
  });
});
