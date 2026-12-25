import { describe, expect, test } from "bun:test";
import { genreEras } from "../locales/eras.js";
import { fanWords, TASTE_ERAS } from "../locales/fans.js";
import { ARTIST_GENRES } from "../locales/music-world.js";
import { createRockstarFaker } from "../index.js";

const faker = (seed = 42, locale: "da" | "en" = "en") => createRockstarFaker({ seed, locale, refDate: "2026-01-01" });

describe("fans and community", () => {
  test("the favourite era belongs to the highest rated genre", () => {
    const { fans } = faker();
    for (let i = 0; i < 200; i++) {
      const { taste, favouriteEra, firstGig, email } = fans.profile();
      const best = Math.max(...ARTIST_GENRES.map((g) => taste[g]));
      const tops = ARTIST_GENRES.filter((g) => taste[g] === best);
      expect(tops.some((g) => TASTE_ERAS[g].includes(favouriteEra.genre))).toBe(true);
      expect(genreEras[favouriteEra.genre]).toEqual([favouriteEra.from, favouriteEra.to]);
      expect(firstGig.year).toBeLessThan(2026);
      expect(email.endsWith("@example.test")).toBe(true);
    }
  });

  test("every taste era is a known era", () => {
    for (const era of Object.values(TASTE_ERAS).flat()) expect(genreEras[era]).toBeDefined();
  });

  test("reviews name their target as written", () => {
    const { fans } = faker();
    for (let i = 0; i < 50; i++) {
      const review = fans.review({ target: "Velvet $& Wolves", kind: i % 2 ? "gig" : "album" });
      expect(review.text).toContain("Velvet $& Wolves");
      expect(review.rating).toBeGreaterThanOrEqual(1);
      expect(review.rating).toBeLessThanOrEqual(6);
    }
    expect(() => fans.review({ kind: "nope" as "gig" })).toThrow("unknown review kind");
  });

  test("merch orders add up, size only what is worn and ship to example.test", () => {
    const { fans } = faker();
    for (let i = 0; i < 200; i++) {
      const order = fans.merchOrder();
      expect(order.total).toBe(order.items.reduce((sum, item) => sum + item.quantity * item.price, 0));
      expect(new Set(order.items.map((item) => item.kind)).size).toBe(order.items.length);
      for (const item of order.items) expect(item.size === null).toBe(item.kind === "tote" || item.kind === "vinyl");
      expect(order.shipTo.email.endsWith("@example.test")).toBe(true);
    }
  });

  test("chat stays in its room and follows the locale", () => {
    const { community } = faker(7, "da");
    for (const room of ["tour", "label", "fans"] as const) {
      const message = community.message(room);
      expect(fanWords.da.chat[room]).toContain(message.text);
    }
    expect(fanWords.da.threads.flatMap((t) => t.titles)).toContain(community.thread().title);
    expect(() => community.message("kitchen" as "tour")).toThrow("unknown room kind");
  });

  test("reseeding repeats the same fans", () => {
    const rock = faker();
    const first = rock.fans.profile();
    expect(rock.fans.profile()).not.toEqual(first);
    rock.seed(42);
    expect(rock.fans.profile()).toEqual(first);
  });
});
