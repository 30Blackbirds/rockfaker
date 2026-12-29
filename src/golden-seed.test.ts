import { createHash } from "node:crypto";
import { describe, expect, test } from "bun:test";
import { createRockstarFaker } from "./index.js";

/**
 * Golden-seed guard: the output of every public method for a fixed seed must not drift.
 * A failing hash names the module.method whose draw order or data changed. If the change is
 * intentional (new data, new draw order), update the snapshot and treat it as a breaking
 * change for consumers that pin seed output (tests, demos, Mockoon fixtures).
 */

const SEEDS = [1, 42, 1337, 31337] as const;
const LOCALES = ["da", "en", "sv"] as const;
const CALLS_PER_METHOD = 5;

type Faker = ReturnType<typeof createRockstarFaker>;
type ModuleName = "person" | "band" | "education" | "industry" | "places" | "intranet" | "world" | "time" | "handle" | "catalog" | "gear" | "gig" | "tour" | "festival" | "soundcheck" | "fans" | "community" | "shop" | "business" | "address" | "users" | "string" | "number" | "date" | "phone" | "lorem" | "company" | "messages" | "events" | "workspace";
const MODULES: ModuleName[] = ["person", "band", "education", "industry", "places", "intranet", "world", "time", "handle", "catalog", "gear", "gig", "tour", "festival", "soundcheck", "fans", "community", "shop", "business", "address", "users", "string", "number", "date", "phone", "lorem", "company", "messages", "events", "workspace"];

/** Arguments for methods that have required parameters. Methods not listed are called with none. */
const ARGS: Record<string, (i: number) => unknown[]> = {
  "education.course": (i) => [i],
  "education.courses": () => [3],
  "education.organisations": () => [2],
  "education.members": () => ["org-1", 4],
  "education.lessons": () => ["course-1", 3],
  "education.quiz": () => ["lesson-1"],
  "education.attempts": () => ["quiz-1", ["member-1", "member-2"]],
  "time.relative": () => ["3 weeks ago"],
  "places.kindLabel": () => ["rehearsal_room"],
  "places.roleLabel": () => ["owner"],
  "places.rooms": () => ["rehearsal_room", 2],
  "date.between": () => [{ from: "2020-01-01", to: "2025-01-01" }],
};

/** Methods that are not data draws or that take arguments the table above cannot express. */
const SKIP = new Set(["education.attempts", "education.members", "places.room"]);

function methodNames(target: object): string[] {
  const names = new Set<string>();
  for (let proto = Object.getPrototypeOf(target); proto && proto !== Object.prototype; proto = Object.getPrototypeOf(proto)) {
    for (const name of Object.getOwnPropertyNames(proto)) {
      if (name !== "constructor" && typeof (target as Record<string, unknown>)[name] === "function") names.add(name);
    }
  }
  return [...names].sort();
}

function hash(value: unknown): string {
  return createHash("sha256").update(JSON.stringify(value) ?? "undefined").digest("hex").slice(0, 12);
}

function snapshot(locale: (typeof LOCALES)[number], seed: number): Record<string, string> {
  const result: Record<string, string> = {};
  for (const moduleName of MODULES) {
    // Fresh faker per method, so one method's draws never shift another method's output.
    const probe: Faker = createRockstarFaker({ locale, seed });
    for (const method of methodNames(probe[moduleName])) {
      const key = `${moduleName}.${method}`;
      if (SKIP.has(key)) continue;
      const faker = createRockstarFaker({ locale, seed });
      const target = faker[moduleName] as unknown as Record<string, (...args: unknown[]) => unknown>;
      const outputs: unknown[] = [];
      for (let i = 0; i < CALLS_PER_METHOD; i++) {
        const args = ARGS[key]?.(i) ?? [];
        try {
          outputs.push(target[method]!(...args));
        } catch (error) {
          outputs.push(`ERROR:${(error as Error).message}`);
        }
      }
      result[key] = hash(outputs);
    }
  }
  return result;
}

describe("golden seed output", () => {
  for (const locale of LOCALES) {
    for (const seed of SEEDS) {
      test(`${locale} seed ${seed}`, () => {
        expect(snapshot(locale, seed)).toMatchSnapshot();
      });
    }
  }

  test("same seed gives identical output twice", () => {
    expect(snapshot("da", 42)).toEqual(snapshot("da", 42));
  });

  test("different seeds give different output", () => {
    const a = snapshot("en", 1);
    const b = snapshot("en", 42);
    const differing = Object.keys(a).filter((key) => a[key] !== b[key]);
    expect(differing.length).toBeGreaterThan(Object.keys(a).length / 2);
  });
});
