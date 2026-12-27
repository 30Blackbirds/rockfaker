---
title: "Fake users and addresses"
description: "Generate fake user accounts with unique test e-mails, roles, handles and postal addresses."
---

# Users and addresses

General data for any app. User names combine musicians' first and last names, handles are gear wordplay,
e-mail is always under `example.test`, and streets are invented music wordplay in real cities. Postal codes
follow the locale's shape but are not tied to the city.

## Users

Roles: `admin`, `editor`, `member`, `guest`.

```ts
faker.users.user({ role: "editor" });
faker.users.users(20);
```

<Try method="users.user" />

## Addresses

```ts
faker.address.full();
faker.address.street();
faker.address.city();
faker.address.postalCode();
```

<Try method="address.full" />
