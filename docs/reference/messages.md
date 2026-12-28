---
title: "Fake messages data"
description: "E-mails, chat and text messages and notifications with senders, recipients, subjects and timestamps."
---

# Messages

E-mails, chat and text messages and notifications for any app. Musicians write about soundchecks and
setlists. E-mail addresses are under `example.test`, phone numbers reach no one and times fall in the
30 days before `refDate`.

```ts
faker.messages.message();
faker.messages.message({ channel: "sms" }); // "email", "chat" or "sms"
faker.messages.messages(20); // newest first
```

<Try method="messages.message" />

## Notifications and single values

```ts
faker.messages.notification(); // level, title, body, createdAt, read
faker.messages.subject();
faker.messages.text();
```

<Try method="messages.notification" />
