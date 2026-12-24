/**
 * A minimal Model Context Protocol server over newline-delimited JSON-RPC, so an AI assistant can
 * ask for seeded rock data without writing code. Hand-written to keep the package free of runtime
 * dependencies. Speaks the `initialize` handshake revisions of the protocol.
 */
import { createRockstarFaker, DEFAULT_REF_DATE, MODULE_NAMES } from "../index.js";

export const SERVER_VERSION = "1.1.0";

const PROTOCOL_VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];
const MAX_COUNT = 100;
const MAX_NUMBER = 10_000;

/** TypeScript-private methods, which are still visible on the prototype at runtime. */
export const HIDDEN_METHODS = new Set([
  "education.need",
  "gear.item",
  "industry.genre",
  "intranet.housePeople",
  "intranet.fill",
  "places.buildPlace",
  "places.freshBandName",
  "places.famousFor",
  "places.tenancy",
  "places.fill",
]);

type Json = Record<string, unknown>;

export interface RpcResponse {
  jsonrpc: "2.0";
  id: string | number | null;
  result?: unknown;
  error?: { code: number; message: string };
}

/** Public method names per module. */
export function listMethods(): Record<string, string[]> {
  const faker = createRockstarFaker();
  return Object.fromEntries(
    MODULE_NAMES.map((name) => {
      const proto = Object.getPrototypeOf(faker[name]) as object;
      const methods = Object.entries(Object.getOwnPropertyDescriptors(proto))
        .filter(([method, descriptor]) => method !== "constructor" && typeof descriptor.value === "function")
        .map(([method]) => method)
        .filter((method) => !HIDDEN_METHODS.has(`${name}.${method}`));
      return [name, methods];
    }),
  );
}

const TOOLS = [
  {
    name: "list_methods",
    description: "List rockfaker's modules and methods: the whole back catalogue of seeded rock data.",
    inputSchema: {
      type: "object",
      properties: { module: { type: "string", description: 'Only this module, e.g. "gig".' } },
      additionalProperties: false,
    },
  },
  {
    name: "generate",
    description:
      "Generate seeded rock-and-metal test data from one method. The same seed, locale and refDate " +
      "always give the same result, like a well-rehearsed setlist.",
    inputSchema: {
      type: "object",
      properties: {
        method: { type: "string", description: 'module.method, e.g. "gig.show" or "person.fullName".' },
        args: { type: "array", description: 'Positional arguments, e.g. [{"city": "Copenhagen"}].' },
        count: { type: "integer", minimum: 1, maximum: MAX_COUNT, description: "Return an array of this many." },
        seed: { type: "integer", description: "Default 42." },
        locale: { type: "string", enum: ["da", "en"], description: "Default en." },
        refDate: { type: "string", description: `Date that relative dates count from. Default ${DEFAULT_REF_DATE}.` },
      },
      required: ["method"],
      additionalProperties: false,
    },
  },
];

function checkSize(value: unknown): void {
  if (typeof value === "number" && Math.abs(value) > MAX_NUMBER) {
    throw new Error(`Too loud: numbers in args must be at most ${MAX_NUMBER}`);
  }
  if (typeof value === "object" && value !== null) Object.values(value).forEach(checkSize);
}

function generate(input: Json): unknown {
  const { method, args = [], count, seed = 42, locale = "en", refDate } = input;
  const [moduleName = "", methodName = "", ...rest] = String(method).split(".");
  if (rest.length > 0 || !listMethods()[moduleName]?.includes(methodName)) {
    throw new Error(`Missed cue: unknown method "${String(method)}", see list_methods`);
  }
  if (!Array.isArray(args)) throw new Error("Off beat: args must be an array");
  if (locale !== "da" && locale !== "en") throw new Error('Off beat: locale must be "da" or "en"');
  if (!Number.isInteger(seed)) throw new Error("Off beat: seed must be an integer");
  if (count !== undefined && !(Number.isInteger(count) && (count as number) >= 1 && (count as number) <= MAX_COUNT)) {
    throw new Error(`Off beat: count must be an integer from 1 to ${MAX_COUNT}`);
  }
  checkSize(args);
  const faker = createRockstarFaker({ seed: seed as number, locale, refDate: refDate as string | undefined });
  const target = faker[moduleName as (typeof MODULE_NAMES)[number]] as unknown as Record<
    string,
    (...values: unknown[]) => unknown
  >;
  // JSON has no undefined, so null means "use the default".
  const values = args.map((value) => (value === null ? undefined : value));
  const call = () => target[methodName]!(...values);
  return count === undefined ? call() : Array.from({ length: count as number }, call);
}

function callTool(name: unknown, input: Json): { content: { type: "text"; text: string }[]; isError?: true } {
  const text = (value: unknown) => [{ type: "text" as const, text: JSON.stringify(value, null, 2) ?? "null" }];
  try {
    if (name === "generate") return { content: text(generate(input)) };
    const all = listMethods();
    const only = input.module;
    if (only === undefined) return { content: text(all) };
    if (!Object.hasOwn(all, String(only))) throw new Error(`Missed cue: unknown module "${String(only)}"`);
    return { content: text({ [String(only)]: all[String(only)] }) };
  } catch (error) {
    return { content: [{ type: "text", text: (error as Error).message }], isError: true };
  }
}

/** Handle one JSON-RPC line. Returns null for notifications, which get no answer. */
export function handleLine(line: string): RpcResponse | null {
  let message: Json;
  try {
    message = JSON.parse(line) as Json;
  } catch {
    return { jsonrpc: "2.0", id: null, error: { code: -32700, message: "Feedback on the line: parse error" } };
  }
  if (typeof message !== "object" || message === null || Array.isArray(message) || typeof message.method !== "string") {
    return { jsonrpc: "2.0", id: null, error: { code: -32600, message: "Wrong intro: invalid request" } };
  }
  const { id, method } = message;
  if (typeof id !== "string" && typeof id !== "number") return null;
  const params = (message.params ?? {}) as Json;
  const reply = (result: unknown): RpcResponse => ({ jsonrpc: "2.0", id, result });
  const fail = (code: number, text: string): RpcResponse => ({ jsonrpc: "2.0", id, error: { code, message: text } });

  switch (method) {
    case "initialize": {
      const requested = String(params.protocolVersion);
      return reply({
        protocolVersion: PROTOCOL_VERSIONS.includes(requested) ? requested : PROTOCOL_VERSIONS[0],
        capabilities: { tools: {} },
        serverInfo: { name: "rockfaker", version: SERVER_VERSION },
      });
    }
    case "ping":
      return reply({});
    case "tools/list":
      return reply({ tools: TOOLS });
    case "tools/call":
      if (!TOOLS.some((tool) => tool.name === params.name)) {
        return fail(-32602, `Missed cue: unknown tool "${String(params.name)}"`);
      }
      return reply(callTool(params.name, (params.arguments ?? {}) as Json));
    default:
      return fail(-32601, `Not on the setlist: ${method}`);
  }
}
