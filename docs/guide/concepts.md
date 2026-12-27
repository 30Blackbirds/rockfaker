---
title: "Seeds, locales and composing test data"
description: "How seeds keep fake data repeatable, how locales work and how to compose strings with templates."
---

# Seeds, locales and composing

## Seeds

```ts
const a = createRockstarFaker({ seed: 1975 });
const b = createRockstarFaker({ seed: 1975 });
a.person.fullName() === b.person.fullName(); // true

a.seed(1975); // rewind to the top of the set
```

Without a seed you get a new one every time. The older modules (`person`, `band`, `education`,
`industry`, `places`, `intranet`, `world`) share one stream, so the order of calls matters. The
newer modules each have their own stream, so calling one never changes what another returns.

Seeded output is checked by snapshot tests. A change that would move it is treated as a breaking
change.

## Reference date

Relative dates are counted from `refDate`, never from the clock. It defaults to 1 January 2026.

```ts
createRockstarFaker({ seed: 42, refDate: "2027-06-01" }).time.tourDates(5);
```

## Locales

`en`, `da` and `sv`. They have the same methods.

```ts
const faker = createRockstarFaker({ locale: "sv" });
faker.setLocale("da");
```

<Try method="community.thread" />

## Composing

```ts
const { engine } = faker;
engine.multiple(() => faker.band.name(), { count: [3, 6] });
engine.unique(() => faker.band.genre(), { count: 4 }); // no band booked twice
engine.bool(0.2); // one in five
engine.fork("merch-stand"); // its own stream, like a separate track on the mixer
faker.template("{{band.name}} live at {{world.festival.name}}");
```

## The one rule

Every piece of fake data carries a musical reference: a name, a genre, a song-like title, a venue
word or a bit of wordplay. A course is not just maths; it is maths in 7/8.
