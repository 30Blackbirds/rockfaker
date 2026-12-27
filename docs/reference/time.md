---
title: "Seeded fake dates, handles and e-mails"
description: "Repeatable dates, social handles, URLs and e-mail addresses on reserved test domains."
---

# Time and handles

Dates that mean something, and internet identifiers that reach no one.

## time

Genre eras, release Fridays, tour runs, set times, festival weekends and rehearsal slots.

```ts
faker.time.eraOf("Grunge");
faker.time.releaseDate({ genre: "Grunge" });
faker.time.tourDates(8);
faker.time.setTime("headliner");
faker.time.festivalWeekend(2027, "Roskilde Festival");
faker.time.rehearsalSlots();
faker.time.relative("3 weeks ago");
```

<Try method="time.releaseDate" />

## handle

Every address is under `example.test`.

```ts
faker.handle.stageHandle();
faker.handle.email({ for: "Velvet Wolves", role: "booking" });
faker.handle.bandPage("Velvet Wolves", "tour");
faker.handle.setlistUrl();
faker.handle.ticketUrl();
faker.handle.avatarSeed("person-1");
faker.handle.hashtag("Wacken Open Air", 2027);
```

<Try method="handle.email" />
