/**
 * The `rockfaker` command: seeded rock data as JSON, CSV or SQL, for filling a database or a file
 * without writing code. Pure: it turns arguments into text and leaves the printing to `main.ts`.
 */
import type { LocaleCode } from "../core/types.js";
import { createRockstarFaker, MODULE_NAMES } from "../index.js";
import { listMethods } from "../mcp/server.js";

const LOCALE_CODES: readonly LocaleCode[] = ["da", "en", "sv"];
const FORMATS = ["json", "csv", "sql"] as const;
const MAX_COUNT = 100_000;
/** Methods that take the row count themselves, so their rows stay unique and sorted. */
const LIST_METHODS = new Set(["users.users", "company.companies", "messages.messages", "events.events"]);

type Format = (typeof FORMATS)[number];
type Row = Record<string, unknown>;

export const HELP = `rockfaker: seeded fake data with a musical twist

Usage:
  rockfaker <module[.method]> [count] [options]
  rockfaker --list

Examples:
  rockfaker users 100 --locale da --format csv
  rockfaker company.companies 20 --format sql --table companies
  rockfaker person.fullName 5 --seed 7

Options:
  --format json|csv|sql   Output format (default json)
  --table <name>          Table name for sql (default the method name)
  --locale en|da|sv       Default en
  --seed <integer>        Default 42
  --ref-date <date>       Date that relative dates count from
  --list                  Show every module.method
  --help                  Show this text
`;

interface Options {
  format: Format;
  table?: string;
  locale: LocaleCode;
  seed: number;
  refDate?: string;
  list: boolean;
  help: boolean;
  positional: string[];
}

function parse(argv: string[]): Options {
  const options: Options = { format: "json", locale: "en", seed: 42, list: false, help: false, positional: [] };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]!;
    if (arg === "--list") options.list = true;
    else if (arg === "--help" || arg === "-h") options.help = true;
    else if (arg.startsWith("--")) {
      const value = argv[++i];
      if (value === undefined) throw new Error(`Off beat: ${arg} needs a value`);
      if (arg === "--format") {
        const format = FORMATS.find((candidate) => candidate === value);
        if (!format) throw new Error(`Off beat: --format must be one of ${FORMATS.join(", ")}`);
        options.format = format;
      } else if (arg === "--locale") {
        const locale = LOCALE_CODES.find((candidate) => candidate === value);
        if (!locale) throw new Error(`Off beat: --locale must be one of ${LOCALE_CODES.join(", ")}`);
        options.locale = locale;
      } else if (arg === "--seed") {
        options.seed = Number(value);
        if (!Number.isInteger(options.seed)) throw new Error("Off beat: --seed must be an integer");
      } else if (arg === "--table") {
        if (!/^[A-Za-z_]\w*$/.test(value)) throw new Error("Off beat: --table must be a plain identifier");
        options.table = value;
      } else if (arg === "--ref-date") options.refDate = value;
      else throw new Error(`Missed cue: unknown option "${arg}"`);
    } else options.positional.push(arg);
  }
  return options;
}

/** Objects keep their keys as columns; anything else goes in one column named "value". */
function toRows(data: unknown[]): { columns: string[]; rows: Row[] } {
  const rows = data.map((item) =>
    typeof item === "object" && item !== null && !Array.isArray(item) ? (item as Row) : { value: item },
  );
  return { columns: [...new Set(rows.flatMap((row) => Object.keys(row)))], rows };
}

/** Nested values travel as JSON text. */
const flat = (value: unknown) => (typeof value === "object" && value !== null ? JSON.stringify(value) : value);

function toCsv(data: unknown[]): string {
  const { columns, rows } = toRows(data);
  const cell = (value: unknown) => {
    const text = String(flat(value) ?? "");
    return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  };
  return [columns, ...rows.map((row) => columns.map((column) => row[column]))]
    .map((line) => line.map(cell).join(","))
    .join("\n");
}

function toSql(data: unknown[], table: string): string {
  const { columns, rows } = toRows(data);
  const name = (identifier: string) => `"${identifier.replace(/"/g, '""')}"`;
  const literal = (value: unknown) => {
    if (value === null || value === undefined) return "NULL";
    if (typeof value === "number") return String(value);
    if (typeof value === "boolean") return value ? "TRUE" : "FALSE";
    return `'${String(flat(value)).replace(/'/g, "''")}'`;
  };
  const head = `INSERT INTO ${name(table)} (${columns.map(name).join(", ")}) VALUES`;
  return rows.map((row) => `${head} (${columns.map((column) => literal(row[column])).join(", ")});`).join("\n");
}

/**
 * A bare module name means the method of the same name (`users` is `users.users`). A list method
 * takes the count itself; any other method is called once per row.
 */
function generate(target: string, count: number | undefined, options: Options): { data: unknown; method: string } {
  const [moduleName = "", given, ...rest] = target.split(".");
  const methodName = given ?? moduleName;
  const methods = listMethods();
  if (rest.length > 0 || !methods[moduleName]?.includes(methodName)) {
    throw new Error(`Missed cue: unknown method "${target}", see --list`);
  }
  const faker = createRockstarFaker({ seed: options.seed, locale: options.locale, refDate: options.refDate });
  const module = faker[moduleName as (typeof MODULE_NAMES)[number]] as unknown as Record<
    string,
    (...values: unknown[]) => unknown
  >;
  const listsItself = LIST_METHODS.has(`${moduleName}.${methodName}`);
  let data: unknown;
  if (listsItself) data = module[methodName]!(count);
  else if (count === undefined) data = module[methodName]!();
  else data = Array.from({ length: count }, () => module[methodName]!());
  return { data, method: methodName };
}

/** The text to print for these arguments. Throws with a readable message on bad input. */
export function run(argv: string[]): string {
  const options = parse(argv);
  if (options.list) {
    return Object.entries(listMethods())
      .flatMap(([module, methods]) => methods.map((method) => `${module}.${method}`))
      .join("\n");
  }
  const [target, countText, ...extra] = options.positional;
  if (options.help || target === undefined) return HELP;
  if (extra.length > 0) throw new Error(`Off beat: unexpected argument "${extra[0]}"`);
  const count = countText === undefined ? undefined : Number(countText);
  if (count !== undefined && !(Number.isInteger(count) && count >= 1 && count <= MAX_COUNT)) {
    throw new Error(`Off beat: count must be an integer from 1 to ${MAX_COUNT}`);
  }
  // "company" reads better than "company.companies".
  const { data, method } = generate(target === "company" ? "company.companies" : target, count, options);
  if (options.format === "json") return JSON.stringify(data, null, 2) ?? "null";
  const list = Array.isArray(data) ? data : [data];
  return options.format === "csv" ? toCsv(list) : toSql(list, options.table ?? method);
}
