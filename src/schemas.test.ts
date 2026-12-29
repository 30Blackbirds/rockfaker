import { describe, expect, test } from "bun:test";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import Ajv2020 from "ajv/dist/2020.js";
import { createRockstarFaker } from "./index.js";

const ROOT = join(import.meta.dir, "..");
const readJson = (path: string) => JSON.parse(readFileSync(join(ROOT, path), "utf8"));

const ajv = new Ajv2020({ strict: true, allowUnionTypes: true, allErrors: true });
const names = readdirSync(join(ROOT, "schemas")).map((file) => file.replace(".schema.json", ""));
const validators = new Map(names.map((name) => [name, ajv.compile(readJson(`schemas/${name}.schema.json`))]));

/** Null when the value matches the schema, otherwise what is wrong. */
function errors(name: string, value: unknown) {
  const validate = validators.get(name)!;
  return validate(value) ? null : validate.errors;
}

/** Which schema describes each committed fixture. A new fixture must be added here. */
const FIXTURE_SCHEMAS: [RegExp, string][] = [
  [/^manifest\.json$/, "manifest"],
  [/^education\/courses\./, "courses"],
  [/^education\/demo\./, "demo"],
  [/^gigs\/gigs\./, "gigs"],
  [/^shop\/products\./, "products"],
  [/^users\/users\./, "users"],
  [/^companies\/companies\./, "companies"],
  [/^messages\/messages\./, "messages"],
  [/^events\/events\./, "events"],
  [/^workspace\/workspace\./, "workspace"],
  [/^places\/famous-places\.json$/, "famous-places"],
  [/^places\/places\./, "places"],
  [/^places\/intranet\./, "intranet"],
];

const fixtures = (readdirSync(join(ROOT, "fixtures"), { recursive: true }) as string[]).filter((file) =>
  file.endsWith(".json"),
);

describe("fixture schemas", () => {
  test.each(fixtures)("fixtures/%s matches its schema", (file) => {
    const match = FIXTURE_SCHEMAS.find(([pattern]) => pattern.test(file));
    expect(match).toBeDefined();
    expect(errors(match![1], readJson(`fixtures/${file}`))).toBeNull();
  });

  // Other seeds and locales reach values the committed fixtures do not happen to contain.
  test.each(["da", "sv", "en"] as const)("generated %s data matches for other seeds", (locale) => {
    const _meta = { seed: 1, locale, generator: "test" };
    for (let seed = 1; seed <= 25; seed++) {
      const faker = createRockstarFaker({ locale, seed });
      expect(errors("courses", faker.education.courses(5))).toBeNull();
      expect(errors("demo", { _meta, ...faker.education.demoBundle() })).toBeNull();
      expect(errors("gigs", [faker.gig.show(), faker.gig.show()])).toBeNull();
      expect(errors("products", faker.shop.products(20))).toBeNull();
      expect(errors("users", faker.users.users(20))).toBeNull();
      expect(errors("companies", faker.company.companies(20))).toBeNull();
      expect(errors("messages", faker.messages.messages(20))).toBeNull();
      expect(errors("events", faker.events.events(20))).toBeNull();
      const { places } = faker.places.demoBundle();
      expect(errors("intranet", { _meta: { ..._meta, dayOffsets: "x" }, ...faker.intranet.demoBundle(places) })).toBeNull();
    }
  });

  test("rejects a missing field, an unknown field and a wrong value", () => {
    const [product] = readJson("fixtures/shop/products.seed-42.json");
    const { sku: _sku, ...withoutSku } = product;
    expect(errors("products", [product])).toBeNull();
    expect(errors("products", [withoutSku])).not.toBeNull();
    expect(errors("products", [{ ...product, encore: true }])).not.toBeNull();
    expect(errors("products", [{ ...product, category: "kazoo" }])).not.toBeNull();
  });
});
