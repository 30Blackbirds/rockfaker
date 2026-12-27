import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { createRockstarFaker, DEFAULT_REF_DATE, MODULE_NAMES } from "../index.js";
import type { ModuleOptions } from "./setup.js";

type Target = Record<string, unknown>;
const options: ModuleOptions = { seed: 1975, locale: "da", refDate: DEFAULT_REF_DATE };
const factory = (name: string) => `create${name[0]!.toUpperCase()}${name.slice(1)}`;

/** The result of a call without arguments, or the error it throws for missing ones. */
function call(target: Target, method: string): unknown {
  try {
    return (target[method] as () => unknown).call(target);
  } catch (error) {
    return `threw: ${(error as Error).message}`;
  }
}

describe("module entry points", () => {
  const { exports } = JSON.parse(readFileSync(new URL("../../package.json", import.meta.url), "utf8")) as {
    exports: Record<string, unknown>;
  };

  for (const name of MODULE_NAMES) {
    test(`rockfaker/${name} gives the same seeded output as the full faker`, async () => {
      expect(exports[`./${name}`]).toEqual({ types: `./dist/entries/${name}.d.ts`, import: `./dist/entries/${name}.js` });
      const entry = (await import(`./${name}.js`)) as Record<string, (o: ModuleOptions) => Target>;
      const sample = entry[factory(name)]!(options);
      const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(sample)).filter(
        (method) => method !== "constructor" && typeof sample[method] === "function",
      );
      expect(methods.length).toBeGreaterThan(0);
      for (const method of methods) {
        const alone = entry[factory(name)]!(options);
        const full = createRockstarFaker(options)[name] as unknown as Target;
        expect(call(alone, method)).toEqual(call(full, method));
      }
    });
  }
});
