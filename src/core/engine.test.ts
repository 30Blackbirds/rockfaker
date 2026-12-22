import { describe, expect, test } from "bun:test";
import { createRockstarFaker, DEFAULT_REF_DATE } from "../index.js";
import { Engine } from "./engine.js";

describe("engine foundations", () => {
  test("fork depends only on seed and label, not on earlier draws", () => {
    const untouched = new Engine(42).fork("drums");
    const played = new Engine(42);
    played.next();
    played.next();
    expect(played.fork("drums").next()).toBe(untouched.next());
  });

  test("forks with other labels or seeds give other streams", () => {
    const drums = new Engine(42).fork("drums").next();
    expect(new Engine(42).fork("bass").next()).not.toBe(drums);
    expect(new Engine(43).fork("drums").next()).not.toBe(drums);
  });

  test("drawing on a fork leaves the parent stream alone", () => {
    const parent = new Engine(1337);
    parent.fork("vocals").next();
    expect(parent.next()).toBe(new Engine(1337).next());
  });

  test("bool respects the edges", () => {
    const engine = new Engine(42);
    for (let i = 0; i < 100; i++) {
      expect(engine.bool(1)).toBe(true);
      expect(engine.bool(0)).toBe(false);
    }
  });

  test("multiple takes a fixed count or a range", () => {
    const engine = new Engine(42);
    expect(engine.multiple((i) => `Track ${i + 1}: Paranoid`, { count: 2 })).toEqual([
      "Track 1: Paranoid",
      "Track 2: Paranoid",
    ]);
    for (let i = 0; i < 50; i++) {
      const length = engine.multiple(() => "Riff", { count: [2, 4] }).length;
      expect(length).toBeGreaterThanOrEqual(2);
      expect(length).toBeLessThanOrEqual(4);
    }
  });

  test("unique returns distinct items", () => {
    const engine = new Engine(42);
    const members = engine.unique(() => engine.pick(["Ozzy", "Tony", "Geezer", "Bill"]), { count: 4 });
    expect(new Set(members).size).toBe(4);
  });

  test("unique compares objects by value or by key", () => {
    const engine = new Engine(42);
    expect(() => engine.unique(() => ({ name: "Lemmy" }), { count: 2 })).toThrow("Encore refused");
    let n = 0;
    expect(() => engine.unique(() => ({ name: "Lemmy", take: n++ }), { count: 2, key: (m) => m.name })).toThrow(
      "Encore refused",
    );
  });

  test("weightedPick never picks a zero weight entry", () => {
    const engine = new Engine(42);
    for (let i = 0; i < 100; i++) {
      expect(engine.weightedPick([{ value: "Triangle solo", weight: 0 }, { value: "Guitar solo", weight: 1 }])).toBe(
        "Guitar solo",
      );
    }
  });
});

describe("faker template and refDate", () => {
  test("template fills placeholders reproducibly", () => {
    const text = "{{band.name}} live at {{ world.festival.name }}";
    const first = createRockstarFaker({ locale: "en", seed: 42 }).template(text);
    expect(first).toBe(createRockstarFaker({ locale: "en", seed: 42 }).template(text));
    expect(first).not.toContain("{{");
  });

  test("template rejects unknown or unsafe paths", () => {
    const faker = createRockstarFaker({ seed: 42 });
    for (const bad of ["{{kazoo.solo}}", "{{band.kazoo}}", "{{band.constructor}}", "{{world.festival}}"]) {
      expect(() => faker.template(bad)).toThrow("Missed cue");
    }
  });

  test("refDate is fixed by default and can be set", () => {
    expect(createRockstarFaker().refDate.toISOString()).toBe(DEFAULT_REF_DATE);
    expect(createRockstarFaker({ refDate: "1969-08-15T00:00:00.000Z" }).refDate.getUTCFullYear()).toBe(1969);
    expect(() => createRockstarFaker({ refDate: "Tuesday's Gone" })).toThrow("Off beat");
  });
});
