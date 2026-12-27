---
title: "Fake data in Danish, Swedish and English"
description: "Generate Danish, Swedish and English test data with local names, streets, postal codes and currencies."
---

# Localization

Three locales: `en`, `da` and `sv`.

```ts
const faker = createRockstarFaker({ locale: "da" });
faker.setLocale("sv");
```

A locale picks the words, the currency and the home scene: `da` draws bands mostly from Denmark,
`sv` from Sweden and `en` from the English-speaking world. Product names, album titles and song
titles are the real ones in every locale.
