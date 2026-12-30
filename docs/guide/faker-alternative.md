---
title: "A themed alternative to Faker.js"
description: "When to use rockfaker and when to use Faker.js for seeded fake data in JavaScript and TypeScript."
---

# rockfaker and Faker

[Faker](https://fakerjs.dev) is the general-purpose fake data library for JavaScript. rockfaker is smaller
and themed: every name, street and message carries a musical reference.

## Pick rockfaker when

- you want demo data that people enjoy reading
- you need whole objects that hang together, such as orders whose totals add up or tours with off days
- Danish or Swedish data matters
- you also want committed JSON fixtures, JSON Schemas, a mock API, a command line or an MCP server

## Pick Faker when

- you need many more locales or general domains
- your data must not look themed

The two work side by side in the same test suite.

## A seeded example

```ts
import { createRockstarFaker } from "rockfaker";

const faker = createRockstarFaker({ seed: 42, locale: "da" });
faker.users.user();
faker.shop.order();
```

The same seed gives the same data on every run. Start with [Getting started](/guide/getting-started) or
try it in the [playground](/playground).
