---
title: "Fake data from the command line"
description: "Generate seeded fake data as JSON, CSV or SQL from the terminal with npx rockfaker, without writing any code."
---

# Command line

Fill a file or a database without writing code:

```bash
npx rockfaker users 100 --locale da --format csv > users.csv
npx rockfaker company 20 --format sql --table companies > companies.sql
npx rockfaker person.fullName 5 --seed 7
```

The first argument is a module or `module.method`, the second how many rows you want. A bare module
name means its list method, so `users` is `users.users`, `events` is `events.events` and `company`
is `company.companies`. `npx rockfaker --list` shows every method. Methods are called without
arguments of their own.

| Option | Meaning |
| --- | --- |
| `--format json\|csv\|sql` | Output format, `json` by default |
| `--table <name>` | Table name for `sql`, the method name by default |
| `--locale en\|da\|sv` | `en` by default |
| `--seed <integer>` | `42` by default; the same seed gives the same rows |
| `--ref-date <date>` | The date that relative dates count from |

In `csv` and `sql`, nested values such as a user's address are written as JSON text. The `sql`
output is one `INSERT` per row with double-quoted identifiers, as PostgreSQL and SQLite read them;
the table must already exist.

You can ask for up to 100,000 rows. When `users` or `company` runs out of distinct names, further
e-mail addresses and company names get a number (`tina.obel2@example.test`).
