# Mockoon demo API

`demo-api.json` serves rockfaker's committed fixtures over HTTP, for apps that need a backend that
does not exist yet.

Using the npm package instead of a clone? Follow [Set up Mockoon](https://rockfaker.dev/guide/mockoon).

## Quick start

```bash
bun run mock        # start on http://localhost:4010
bun run mock:up     # regenerate fixtures, then start
bun run mock:stop
```

## Endpoints

| Method | Path | Fixture |
| --- | --- | --- |
| GET | `/courses` | `fixtures/education/courses.seed-42.json` |
| GET | `/places` | `fixtures/places/places.en.seed-42.json` |
| GET | `/gigs` | `fixtures/gigs/gigs.seed-42.json` |
| GET | `/products` | `fixtures/shop/products.seed-42.json` |
| GET | `/users` | `fixtures/users/users.seed-42.json` |
| GET | `/companies` | `fixtures/companies/companies.seed-42.json` |
| GET | `/messages` | `fixtures/messages/messages.seed-42.json` |
| GET | `/events` | `fixtures/events/events.seed-42.json` |
| GET | `/workspace` | `fixtures/workspace/workspace.seed-42.json` |

Open the file in [Mockoon Desktop](https://mockoon.com/download/) to add routes or delays. Change
data in `scripts/generate-fixtures.ts` so it stays seeded and reproducible.
