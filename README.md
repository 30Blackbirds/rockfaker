# rockfaker: seeded fake data for JavaScript and TypeScript

[![npm](https://img.shields.io/npm/v/rockfaker)](https://www.npmjs.com/package/rockfaker)
[![CI](https://github.com/30Blackbirds/rockfaker/actions/workflows/ci.yml/badge.svg)](https://github.com/30Blackbirds/rockfaker/actions/workflows/ci.yml)
[![MIT](https://img.shields.io/badge/license-MIT-blue)](./LICENSE)

A zero-dependency fake data library (faker) for tests and demos, with a musical twist: the same seed gives
the same users, addresses, orders, invoices and gigs on every run, in English, Danish and Swedish.

[Documentation](https://rockfaker.dev) ·
[Online generator](https://rockfaker.dev/playground) ·
[API reference](https://rockfaker.dev/api/) ·
[rockfaker and Faker](https://rockfaker.dev/guide/faker-alternative)

Part of [30Blackbirds](https://github.com/30Blackbirds). Three layers in one repo:

| Layer | Path | Use |
| --- | --- | --- |
| **Library** | `src/` | `import { createRockstarFaker } from 'rockfaker'` in code/tests |
| **Fixtures** | `fixtures/` | Committed JSON — import directly or serve via Mockoon |
| **HTTP mocks** | `mockoon/` | A Mockoon environment that serves the fixtures as a demo API |

Zero runtime dependencies in the published library. `@mockoon/cli` is dev-only.

## Install

```bash
npm install --save-dev rockfaker   # or: bun add -d rockfaker
```

To work on rockfaker itself, clone the repository and run `bun install`.

## Quick start (library)

```ts
import { createRockstarFaker } from "rockfaker";

const faker = createRockstarFaker({ locale: "da", seed: 42 });
faker.education.courses(5);
faker.person.fullName();
```

### One module at a time

```ts
import { createGig } from "rockfaker/gig";

createGig({ seed: 42 }).setlist();
```

Every module has its own entry point; see [Usage](https://rockfaker.dev/guide/usage).

## Quick start (fixtures + Mockoon)

```bash
bun run fixtures:gen   # regenerate fixtures/ from seed 42
bun run mock           # http://localhost:4010

# one command
bun run mock:up
```

See [mockoon/README.md](./mockoon/README.md) for endpoint list.

The demo API serves `/courses`, `/places`, `/gigs`, `/products`, `/users`, `/companies`, `/messages`, `/events` and `/workspace`:

```ts
const gigs = await fetch("http://localhost:4010/gigs").then((r) => r.json());
```

Each fixture has a JSON Schema under `schemas/` (`rockfaker/schemas/products.schema.json`), see
[Fixtures and HTTP mocks](https://rockfaker.dev/guide/fixtures).

Import fixtures without HTTP:

```ts
import courses from "rockfaker/fixtures/education/courses.seed-42.json";
```

## Modules

### `person`

| Method | Example |
| --- | --- |
| `firstName()` | `"Slash"` |
| `fullName()` | `"Freddie Mercury"` |
| `stageName()` | `"Big Kilmister"` |

### `band`

| Method | Example |
| --- | --- |
| `name()` | `"Nirvana"` |
| `genre()` | `"Grunge"` |
| `setlist(4)` | Song title array |

### `education` (learning platform demo data)

| Method | Example |
| --- | --- |
| `courseTitle()` | `"Matematik A — differentialregning"` |
| `subject()` | `"Matematik"` |
| `courses(n)` | Array of `{ id, slug, title, moduleTitle, subject, instructor }` |

### `world` (real music reference data, locale independent)

| Method | Example |
| --- | --- |
| `musician()` | `{ first: "Joe", last: "Strummer" }`; mononyms such as Slash or Morrissey have `last: null` |
| `musicianName()` | `"Joe Strummer"` or `"Slash"` |
| `artist(genre?)` | Band or artist from `rock`, `metal`, `blues`, `jazz`, `electronic` or `post-punk` |
| `label()` | `{ name: "Sub Pop", focus }` |
| `studio()` | Studios not already in `famousStudio()`, e.g. Pachyderm Studio |
| `festival()` | `{ name, city, country, genre, kind, year?, defunct? }` |
| `address(kind?)` | Verified street address of a famous venue, studio or landmark |

Addresses were checked against public listings; closed venues carry `closed: true`.

### `places` (studio houses, rehearsal rooms, associations)

| Method | Example |
| --- | --- |
| `famousStudio()` | `{ name: "Sweet Silence Studios", city: "Copenhagen", country: "Denmark", knownFor }` |
| `famousRehearsalRoom()` | `{ name: "Headley Grange", ... }` |
| `famousAssociation()` | `{ name: "Dansk Musiker Forbund", ... }` |
| `placeName("studio_house")` | `"Lydhuset Nordlys"` / `"Neon Sound"` |
| `kindLabel(kind)`, `roleLabel(role, kind)` | `"Øvelokaleforening"`, owner in an association → `"Board"` |
| `place(kind, { famous, rooms })` | Place with rooms: `{ id, slug, kind, name, area, city, country, rooms }` |
| `placeBundle(kind)` | Place with tenant bands, members and roles |
| `demoBundle()` | Famous studio house, invented studio house, association and band |

### `intranet` (a place's daily life, built on a place bundle)

| Method | Example |
| --- | --- |
| `houseRooms(placeId)` | Kitchen (whole house) and tenants' room: `{ id, key, name, audience }` |
| `leases(bundle)` | One lease per studio let to one band: `{ id, roomId, tenantId, bandId, state, startDayOffset, endDayOffset? }` |
| `messages(bundle, roomId)` | Kitchen messages, oldest first: `{ id, roomId, authorId, text, minutesAgo }` |
| `notices(bundle, leases)` | Owner notices: pinned to the house, to tenants, urgent, to studios |
| `rules()` | Four rule versions; 1 and 3 significant, 2 and 4 minor |
| `details(bundle)` | `{ street, postcode, city, email }` (`kontakt@<slug>.example.test`) |
| `demoBundle(places)` | `{ intranets: [...] }`, one per place of `places.demoBundle()` |

## Locales

`en`, `da` and `sv` — switch with `createRockstarFaker({ locale: 'da' })` or `faker.setLocale('da')`.

## Seeded output

```ts
const a = createRockstarFaker({ seed: 42 });
const b = createRockstarFaker({ seed: 42 });
a.education.courses(3) === b.education.courses(3); // structurally equal
```

Regenerate committed fixtures after locale changes:

```bash
bun run fixtures:gen
bun run fixtures:check   # CI — fails if fixtures drift
```

## Composing data

```ts
const faker = createRockstarFaker({ locale: "en", seed: 42 });

faker.template("{{band.name}} live at {{world.festival.name}}");
faker.engine.multiple((i) => faker.industry.songTitle(), { count: [8, 12] }); // a setlist
faker.engine.unique(() => faker.band.name(), { count: 5 }); // no double bookings
faker.engine.bool(0.2); // did the drummer quit?

const drums = faker.engine.fork("drums"); // own stream: never shifts other output
```

`unique` throws when the generator cannot produce enough distinct items. `refDate` (option and
property, default `2026-01-01`) is the date relative dates will be counted from.

## Time

Dates that mean something in a music career, counted from `refDate` and never from the clock.

```ts
const faker = createRockstarFaker({ seed: 42, refDate: "2026-01-01" });

faker.time.eraOf("Grunge"); // { genre: "Grunge", from: 1988, to: 1998 }
faker.time.releaseDate("Thrash Metal"); // a Friday inside the era
faker.time.tourDates(8, { from: "2026-03-01" }); // never more than three nights in a row
faker.time.setTime("doors");
faker.time.festivalWeekend(2027, "Wacken Open Air"); // approximate: true
faker.time.rehearsalSlots("2026-05-04"); // that week's slots, Europe/Copenhagen
faker.time.relative("3 weeks ago");
```

## Handles

Internet identifiers with a music twist. Every host is under `example.test`, so nothing can
reach a real address.

```ts
faker.handle.stageHandle(); // "fuzz_wizard_1975"
faker.handle.email({ for: "Velvet Wolves", role: "booking" }); // booking@velvet-wolves.example.test
faker.handle.bandPage("Velvet Wolves", "tour"); // https://velvet-wolves.example.test/tour
faker.handle.setlistUrl();
faker.handle.ticketUrl();
faker.handle.avatarSeed("member-1"); // same id, same string
faker.handle.hashtag("Wacken Open Air", 2027); // #wackenopenair2027
```

## Catalog

Real albums with their tracklists and labels, from MusicBrainz. Credits, formats and review blurbs
are made up, and magazines are fictional.

```ts
faker.catalog.album({ genre: "Thrash Metal" }); // title, label, format, tracks, durationMin
faker.catalog.discography("Velvet Wolves", { albums: 4 }); // oldest first, indie, major, indie
faker.catalog.tracklist({ genre: "Progressive Rock", count: 9 }); // opener, ballad, epic, closer
faker.catalog.credits();
faker.catalog.format(); // LP, 7", cassette, CD or WAV
faker.catalog.reviewBlurb({ title: "Iron Sermon", artist: "Velvet Wolves" });
```

## Gear

Rehearsal-room and stage equipment from real makers, with real model names. Years, faults and riders
are made up.

```ts
faker.gear.guitar({ genre: "Doom Metal" }); // maker, model, type, year, tuning
faker.gear.tuning("Thrash Metal"); // name and notes, weighted by genre
faker.gear.pedalboard(5); // tuner first, then in signal order
faker.gear.rehearsalRoomKit({ size: "medium" }); // PA channels, backline, drum kit
faker.gear.rider("Velvet Wolves");
faker.gear.faultReport(); // item, issue, severity, text
faker.gear.bass(); // also amp(), drumKit(), synth() and pedal()
```

## Gigs and tours

Bands, venues, songs and cities are real. Which band plays where, ticket prices and budgets are
made up, and so is every festival lineup.

```ts
faker.gig.show({ city: "Copenhagen" }); // venue, doors, set time, curfew, price, support
faker.gig.setlist("Velvet Wolves", { length: 14 }); // opener, singles, one cover at most, encore
faker.tour.run({ legs: ["EU", "UK"], showsPerLeg: 6 }); // routed days with off days and ferries
faker.tour.crew();
faker.tour.budget(); // or pass a run
faker.festival.lineup("Copenhell", { days: 4 }); // headliner to opener per day
faker.soundcheck.log("Velvet Wolves"); // channel by channel
```

## Fans and community

The people in front of the stage are invented: no real account or address. E-mail is always
`@example.test`, street names are wordplay and prices are made up.

```ts
faker.fans.profile(); // handle, first gig, favourite era and taste across six genres
faker.fans.review({ target: "Velvet Wolves", kind: "gig" }); // fan voice, rated 1 to 6
faker.fans.merchOrder("Velvet Wolves"); // sizes, colourways, total and a shipping address
faker.community.thread(); // forum thread with category and replies
faker.community.message("tour"); // group chat: "tour", "label" or "fans"
```

## Music shop

A made-up store selling real products: products, stock, reviews, orders and returns. Prices are
rough, and stock, ratings and reviews are invented. Prices are in DKK for `da`, SEK for `sv` and EUR for `en`.

```ts
faker.shop.product({ category: "pedal" }); // sku, price, sale price, stock, rating, delivery
faker.shop.products(12); // unique SKUs
faker.shop.review();
faker.shop.order(); // lines, shipping and total that add up
faker.shop.returnRequest();
```

## Music business

Contracts, royalty statements, invoices and grant applications for finance and admin demos. Every act,
company and figure is invented, and there are no account, VAT or company numbers.

```ts
faker.business.contract({ kind: "record" }); // term, territory, share, advance, clause
faker.business.royaltyStatement(); // last quarter, with the advance recouped first
faker.business.invoice({ kind: "studioDay" }); // lines, VAT and total that add up
faker.business.grant(); // fund, programme, amount and deadline
```

## Basic values

```ts
faker.string.uuid();
faker.number.int({ min: 1, max: 10 });
faker.date.past(); // counted from refDate
faker.phone.number(); // reaches no one
faker.lorem.sentence(); // music words in the faker's language
```

## Companies

```ts
faker.company.company(); // name, registration number, website, phone, address
faker.company.jobTitle();
```

## Messages

```ts
faker.messages.message({ channel: "email" }); // sender, recipient, subject, body, time
faker.messages.notification();
```

## Events

```ts
faker.events.event({ type: "rehearsal" }); // title, location, start, end, organizer, attendees
faker.events.events(10); // soonest first
```

## Linked data

One company with users, messages and events that refer to each other, for apps with several tables.

```ts
faker.workspace.workspace({ users: 8, messages: 20, events: 10 });
```

## Users and addresses

General data for any app. Names come from musicians, streets are music wordplay in real cities and e-mail
is under `example.test`.

```ts
faker.users.user({ role: "editor" }); // id, name, handle, e-mail, role, genre, address, dates
faker.users.users(20); // unique e-mail addresses
faker.address.full(); // street, postal code, area, city, country
```

## Data sources

Artists, members, albums, tracks and labels come from [MusicBrainz](https://musicbrainz.org) (CC0);
rebuild them with `bun run scripts/generate-discography.ts`. rockfaker is not affiliated with any
artist, maker or venue, and names and trademarks belong to their owners.

## MCP server

Lets an AI assistant ask for seeded rock data without writing code. Two tools: `list_methods`
and `generate` (method, args, count, seed, locale, refDate). No extra dependencies; it runs over
stdio and comes with the npm package:

```bash
claude mcp add rockfaker -- npx -y -p rockfaker rockfaker-mcp
```

Other MCP clients use the same command: `npx -y -p rockfaker rockfaker-mcp`.

## Command line

```bash
npx rockfaker users 100 --locale da --format csv
```

Writes JSON, CSV or SQL; `npx rockfaker --help` lists the options.

## Playground

```bash
bun run playground
```

## Development

```bash
bun install
bun test
bun run build
bun run fixtures:gen
```

## Why not FakerJS?

| | FakerJS | rockfaker |
| --- | --- | --- |
| Bundle | ~8 MB | ~7 KB packed |
| Dependencies | Several | Zero (library) |
| Weighted data | No | Yes |
| Seeded | Verbose | One-liner |
| Fixtures + Mockoon | BYO | Built-in |

## License

MIT

## Education demo data (`da` locale)

Seeded and deterministic, for local demos of a learning platform:

```ts
const faker = createRockstarFaker({ locale: "da", seed: 42 });
const orgs = faker.education.organisations(2); // { id, slug, name, hostname: "<slug>.localhost" }
const members = faker.education.members(orgs[0], { admins: 1, teachers: 2, learners: 12 });
const bundle = faker.education.demoBundle(); // orgs, members, courses, lessons, quizzes, attempts
```

Members carry world-famous musician names (pass `{ names: "locale" }` for locale names). Emails use `<org slug>.example.test` (reserved test TLD), ASCII only. The committed bundle is
`fixtures/education/demo.seed-42.json`; regenerate with `bun run fixtures:gen`.
Quizzes are general music questions and are not matched to a lesson's topic.


## Music industry objects (`da` and `en`)

Whole, coherent objects instead of loose strings. Names of bands, labels and venues are
real, from MusicBrainz.

```ts
const { industry } = createRockstarFaker({ locale: "en", seed: 42 });
industry.band();    // { name, genre, formedYear, origin, members: [{ name, stageName, instrument }] }
industry.album();   // { title, artist, year, label, genre, tracks: [{ title, durationSec, bpm, key, timeSignature, isrc }] }
industry.tour({ shows: 8 }); // { name, artist, dates: [{ date, venue, city, country, ticketPrice }] }
industry.venue();   // { name, city, country, capacity }
industry.term();    // { term: "Rider", definition: "..." }  also: instrument(), bpm(), key(), isrc()
```


## Places (`da` and `en`)

Seeded places with rooms, bands and people. Kinds are `studio_house`, `rehearsal_association`, `band`.

```ts
const { places } = createRockstarFaker({ locale: "da", seed: 42 });
places.place("studio_house", { famous: true }); // real name, e.g. "Hitsville U.S.A.", with famous.knownFor
places.placeBundle("rehearsal_association");    // rooms, bands sharing rooms, members, a board
places.demoBundle();                             // { places: [...] }, ids place-1 … place-4
```

- **Rooms** have a kind (`control_room`, `live_room`, `vocal_booth`, `mixing_suite`, `drum_room`,
  `rehearsal_room`), a size in m², a capacity and a tenancy: `tenant` (one band), `time_share`
  (2–3 bands) or `vacant` (studio houses only). Names follow the place: "Studie B",
  "Kilmister-rummet", "The Loft".
- **Roles**: `owner`, `board_member`, `tenant`, `time_share`, `engineer`, `internal`. A person has
  `roles`, most important first; an association's board is drawn from its member bands
  (`["board_member", "time_share"]`). In a band place one member is `owner` (shown as
  "Administrator"). Words per kind are in `labels` in the fixture.
- **People**: owners, staff and engineers carry world-famous musician names; band members come from
  `industry.band()`. Emails are `<name>@<place slug>.example.test` (reserved test TLD), ASCII only.
- **Famous places** are real (studios, rehearsal rooms, music associations); some have closed.
  Their `knownFor` is in English in both locales.

Committed fixtures, regenerated by `bun run fixtures:gen` and checked by `bun run fixtures:check`:

| File | Contents |
| --- | --- |
| `fixtures/places/places.da.seed-42.json` | `{ _meta, labels, actors, places }` in Danish |
| `fixtures/places/places.en.seed-42.json` | Same shape in English |
| `fixtures/places/famous-places.json` | `{ studios, rehearsalRooms, associations }` |
| `fixtures/places/intranet.da.seed-42.json` | `{ _meta, intranets }`: rooms, leases, messages, notices, rules, details per place |
| `fixtures/places/intranet.en.seed-42.json` | Same shape in English |

Lease states are `active`, `notice` (ends `endDayOffset` days after the test's today, within three
months) and `starting` (starts `startDayOffset` days ahead). Day and minute offsets are relative to
the test's own clock, so a test with a settable time places them where it needs. Only studio houses
have leases.

`actors` are four fixed sign-in identities for tests, ids `00000000-0000-4000-8000-0000000000b1`
to `…b4` with roles `owner`, `tenant` (both at `place-1`), `outsider` and `team`; emails are
`<name>@places.example.test`.

Place ids are stable strings (`place-1`, `place-1-room-2`, `place-1-person-3`, `place-1-band-1`), not
UUIDs; map them to your own keys when you load them.
