---
title: "Getting started with seeded fake data"
description: "Install rockfaker from npm and generate the same fake test data on every run with a seed, in TypeScript or JavaScript."
---

# Getting started

rockfaker makes fake data for development and tests. It is **seeded**: the same seed gives the
same data. It has a theme: rock, metal, blues, jazz and their neighbours.

## Install

```bash
npm install --save-dev rockfaker
```

Or `bun add -d rockfaker`. The package is on [npm](https://www.npmjs.com/package/rockfaker) and has no
runtime dependencies.

## First notes

```ts
import { createRockstarFaker } from "rockfaker";

const faker = createRockstarFaker({ locale: "en", seed: 42 });

faker.person.fullName();
faker.band.genre();
faker.catalog.album();
faker.gig.show({ city: "Copenhagen" });
```

<Try method="catalog.album" />

No code needed for a file: the [command line](/guide/cli) writes JSON, CSV or SQL.

```bash
npx rockfaker users 100 --format csv > users.csv
```

## What is in the box

| Module | What you get |
| --- | --- |
| [person, band](/reference/people) | Names, stage names, genres, setlists |
| [users, address](/reference/users) | User accounts with e-mail, role and address |
| [string, number, date, phone, lorem](/reference/primitives) | Ids, numbers, dates, phone numbers, text |
| [company](/reference/company) | Invented companies and job titles |
| [messages](/reference/messages) | E-mails, chat, text messages, notifications |
| [events](/reference/events) | Calendar and booking events |
| [workspace](/reference/workspace) | Users, messages and events that refer to each other |
| [industry, catalog](/reference/catalog) | Labels, venues, albums, tracklists, credits |
| [gear](/reference/gear) | Instruments, pedalboards, riders, fault reports |
| [shop](/reference/shop) | Products, stock, reviews, orders, returns |
| [gig, tour, festival, soundcheck](/reference/gigs) | Shows, routed tours, budgets, lineups |
| [fans, community](/reference/fans) | Profiles, reviews, merch orders, forum threads |
| [time, handle](/reference/time) | Music-history dates, e-mail, links, handles |
| [places, intranet](/reference/places) | Studios, rehearsal rooms, leases, notices |
| [education](/reference/education) | Courses, lessons, quizzes, attempts |
| [world](/reference/world) | Real musicians, labels, studios, festivals |

## Real or invented

Bands, members, albums, songs, labels, gear and venues are real. Customers, orders, reviews, prices,
tenants and everything that happens to them are invented. See [data sources](/about/data).
