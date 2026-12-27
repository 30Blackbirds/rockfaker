---
title: "Fake profiles, reviews and chat messages"
description: "Fake fan profiles, reviews, merch orders, forum threads and group chat messages."
---

# Fans and community

The people in front of the stage. All invented.

## fans

A profile with a first gig and taste across six genres, short reviews and merch orders.

```ts
faker.fans.profile();
faker.fans.review({ target: "Velvet Wolves", kind: "gig" });
faker.fans.merchOrder("Velvet Wolves");
```

<Try method="fans.profile" />

## community

Forum threads and group chats: tour, label and fans.

```ts
faker.community.thread();
faker.community.message("tour");
```

<Try method="community.message" :args='["tour"]' />
