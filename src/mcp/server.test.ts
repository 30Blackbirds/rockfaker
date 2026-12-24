import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, test } from "bun:test";
import pkg from "../../package.json";
import { createRockstarFaker } from "../index.js";
import { HIDDEN_METHODS } from "../core/hidden-methods.js";
import { handleLine, listMethods, SERVER_VERSION } from "./server.js";

const rpc = (method: string, params?: unknown, id: number | undefined = 1) =>
  handleLine(JSON.stringify({ jsonrpc: "2.0", id, method, params }));

type ToolResult = { content: { text: string }[]; isError?: boolean };
const call = (name: string, args: unknown) => rpc("tools/call", { name, arguments: args })!.result as ToolResult;
const data = (args: unknown) => JSON.parse(call("generate", args).content[0]!.text);

describe("mcp server", () => {
  test("handshake, ping and tool list", () => {
    const init = rpc("initialize", { protocolVersion: "2025-06-18" })!.result as Record<string, unknown>;
    expect(init.protocolVersion).toBe("2025-06-18");
    expect((rpc("initialize", { protocolVersion: "1999-01-01" })!.result as typeof init).protocolVersion).toBe("2025-11-25");
    expect(rpc("ping")!.result).toEqual({});
    const tools = (rpc("tools/list")!.result as { tools: { name: string }[] }).tools;
    expect(tools.map((t) => t.name)).toEqual(["list_methods", "generate"]);
    expect(SERVER_VERSION).toBe(pkg.version);
  });

  test("protocol errors and notifications", () => {
    expect(handleLine(JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }))).toBeNull();
    expect(rpc("server/discover")!.error!.code).toBe(-32601);
    expect(rpc("tools/call", { name: "smash_guitar" })!.error!.code).toBe(-32602);
    expect(handleLine("{")!.error!.code).toBe(-32700);
    expect(handleLine("[]")!.error!.code).toBe(-32600);
  });

  test("generate matches the library for the same seed", () => {
    const faker = createRockstarFaker({ seed: 7, locale: "da" });
    expect(data({ method: "gig.show", seed: 7, locale: "da" })).toEqual(faker.gig.show());
    expect(data({ method: "person.fullName", count: 3 })).toHaveLength(3);
    expect(data({ method: "gear.tuning", args: ["Grunge"] }).notes).toHaveLength(6);
    expect(data({ method: "gear.pedalboard", args: [null] }).length).toBeGreaterThanOrEqual(3);
  });

  test("bad input is a tool error, not a crash", () => {
    for (const args of [
      {},
      { method: "gear.item" },
      { method: "gig.constructor" },
      { method: "gig.show.call" },
      { method: "engine.next" },
      { method: "__proto__.toString" },
      { method: "gig.show", count: 101 },
      { method: "gig.show", locale: "de" },
      { method: "gig.show", args: {} },
      { method: "time.tourDates", args: [1e9] },
    ]) {
      expect(call("generate", args).isError).toBe(true);
    }
    expect(call("list_methods", { module: "nope" }).isError).toBe(true);
    expect(Object.keys(JSON.parse(call("list_methods", { module: "gig" }).content[0]!.text))).toEqual(["gig"]);
  });

  test("every private method is hidden", () => {
    const modules = listMethods();
    const dir = new URL("../modules/", import.meta.url);
    const found = new Set<string>();
    for (const file of readdirSync(dir).filter((f) => f.endsWith(".ts") && !f.endsWith(".test.ts"))) {
      const name = file.replace(".ts", "");
      const source = readFileSync(new URL(file, dir), "utf8");
      for (const [, method] of source.matchAll(/^ {2}private (\w+)(?:<[^>]*>)?\(/gm)) {
        found.add(`${name}.${method}`);
        expect(modules[name] ?? []).not.toContain(method!);
      }
    }
    expect([...HIDDEN_METHODS].sort()).toEqual([...found].sort());
  });

  test("template cannot reach private methods", () => {
    const faker = createRockstarFaker({ seed: 42 });
    for (const path of HIDDEN_METHODS) {
      expect(() => faker.template(`{{${path}}}`)).toThrow("Missed cue");
    }
    expect(() => faker.template("{{gear.item.model}}")).toThrow("Missed cue");
  });

  test("the cli answers over stdio", async () => {
    const proc = Bun.spawn(["bun", new URL("./cli.ts", import.meta.url).pathname], { stdin: "pipe", stdout: "pipe" });
    proc.stdin.write('{"jsonrpc":"2.0","id":1,"method":"ping"}\n');
    proc.stdin.end();
    expect(await new Response(proc.stdout).text()).toBe('{"jsonrpc":"2.0","id":1,"result":{}}\n');
    expect(await proc.exited).toBe(0);
  });
});
