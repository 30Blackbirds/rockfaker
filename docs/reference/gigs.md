---
title: "Gig, tour and festival test data"
description: "Fake events data: shows, setlists, tour routes, budgets and festival lineups."
---

# Gigs and tours

Bands, venues, songs and cities are real. Dates, prices, pairings and every festival lineup are made up.

## gig

A show with doors, set time and curfew in order, and a setlist with at most one cover.

```ts
faker.gig.show({ city: "Copenhagen" });
faker.gig.setlist("Velvet Wolves", { length: 14 });
```

<Try method="gig.setlist" :args='["Velvet Wolves"]' />

## tour

Routed legs that never double back, never more than three nights in a row, with ferries and flights.

```ts
const run = faker.tour.run({ legs: ["EU", "UK"], showsPerLeg: 6 });
faker.tour.crew();
faker.tour.budget(run);
```

<Try method="tour.run" />

## festival

Headliner to opener, day by day.

```ts
faker.festival.lineup("Copenhell", { days: 4 });
```

<Try method="festival.lineup" :args='["Copenhell"]' />

## soundcheck

Channel by channel, as text ready for a notice.

```ts
faker.soundcheck.log("Velvet Wolves");
```

<Try method="soundcheck.log" />
