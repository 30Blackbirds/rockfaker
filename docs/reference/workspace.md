---
title: "Linked fake data for several tables"
description: "One invented company with users, messages and events that refer to each other, for apps with several related tables."
---

# Linked data

The other topics make each list on its own. A workspace belongs together: the users have e-mail
addresses on the company's domain, messages go from one user to another, and events are organized and
attended by the users.

```ts
const data = faker.workspace.workspace();
data.users; // also data.company, data.messages and data.events

// 8 users, 20 messages and 10 events unless you say otherwise
faker.workspace.workspace({ users: 25, messages: 100, events: 30 });
```

<Try method="workspace.workspace" />

A workspace needs at least two users. The first one is an admin, messages are e-mail or chat, and the
same seed gives the same set. It is also the `fixtures/workspace/` fixture and `GET /workspace` in the
demo API.
