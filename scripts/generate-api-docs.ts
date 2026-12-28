/**
 * Writes docs/api/*.md and docs/.vitepress/api-sidebar.json from the source: every public method
 * with its signature, doc comment and real output. Run by `bun run docs:dev` and `docs:build`.
 */
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRockstarFaker, MODULE_NAMES } from "../src/index.js";
import { listMethods } from "../src/mcp/server.js";

const root = new URL("../", import.meta.url);
const sources = ["src/index.ts", "src/core/engine.ts", ...readdirSync(new URL("src/modules/", root))
  .filter((file) => file.endsWith(".ts") && !file.endsWith(".test.ts"))
  .map((file) => `src/modules/${file}`)].map((path) => readFileSync(new URL(path, root), "utf8"));

interface Method {
  name: string;
  signature: string;
  doc: string;
}

/** Public methods of a class, read from its source. */
function methodsOf(className: string): { doc: string; methods: Method[] } {
  const source = sources.find((text) => new RegExp(`class ${className}\\b`).test(text));
  if (!source) throw new Error(`No source for ${className}`);
  const start = source.search(new RegExp(`(export )?class ${className}\\b`));
  const before = /\/\*\*((?:(?!\*\/)[\s\S])*)\*\/\s*$/.exec(source.slice(0, start));
  const body = source.slice(start, source.indexOf("\n}", start));
  const pattern = /(?:\n {2}\/\*\*((?:(?!\*\/)[\s\S])*)\*\/)?\n {2}(?!private|constructor|get |static)(\w+(?:<[^>]*>)?\([\s\S]*?\)(?::[^\n]*?)?) \{\n/g;
  const methods = [...body.matchAll(pattern)].map(([, doc, signature]) => ({
    name: signature!.match(/^\w+/)![0],
    signature: signature!.replace(/\s*\n\s*/g, " "),
    doc: clean(doc),
  }));
  return { doc: clean(before?.[1]), methods };
}

function clean(doc: string | undefined): string {
  return (doc ?? "").replace(/^\s*\* ?/gm, "").replace(/\s+/g, " ").trim().replace(/</g, "&lt;").replace(/\{\{/g, "&#123;&#123;");
}

const DEFAULT_ARGS: Record<string, unknown[]> = {
  "education.course": [0],
  "education.courses": [2],
  "education.organisations": [2],
  "education.lessons": ["course-1", 2],
  "education.quiz": ["lesson-1"],
  "places.kindLabel": ["rehearsal_room"],
  "places.roleLabel": ["owner"],
  "places.rooms": ["rehearsal_association", 2],
  "intranet.houseRooms": ["place-1"],
  "date.between": [{ from: "2020-01-01", to: "2025-01-01" }],
};

function example(module: string, method: string): string {
  try {
    const faker = createRockstarFaker({ seed: 42 }) as unknown as Record<string, Record<string, (...args: unknown[]) => unknown>>;
    const value = faker[module]![method]!(...(DEFAULT_ARGS[`${module}.${method}`] ?? []));
    const text = JSON.stringify(value, null, 2);
    if (text === undefined) return "";
    const lines = text.split("\n");
    return lines.length > 16 ? [...lines.slice(0, 16), "  …"].join("\n") : text;
  } catch {
    return ""; // Needs an object from another call.
  }
}

function page(title: string, call: string, doc: string, methods: Method[], module?: string): string {
  const parts = methods.map((method) => {
    const output = module ? example(module, method.name) : "";
    return [
      `## ${method.name}`,
      method.doc,
      `\`\`\`ts\n${call}.${method.signature}\n\`\`\``,
      output ? `With seed 42:\n\n\`\`\`json\n${output}\n\`\`\`` : "",
    ].filter(Boolean).join("\n\n");
  });
  const meta = [
    `title: ${JSON.stringify(`${title} API`)}`,
    `description: ${JSON.stringify(`${call} in rockfaker: ${methods.map((method) => method.name).join(", ")}. Signatures and seeded example output.`.slice(0, 160))}`,
  ].join("\n");
  return `---\n${meta}\noutline: 2\n---\n\n# ${title}\n\n${doc}\n\n${parts.join("\n\n")}\n`;
}

const out = new URL("docs/api/", root);
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const write = (name: string, text: string) => writeFileSync(new URL(`${name}.md`, out), text);

const faker = createRockstarFaker();
const listed = listMethods();
const modules = [...MODULE_NAMES].sort();
const title = (name: string) => name[0]!.toUpperCase() + name.slice(1);

for (const name of modules) {
  const { doc, methods } = methodsOf(faker[name].constructor.name);
  write(name, page(title(name), `faker.${name}`, doc, methods.filter((m) => listed[name]!.includes(m.name)), name));
}
for (const [file, className, call] of [["faker", "RockstarFaker", "faker"], ["engine", "Engine", "faker.engine"]] as const) {
  const { doc, methods } = methodsOf(className);
  write(file, page(title(file), call, doc, methods));
}

const cards = modules.map((name) => [
  '<div class="api-card">',
  `<h3><a href="/api/${name}">${title(name)}</a></h3>`,
  ...listed[name]!.map((method) => `<a href="/api/${name}#${method.toLowerCase()}">${method}</a>`),
  "</div>",
].join("\n"));
const count = modules.reduce((sum, name) => sum + listed[name]!.length, 0);
write("index", `---\ntitle: "API reference"\ndescription: "Every rockfaker module and method, with signatures and seeded example output."\naside: false\n---\n\n# API reference\n\n${modules.length} modules and ${count} methods.\n\n<div class="api-grid">\n${cards.join("\n")}\n</div>\n`);

writeFileSync(
  new URL("docs/.vitepress/api-sidebar.json", root),
  JSON.stringify(modules.map((name) => ({ text: title(name), link: `/api/${name}` })), null, 2),
);
console.log(`api docs: ${modules.length} modules, ${count} methods`);
