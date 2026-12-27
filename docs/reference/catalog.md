---
title: "Album, track and record label test data"
description: "Test data for music catalogs: albums, tracklists, record labels, credits and reviews."
---

# Catalog and industry

What bands release and who releases it: real albums, tracklists and labels. Credits and reviews are made up.

## catalog

Albums with a release Friday inside the genre's era, tracklists with an opener and a closer, and reviews from magazines that do not exist.

```ts
faker.catalog.title("Grunge");
faker.catalog.format();
faker.catalog.tracklist({ count: 10 });
faker.catalog.album({ year: 1994 });
faker.catalog.discography("Velvet Wolves", { albums: 4 });
faker.catalog.credits();
faker.catalog.reviewBlurb();
```

<Try method="catalog.album" />

## industry

Instruments, keys, tempos, ISRC codes, glossary terms and whole band, album, venue and tour objects.

```ts
faker.industry.band();
faker.industry.album();
faker.industry.venue();
faker.industry.tour({ shows: 8 });
faker.industry.term();
faker.industry.isrc();
```

<Try method="industry.band" />
