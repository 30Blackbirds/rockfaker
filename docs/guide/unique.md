---
title: "Generate unique fake values"
description: "Generate lists of unique fake values, such as e-mail addresses or SKUs, without duplicates."
---

# Unique values

`engine.unique` calls a generator until it has enough different values.

```ts
faker.engine.unique(() => faker.band.name(), { count: 5 });
faker.engine.unique(() => faker.shop.product(), { count: 20, key: (p) => p.sku });
```

It throws when `maxAttempts` is reached, so asking for more values than exist fails loudly instead
of looping forever.
