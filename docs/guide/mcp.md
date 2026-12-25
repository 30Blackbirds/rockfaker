# MCP server

An AI assistant can ask for seeded data through the
[Model Context Protocol](https://modelcontextprotocol.io). The server runs on your machine over
stdio and adds no dependencies. From a clone:

```bash
bun install && bun run build
claude mcp add rockfaker -- node "$PWD/dist/mcp/cli.js"
```

Other MCP clients start it with the same command, `node /path/to/rockfaker/dist/mcp/cli.js`.

| Tool | What it does |
| --- | --- |
| `list_methods` | Lists modules and methods |
| `generate` | Runs one method: `method`, `args`, `count` (1–100), `seed` (default 42), `locale`, `refDate` |

Then ask for what you need, for example *"give me ten Swedish fan profiles with seed 7"*.
