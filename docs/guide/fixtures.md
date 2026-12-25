# Fixtures and HTTP mocks

The repository has committed JSON under `fixtures/`, generated from seed 42, and
[Mockoon](https://mockoon.com) environments under `mockoon/` that serve it.

## Import a fixture

```ts
import courses from "rockfaker/fixtures/etude/courses.seed-42.json";
```

| Folder | Contents |
| --- | --- |
| `fixtures/education/` | Organisations, members, courses, lessons, quizzes, attempts |
| `fixtures/backtone/` | Places, rooms, people, leases, messages and notices |
| `fixtures/etude/` | Demo courses, tenant bootstrap, tokens |
| `fixtures/auth/` | A stub key set |

## Serve them over HTTP

Using the npm package? See [Set up Mockoon](/guide/mockoon). From a clone:

```bash
bun run mock:up   # regenerate fixtures, then start on http://localhost:4010
bun run mock:stop
```

The routes are listed in
[mockoon/README.md](https://github.com/30Blackbirds/rockfaker/blob/main/mockoon/README.md).

## Keep them honest

```bash
bun run fixtures:gen    # write fixtures
bun run fixtures:check  # fail if they no longer match the generator
```
