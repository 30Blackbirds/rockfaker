---
title: "MCP server for seeded test data"
description: "Let an AI assistant generate repeatable test data through the rockfaker Model Context Protocol server."
---

# MCP server

An AI assistant can ask for seeded data through the
[Model Context Protocol](https://modelcontextprotocol.io). The server runs on your machine over
stdio and adds no dependencies. It comes with the npm package:

```bash
claude mcp add rockfaker -- npx -y -p rockfaker rockfaker-mcp
```

Other MCP clients start it with the same command, `npx -y -p rockfaker rockfaker-mcp`.

| Tool | What it does |
| --- | --- |
| `list_methods` | Lists modules and methods |
| `generate` | Runs one method: `method`, `args`, `count` (1–100), `seed` (default 42), `locale`, `refDate` |

Then ask for what you need, for example *"give me ten Swedish fan profiles with seed 7"*.
