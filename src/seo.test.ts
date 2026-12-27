import { describe, expect, test } from "bun:test";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const DOCS = join(import.meta.dir, "..", "docs");
// docs/api is generated and gets its tags from scripts/generate-api-docs.ts.
const pages = (readdirSync(DOCS, { recursive: true }) as string[]).filter(
  (file) => file.endsWith(".md") && !file.startsWith("api") && !file.startsWith(".vitepress") && !file.startsWith("public"),
);
const field = (page: string, name: string) =>
  new RegExp(`^---\\n(?:.*\\n)*?${name}: "(.+)"\\n`).exec(readFileSync(join(DOCS, page), "utf8"))?.[1] ?? "";

describe("search and share tags", () => {
  test.each(pages)("docs/%s has a title and a description of its own", (page) => {
    expect(field(page, "title").length).toBeGreaterThan(5);
    expect(field(page, "title").length).toBeLessThanOrEqual(55);
    expect(field(page, "description").length).toBeGreaterThan(40);
    expect(field(page, "description").length).toBeLessThanOrEqual(160);
  });

  test("no two pages share a title or a description", () => {
    for (const name of ["title", "description"]) {
      expect(new Set(pages.map((page) => field(page, name))).size).toBe(pages.length);
    }
  });
});
