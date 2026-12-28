---
title: "Fake UUIDs, numbers, dates and phone numbers"
description: "Seeded UUIDs, numbers, dates, phone numbers that reach no one and filler text made of music words."
---

# Basic values

The small building blocks of any app, seeded like everything else in rockfaker. The same seed gives the
same values, so do not use them as secrets.

## Identifiers and numbers

```ts
faker.string.uuid();
faker.string.alphanumeric(8);
faker.string.numeric(6);
faker.number.int({ min: 1, max: 10 });
faker.number.float({ min: 0, max: 5, fractionDigits: 1 });
```

<Try method="string.uuid" />

## Dates

Dates are counted from `refDate`, not from today. For tour dates, release Fridays and rehearsal slots,
see [Time and handles](/reference/time).

```ts
faker.date.past();
faker.date.future({ years: 2 });
faker.date.recent({ days: 7 });
faker.date.soon({ days: 7 });
faker.date.between({ from: "2025-01-01", to: "2025-12-31" });
faker.date.birthdate({ min: 18, max: 65 });
```

<Try method="date.past" />

## Phone numbers

No number reaches anyone: `en` uses the 555-0100 to 555-0199 range reserved for fiction, `sv` uses
070-174 06 05 to 99, and `da` numbers start with 00 after the country code, which no subscriber has.

```ts
faker.phone.number();
```

<Try method="phone.number" />

## Filler text

Words from the rehearsal room, in the faker's language.

```ts
faker.lorem.word();
faker.lorem.words(3);
faker.lorem.sentence();
faker.lorem.paragraph();
```

<Try method="lorem.paragraph" />
