#!/usr/bin/env bun
/**
 * Regenerates committed JSON fixtures from rockfaker (seeded, reproducible).
 * Mockoon environments serve these files over HTTP for local integration dev.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createRockstarFaker, PLACE_KINDS, PLACE_ROLES } from "../src/index.js";
import { slugify } from "../src/core/text.js";
import { worldNames } from "../src/locales/world-names.js";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const FIXTURES = join(ROOT, "fixtures");
const DEFAULT_SEED = 42;
const COURSE_COUNT = 10;

const LIST_COUNT = 10;
const PLACE_LOCALES = ["da", "en"] as const;

function writeJson(relativePath: string, value: unknown): void {
  const absolutePath = join(FIXTURES, relativePath);
  mkdirSync(dirname(absolutePath), { recursive: true });
  writeFileSync(absolutePath, `${JSON.stringify(value, null, 2)}\n`, "utf8");
}

function generate(seed: number) {
  const faker = createRockstarFaker({ locale: "da", seed });
  const courses = faker.education.courses(COURSE_COUNT);

  writeJson("manifest.json", {
    seed,
    locale: "da",
    courseCount: COURSE_COUNT,
    generator: "scripts/generate-fixtures.ts",
  });

  writeJson(`education/courses.seed-${seed}.json`, courses);

  // Separate faker instance so the existing fixtures above stay byte-identical.
  const demoFaker = createRockstarFaker({ locale: "da", seed });
  writeJson(`education/demo.seed-${seed}.json`, {
    _meta: { seed, locale: "da", generator: "rockfaker/scripts/generate-fixtures.ts" },
    ...demoFaker.education.demoBundle(),
  });

  writePlaces(seed);

  // English lists for the HTTP mock; one faker per file keeps them independent.
  const gigs = createRockstarFaker({ locale: "en", seed }).gig;
  writeJson(`gigs/gigs.seed-${seed}.json`, Array.from({ length: LIST_COUNT }, () => gigs.show()));
  writeJson(`shop/products.seed-${seed}.json`, createRockstarFaker({ locale: "en", seed }).shop.products(LIST_COUNT));
  writeJson(`users/users.seed-${seed}.json`, createRockstarFaker({ locale: "en", seed }).users.users(LIST_COUNT));
  writeJson(`companies/companies.seed-${seed}.json`, createRockstarFaker({ locale: "en", seed }).company.companies(LIST_COUNT));
  writeJson(`messages/messages.seed-${seed}.json`, createRockstarFaker({ locale: "en", seed }).messages.messages(LIST_COUNT));
  writeJson(`events/events.seed-${seed}.json`, createRockstarFaker({ locale: "en", seed }).events.events(LIST_COUNT));
  writeJson(`workspace/workspace.seed-${seed}.json`, createRockstarFaker({ locale: "en", seed }).workspace.workspace());
}

/**
 * Places (studio houses, rehearsal-room associations, bands) per locale, plus the list of real
 * famous places, as JSON for backends that cannot import TypeScript.
 */
function writePlaces(seed: number): void {
  for (const locale of PLACE_LOCALES) {
    // One faker per file so each file depends only on its own seed and locale.
    const { places } = createRockstarFaker({ locale, seed });
    writeJson(`places/places.${locale}.seed-${seed}.json`, {
      _meta: { seed, locale, generator: "rockfaker/scripts/generate-fixtures.ts" },
      labels: {
        kinds: Object.fromEntries(PLACE_KINDS.map((kind) => [kind, places.kindLabel(kind)])),
        roles: Object.fromEntries(
          PLACE_KINDS.map((kind) => [kind, Object.fromEntries(PLACE_ROLES.map((role) => [role, places.roleLabel(role, kind)]))]),
        ),
      },
      actors: placeActors(locale, seed),
      ...places.demoBundle(),
    });
    // Built on the same demo places, so ids match; its own faker keeps the places file unchanged.
    const { intranet } = createRockstarFaker({ locale, seed });
    writeJson(`places/intranet.${locale}.seed-${seed}.json`, {
      _meta: { seed, locale, generator: "rockfaker/scripts/generate-fixtures.ts", dayOffsets: "relative to the test's today" },
      ...intranet.demoBundle(createRockstarFaker({ locale, seed }).places.demoBundle().places),
    });
  }
  writeJson("places/famous-places.json", createRockstarFaker({ seed }).places.famous());
}

/**
 * Fixed sign-in identities for tests: ids end in b1..b4 and never change; names come
 * from the seeded list of world-famous musicians. owner and tenant hold those roles at place-1.
 */
function placeActors(locale: (typeof PLACE_LOCALES)[number], seed: number) {
  const roles = ["owner", "tenant", "outsider", "team"] as const;
  const names = createRockstarFaker({ locale, seed }).engine.shuffle(worldNames);
  return roles.map((role, index) => ({
    id: `00000000-0000-4000-8000-0000000000b${index + 1}`,
    role,
    name: names[index],
    email: `${slugify(names[index]).replace(/-/g, ".")}@places.example.test`,
    ...(role === "owner" || role === "tenant" ? { placeId: "place-1" } : {}),
  }));
}

function checkMode(): boolean {
  const paths = [
    join(FIXTURES, "manifest.json"),
    join(FIXTURES, `education/courses.seed-${DEFAULT_SEED}.json`),
    join(FIXTURES, `education/demo.seed-${DEFAULT_SEED}.json`),
    ...PLACE_LOCALES.map((locale) => join(FIXTURES, `places/places.${locale}.seed-${DEFAULT_SEED}.json`)),
    ...PLACE_LOCALES.map((locale) => join(FIXTURES, `places/intranet.${locale}.seed-${DEFAULT_SEED}.json`)),
    join(FIXTURES, "places/famous-places.json"),
    join(FIXTURES, `gigs/gigs.seed-${DEFAULT_SEED}.json`),
    join(FIXTURES, `shop/products.seed-${DEFAULT_SEED}.json`),
    join(FIXTURES, `users/users.seed-${DEFAULT_SEED}.json`),
    join(FIXTURES, `companies/companies.seed-${DEFAULT_SEED}.json`),
    join(FIXTURES, `messages/messages.seed-${DEFAULT_SEED}.json`),
    join(FIXTURES, `events/events.seed-${DEFAULT_SEED}.json`),
    join(FIXTURES, `workspace/workspace.seed-${DEFAULT_SEED}.json`),
  ];
  const expected = paths.map((path) => readFileSync(path, "utf8"));
  generate(DEFAULT_SEED);
  const actual = paths.map((path) => readFileSync(path, "utf8"));
  if (expected.some((text, i) => text !== actual[i])) {
    console.error("fixtures:check failed — run `bun run fixtures:gen` and commit changes");
    process.exit(1);
  }
  console.log("fixtures:check OK");
  return true;
}

const isCheck = process.argv.includes("--check");

if (isCheck) {
  checkMode();
} else {
  generate(DEFAULT_SEED);
  console.log(`Fixtures written to ${FIXTURES} (seed=${DEFAULT_SEED})`);
}
