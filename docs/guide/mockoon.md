# Set up Mockoon

[Mockoon](https://mockoon.com) serves rockfaker's JSON fixtures over HTTP, so an app can call a
backend that does not exist yet. The npm package ships the environment and the fixtures.

## From the command line

```bash
npm install --save-dev rockfaker
npx -y @mockoon/cli start --data node_modules/rockfaker/mockoon/etude.json --port 4010
```

Then call it:

```bash
curl http://localhost:4010/v1/demo/courses
```

To start it with your project, add a script to `package.json`:

```json
{
  "scripts": {
    "mock": "npx -y @mockoon/cli start --data node_modules/rockfaker/mockoon/etude.json --port 4010"
  }
}
```

## In Mockoon Desktop

1. Install [Mockoon Desktop](https://mockoon.com/download/).
2. Copy the `mockoon/` and `fixtures/` folders from `node_modules/rockfaker/` into your project,
   side by side. The environment finds its files with relative paths, and changes made inside
   `node_modules` are lost on the next install.
3. Open `mockoon/etude.json` as an environment and press start.

## Endpoints

| Method | Path | Returns |
| --- | --- | --- |
| GET | `/k/pk_live_explainers/tokens.json` | Theme tokens |
| GET | `/v1/tenant/bootstrap` | Tenant bootstrap |
| GET | `/v1/demo/courses` | Demo courses, seed 42 |
| GET | `/.well-known/jwks.json` | A stub key set |
| POST | `/v1/notifications/send` | `202` |
| POST | `/v1/permissions/check` | `{ "allowed": true }` |

## Serve other data

The environment covers Etude. For another fixture, such as `fixtures/backtone/places.en.seed-42.json`,
add a route in your copy, choose a file as the response and point it at
`../fixtures/backtone/places.en.seed-42.json`.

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
