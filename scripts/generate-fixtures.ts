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

const EXPLAINERS_TENANT_ID = "00000000-0000-4000-8000-000000000001";
const EXPLAINERS_BRAND_KEY = "pk_live_explainers";
const MOCK_PORT = 4010;
const BACKTONE_LOCALES = ["da", "en"] as const;

function writeJson(relativePath: string, value: unknown): void {
  const absolutePath = join(FIXTURES, relativePath);
  mkdirSync(dirname(absolutePath), { recursive: true });
  writeFileSync(absolutePath, `${JSON.stringify(value, null, 2)}\n`, "utf8");
}

function generate(seed: number) {
  const faker = createRockstarFaker({ locale: "da", seed });
  const courses = faker.education.courses(COURSE_COUNT);

  const tokens = {
    colors: {
      primary: "#0059b3",
      primary_light: "#3381cc",
      primary_dark: "#003a7a",
      on_primary: "#ffffff",
      background: "#ffffff",
      text: "#212529",
    },
    fonts: {
      display: "IBM Plex Sans",
      body: "IBM Plex Sans",
    },
    assets: {
      logo_url: "https://cdn.example.com/tenants/explainers/logo-light.svg",
      logo_dark_url: "https://cdn.example.com/tenants/explainers/logo-dark.svg",
      favicon_url: "https://cdn.example.com/tenants/explainers/favicon.ico",
      og_image_url: "https://cdn.example.com/tenants/explainers/og.png",
    },
    version: 1,
    published_at: "2026-06-01T12:00:00.000Z",
  };

  const tenantBootstrap = {
    tenant: {
      id: EXPLAINERS_TENANT_ID,
      slug: "explainers",
      status: "active",
      primaryDomain: "explainers.dk",
      orgId: EXPLAINERS_TENANT_ID,
      brandTokensRef: EXPLAINERS_BRAND_KEY,
    },
    brandTokensUrl: `http://localhost:${MOCK_PORT}/k/${EXPLAINERS_BRAND_KEY}/tokens.json`,
    courses,
    _meta: {
      seed,
      locale: "da",
      generator: "rockfaker/scripts/generate-fixtures.ts",
    },
  };

  writeJson("manifest.json", {
    seed,
    locale: "da",
    courseCount: COURSE_COUNT,
    generatedAt: new Date().toISOString(),
    generator: "scripts/generate-fixtures.ts",
  });

  writeJson("etude/tokens.explainers.json", tokens);
  writeJson("etude/courses.seed-42.json", courses);
  writeJson("etude/tenant-bootstrap.json", tenantBootstrap);

  // Separate faker instance so the existing fixtures above stay byte-identical.
  const demoFaker = createRockstarFaker({ locale: "da", seed });
  writeJson(`education/demo.seed-${seed}.json`, {
    _meta: { seed, locale: "da", generator: "rockfaker/scripts/generate-fixtures.ts" },
    ...demoFaker.education.demoBundle(),
  });

  writeBacktone(seed);

  return { courses, tokens, tenantBootstrap };
}

/**
 * Backtone places (studio houses, rehearsal-room associations, bands) per locale, plus the list
 * of real famous places. The Go backend reads these files; it cannot import TypeScript.
 */
function writeBacktone(seed: number): void {
  for (const locale of BACKTONE_LOCALES) {
    // One faker per file so each file depends only on its own seed and locale.
    const { places } = createRockstarFaker({ locale, seed });
    writeJson(`backtone/places.${locale}.seed-${seed}.json`, {
      _meta: { seed, locale, generator: "rockfaker/scripts/generate-fixtures.ts" },
      labels: {
        kinds: Object.fromEntries(PLACE_KINDS.map((kind) => [kind, places.kindLabel(kind)])),
        roles: Object.fromEntries(
          PLACE_KINDS.map((kind) => [kind, Object.fromEntries(PLACE_ROLES.map((role) => [role, places.roleLabel(role, kind)]))]),
        ),
      },
      actors: backtoneActors(locale, seed),
      ...places.demoBundle(),
    });
    // Built on the same demo places, so ids match; its own faker keeps the places file unchanged.
    const { intranet } = createRockstarFaker({ locale, seed });
    writeJson(`backtone/intranet.${locale}.seed-${seed}.json`, {
      _meta: { seed, locale, generator: "rockfaker/scripts/generate-fixtures.ts", dayOffsets: "relative to the test's today" },
      ...intranet.demoBundle(createRockstarFaker({ locale, seed }).places.demoBundle().places),
    });
  }
  writeJson("backtone/famous-places.json", createRockstarFaker({ seed }).places.famous());
}

/**
 * Fixed sign-in identities for Backtone tests: ids end in b1..b4 and never change; names come
 * from the seeded list of world-famous musicians. owner and tenant hold those roles at place-1.
 */
function backtoneActors(locale: (typeof BACKTONE_LOCALES)[number], seed: number) {
  const roles = ["owner", "tenant", "outsider", "team"] as const;
  const names = createRockstarFaker({ locale, seed }).engine.shuffle(worldNames);
  return roles.map((role, index) => ({
    id: `00000000-0000-4000-8000-0000000000b${index + 1}`,
    role,
    name: names[index],
    email: `${slugify(names[index]).replace(/-/g, ".")}@backtone.example.test`,
    ...(role === "owner" || role === "tenant" ? { placeId: "place-1" } : {}),
  }));
}

function checkMode(): boolean {
  const paths = [
    join(FIXTURES, "etude/courses.seed-42.json"),
    join(FIXTURES, `education/demo.seed-${DEFAULT_SEED}.json`),
    ...BACKTONE_LOCALES.map((locale) => join(FIXTURES, `backtone/places.${locale}.seed-${DEFAULT_SEED}.json`)),
    ...BACKTONE_LOCALES.map((locale) => join(FIXTURES, `backtone/intranet.${locale}.seed-${DEFAULT_SEED}.json`)),
    join(FIXTURES, "backtone/famous-places.json"),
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
