import { describe, expect, test } from "bun:test";
import { createRockstarFaker } from "../index.js";

describe("handle module", () => {
  test("every generated host is under example.test", () => {
    for (const locale of ["da", "en"] as const) {
      const { handle } = createRockstarFaker({ locale, seed: 42 });
      for (let i = 0; i < 100; i++) {
        expect(handle.email()).toMatch(/^[a-z]+@[a-z0-9-]+\.example\.test$/);
        for (const url of [handle.bandPage(), handle.setlistUrl(), handle.ticketUrl()]) {
          expect(new URL(url).hostname.endsWith(".example.test")).toBe(true);
        }
        expect(handle.stageHandle()).toMatch(/^[a-z0-9_]+$/);
        expect(handle.hashtag()).toMatch(/^#[a-z0-9]+$/);
      }
    }
  });

  test("names are slugged safely, whatever is passed in", () => {
    const { handle } = createRockstarFaker({ seed: 42 });
    expect(handle.email({ for: "Mø & The Ørsted", role: "booking" })).toBe("booking@moe-the-oersted.example.test");
    expect(handle.bandPage("evil.com/@x", "tour")).toBe("https://evil-com-x.example.test/tour");
    expect(handle.email({ for: "!!!", role: "merch" })).toBe("merch@b-side.example.test");
    expect(handle.hashtag("Wacken Open Air", 2027)).toBe("#wackenopenair2027");
  });

  test("avatar seed depends only on the person id", () => {
    const first = createRockstarFaker({ seed: 1 }).handle.avatarSeed("member-1");
    expect(createRockstarFaker({ seed: 2 }).handle.avatarSeed("member-1")).toBe(first);
    expect(first).toMatch(/^(amp|pedalboard|vinyl|cassette)-[0-9a-z]+$/);
  });

  test("own stream, restarted on reseed and kept across setLocale", () => {
    const untouched = createRockstarFaker({ seed: 42 }).band.name();
    const faker = createRockstarFaker({ seed: 42 });
    const first = faker.handle.stageHandle();
    expect(faker.band.name()).toBe(untouched);
    expect(faker.seed(42).handle.stageHandle()).toBe(first);
    const second = faker.handle.stageHandle();
    const other = createRockstarFaker({ seed: 42 });
    other.handle.stageHandle();
    expect(other.setLocale("en").handle.stageHandle()).toBe(second);
  });
});
