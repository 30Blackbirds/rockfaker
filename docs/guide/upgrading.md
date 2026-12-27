---
title: "Upgrading rockfaker"
description: "What changes when you upgrade rockfaker to version 2.0 or 3.0: seeded output, fixture paths and the mock API."
---

# Upgrading to 2.0

Version 2.0 swaps invented names for real ones. The method names are the same, but **seeded output
is different**, so update snapshots and any test that expects a particular value.

- Bands, albums, songs, members and labels come from MusicBrainz.
- Guitars, amps, drums, synths, pedals and shop products are real makers and models.
- Venues are real; their capacity is approximate.
- `band.setlist` and `gig.setlist` use one band's own songs, so a setlist is never longer than
  that band's songs.
- `gear.amp({ watts })` returns the real amp closest to that power and reports its wattage.
- `industry.album()` and `catalog.album()` return real albums with their tracklists.

## Upgrading to 3.0

The library and its methods are unchanged. Fixtures and the mock are now generic:

| 2.x | 3.0 |
| --- | --- |
| The places and intranet fixtures | `fixtures/places/` |
| The courses fixture | `fixtures/education/courses.seed-42.json` |
| Tenant bootstrap, theme tokens and key set fixtures | Removed |
| The old Mockoon environment | `mockoon/demo-api.json` with `/courses`, `/places`, `/gigs`, `/products` |

The test identities in the places fixtures now use `@places.example.test`.
