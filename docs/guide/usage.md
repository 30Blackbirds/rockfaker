---
title: "Using the fake data library in tests"
description: "Create a seeded faker, call its modules and import one module at a time to keep tests and bundles small."
---

# Usage

Create a faker with a seed, then ask its modules for data.

```ts
import { createRockstarFaker } from "rockfaker";

const faker = createRockstarFaker({ seed: 42, locale: "en", refDate: "2026-01-01" });

faker.band.name();        // a real band
faker.band.setlist(4);    // four of one band's songs
faker.gear.guitar();      // a real guitar
faker.shop.order();       // an order whose totals add up
```

The same seed, locale and `refDate` always give the same data, so it can be used in snapshot tests.

## In a test

```ts
const faker = createRockstarFaker({ seed: 1 });
const users = faker.engine.multiple(() => faker.person.fullName(), { count: 10 });
```

## One module at a time

Each module can also be imported on its own, so your code loads less:

```ts
import { createGig } from "rockfaker/gig";

const gig = createGig({ seed: 42, locale: "da" });
gig.setlist();
```

The function is `create` plus the module name (`createPerson`, `createShop`, `createSoundcheck`),
and it takes the same `seed`, `locale` and `refDate` as `createRockstarFaker`. With the same options
you get the same data as from the full faker.

Every module starts its own sequence from the seed. Use `createRockstarFaker` when several modules
should share one, or when you need `template`, `multiple` or `unique`.

## Without installing anything

Use the [playground](/playground), run `npx rockfaker` on the [command line](/guide/cli), or connect
an AI assistant through the [MCP server](/guide/mcp).
