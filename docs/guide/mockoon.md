---
title: "Mock REST API with Mockoon"
description: "Set up a local mock REST API with Mockoon that serves seeded JSON fixtures for users, products, gigs and courses."
---

# Set up Mockoon

[Mockoon](https://mockoon.com) serves rockfaker's JSON fixtures over HTTP, so an app can call a
backend that does not exist yet. The npm package ships the environment and the fixtures.

## From the command line

```bash
npm install --save-dev rockfaker
npx -y @mockoon/cli start --data node_modules/rockfaker/mockoon/demo-api.json --port 4010
```

Then call it:

```bash
curl http://localhost:4010/gigs
```

To start it with your project, add a script to `package.json`:

```json
{
  "scripts": {
    "mock": "npx -y @mockoon/cli start --data node_modules/rockfaker/mockoon/demo-api.json --port 4010"
  }
}
```

## In Mockoon Desktop

1. Install [Mockoon Desktop](https://mockoon.com/download/).
2. Copy the `mockoon/` and `fixtures/` folders from `node_modules/rockfaker/` into your project,
   side by side. The environment finds its files with relative paths, and changes made inside
   `node_modules` are lost on the next install.
3. Open `mockoon/demo-api.json` as an environment and press start.

## Endpoints

| Method | Path | Returns |
| --- | --- | --- |
| GET | `/courses` | Demo courses, seed 42 |
| GET | `/places` | Studios, rehearsal rooms and bands |
| GET | `/gigs` | Shows |
| GET | `/products` | Music shop products |
| GET | `/users` | User accounts |
| GET | `/companies` | Invented companies |
| GET | `/messages` | E-mails, chat and text messages |
| GET | `/events` | Calendar and booking events |
| GET | `/workspace` | A company with linked users, messages and events |

## Serve other data

For another fixture, such as `fixtures/places/intranet.en.seed-42.json`, add a route in your copy,
choose a file as the response and point it at `../fixtures/places/intranet.en.seed-42.json`.

For data with your own seed, write the file first and serve that:

```js
// make-mock.mjs
import { writeFileSync } from "node:fs";
import { createRockstarFaker } from "rockfaker";

const faker = createRockstarFaker({ locale: "en", seed: 7 });
writeFileSync("fixtures/gigs.json", JSON.stringify(Array.from({ length: 10 }, () => faker.gig.show()), null, 2));
```

```bash
node make-mock.mjs
```
