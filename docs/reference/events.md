---
title: "Fake events data"
description: "Calendar and booking events with titles, locations, start and end times, organizers and attendees."
---

# Events

Calendar and booking events for any app: rehearsals, concerts, meetings, workshops and parties. E-mail
addresses are under `example.test` and every event starts within the 90 days after `refDate`. Times are
in UTC.

```ts
faker.events.event();
faker.events.event({ type: "meeting" }); // "rehearsal", "concert", "meeting", "workshop" or "party"
faker.events.events(20); // soonest first
```

<Try method="events.event" />

## Single values

```ts
faker.events.title({ type: "concert" });
faker.events.location();
```

<Try method="events.title" />
