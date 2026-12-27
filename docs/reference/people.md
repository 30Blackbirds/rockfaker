---
title: "Fake names and bands"
description: "Generate fake person names, stage names, bands, albums and setlists from musicians, with a seed."
---

# People and bands

Names of players and the bands they are in.

## person

Names weighted towards the legends of each language.

```ts
faker.person.firstName();
faker.person.lastName();
faker.person.fullName();
faker.person.stageName();
```

<Try method="person.fullName" />

## band

Band names, genres, albums, a short bio and a setlist.

```ts
faker.band.name();
faker.band.genre();
faker.band.album();
faker.band.bio();
faker.band.setlist(4);
```

<Try method="band.setlist" :args='[4]' />
