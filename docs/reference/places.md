---
title: "Studio, rehearsal room and lease test data"
description: "Test data for places with rooms, members, leases, notices and house rules."
---

# Places and intranet

Studio houses, rehearsal-room associations and bands sharing a room, with the daily life inside them. Famous places can be real. Tenants and their bands are invented, because they pay rent, fall behind and argue.

## places

Rooms, tenant bands, members and roles.

```ts
faker.places.famousStudio();
faker.places.place("studio_house", { famous: true });
faker.places.placeBundle("rehearsal_association");
faker.places.demoBundle();
```

<Try method="places.place" />

## intranet

Built on a place bundle: leases, kitchen messages, notices, house rules and contact details.

```ts
const bundle = faker.places.placeBundle("studio_house");
const leases = faker.intranet.leases(bundle);
faker.intranet.messages(bundle, faker.intranet.houseRooms(bundle.id)[0].id);
faker.intranet.notices(bundle, leases);
faker.intranet.details(bundle);
```

<Try method="intranet.rules" />
