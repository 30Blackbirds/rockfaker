---
title: "JSON fixtures, mock API and JSON Schemas"
description: "Ready-made JSON test fixtures with JSON Schemas, served directly or through a Mockoon mock API."
---

# Fixtures and HTTP mocks

The repository has committed JSON under `fixtures/`, generated from seed 42, and
[Mockoon](https://mockoon.com) environments under `mockoon/` that serve it.

## Import a fixture

```ts
import courses from "rockfaker/fixtures/education/courses.seed-42.json";
```

| Folder | Contents |
| --- | --- |
| `fixtures/education/` | Courses, and organisations with members, lessons, quizzes, attempts |
| `fixtures/places/` | Places, rooms, people, leases, messages and notices |
| `fixtures/gigs/` | Shows |
| `fixtures/shop/` | Music shop products |
| `fixtures/users/` | User accounts with addresses |
| `fixtures/companies/` | Invented companies |
| `fixtures/messages/` | E-mails, chat and text messages |
| `fixtures/events/` | Calendar and booking events |
| `fixtures/workspace/` | A company with users, messages and events that refer to each other |

## JSON Schemas

Every fixture has a [JSON Schema](https://json-schema.org) (draft 2020-12) under `schemas/`, so a
backend in any language can validate the data or generate types from it.

```ts
import schema from "rockfaker/schemas/products.schema.json";
```

| Schema | Describes |
| --- | --- |
| [courses](https://rockfaker.dev/schemas/courses.schema.json) | `fixtures/education/courses.*`, `GET /courses` |
| [demo](https://rockfaker.dev/schemas/demo.schema.json) | `fixtures/education/demo.*` |
| [places](https://rockfaker.dev/schemas/places.schema.json) | `fixtures/places/places.*` |
| [intranet](https://rockfaker.dev/schemas/intranet.schema.json) | `fixtures/places/intranet.*` |
| [famous-places](https://rockfaker.dev/schemas/famous-places.schema.json) | `fixtures/places/famous-places.json` |
| [gigs](https://rockfaker.dev/schemas/gigs.schema.json) | `fixtures/gigs/`, `GET /gigs` |
| [products](https://rockfaker.dev/schemas/products.schema.json) | `fixtures/shop/`, `GET /products` |
| [users](https://rockfaker.dev/schemas/users.schema.json) | `fixtures/users/`, `GET /users` |
| [companies](https://rockfaker.dev/schemas/companies.schema.json) | `fixtures/companies/`, `GET /companies` |
| [messages](https://rockfaker.dev/schemas/messages.schema.json) | `fixtures/messages/`, `GET /messages` |
| [events](https://rockfaker.dev/schemas/events.schema.json) | `fixtures/events/`, `GET /events` |
| [workspace](https://rockfaker.dev/schemas/workspace.schema.json) | `fixtures/workspace/`, `GET /workspace` |
| [manifest](https://rockfaker.dev/schemas/manifest.schema.json) | `fixtures/manifest.json` |

The schemas are strict: a field they do not list is an error. `GET /places` in the demo API returns
the whole `places` file, so it matches that schema.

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
