---
title: "Fake company data"
description: "Invented companies with names, registration numbers, test domains, addresses, job titles and slogans."
---

# Companies

Invented companies for any app. Names, job titles and slogans are music wordplay. Every company is marked
`invented: true`, its web and e-mail addresses are under `example.test`, its phone number reaches no one
and its registration number starts with zeros.

```ts
faker.company.company();
faker.company.companies(20);
```

<Try method="company.company" />

## Single values

```ts
faker.company.name();
faker.company.department();
faker.company.jobTitle();
faker.company.slogan();
```

<Try method="company.jobTitle" />
