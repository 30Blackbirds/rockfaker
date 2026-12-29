import { describe, expect, test } from "bun:test";
import { createRockstarFaker } from "../index.js";
import { HELP, run } from "./run.js";

describe("rockfaker command", () => {
  test("a bare module name lists that many rows, the same as the library", () => {
    const rows = JSON.parse(run(["users", "3", "--locale", "da"]));
    expect(rows).toEqual(createRockstarFaker({ seed: 42, locale: "da" }).users.users(3));
  });

  test("company is short for company.companies", () => {
    expect(run(["company", "2"])).toBe(run(["company.companies", "2"]));
    expect(JSON.parse(run(["company", "2"]))).toHaveLength(2);
  });

  test("any other method is called once per row", () => {
    const faker = createRockstarFaker({ seed: 7 });
    const names = [faker.person.fullName(), faker.person.fullName()];
    expect(JSON.parse(run(["person.fullName", "2", "--seed", "7"]))).toEqual(names);
  });

  test("a single-item method named after its module still gives one row per count", () => {
    expect(JSON.parse(run(["company.company", "3"]))).toHaveLength(3);
  });

  test("csv has a header, quotes commas and writes nested values as JSON", () => {
    const [header, first] = run(["users", "1", "--format", "csv"]).split("\n");
    expect(header).toStartWith("id,name,");
    expect(first).toContain('"{""street""');
    expect(run(["person.fullName", "1", "--format", "csv"]).split("\n")[0]).toBe("value");
  });

  test("sql writes one insert per row with quoted identifiers and escaped text", () => {
    const lines = run(["users", "200", "--format", "sql", "--table", "accounts"]).split("\n");
    expect(lines).toHaveLength(200);
    expect(lines[0]).toStartWith('INSERT INTO "accounts" ("id", "name", ');
    const quoted = lines.filter((line) => line.includes("''"));
    expect(quoted.every((line) => line.endsWith(");"))).toBe(true);
  });

  test("--list and --help", () => {
    expect(run(["--list"]).split("\n")).toContain("users.users");
    expect(run([])).toBe(HELP);
    expect(run(["users", "--help"])).toBe(HELP);
  });

  test("bad input is refused with a reason", () => {
    expect(() => run(["nope"])).toThrow("unknown method");
    expect(() => run(["users", "0"])).toThrow("count");
    expect(() => run(["users", "--format", "xml"])).toThrow("--format");
    expect(() => run(["users", "--table", "a;b"])).toThrow("--table");
    expect(() => run(["users", "--seed"])).toThrow("needs a value");
    expect(() => run(["users", "--loud", "1"])).toThrow("unknown option");
  });

  test("asking for more rows than there are names numbers the repeats", () => {
    for (const [target, key] of [["users", "email"], ["company", "name"]] as const) {
      const rows = JSON.parse(run([target, "2000", "--locale", "da"])) as Record<string, string>[];
      expect(rows).toHaveLength(2000);
      expect(new Set(rows.map((row) => row[key])).size).toBe(2000);
    }
  });
});
