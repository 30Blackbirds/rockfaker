---
title: "Fake invoices, contracts and royalty statements"
description: "Invented invoices, contracts, royalty statements and grant applications for finance and admin demos."
---

# Music business

Paperwork for finance and admin demos. Every act, company and figure is invented and marked
`invented: true`. There are no account numbers, IBANs, VAT numbers or company numbers, the VAT rates are
samples, and nothing here is legal or tax advice. Amounts are in DKK for `da`, SEK for `sv` and EUR for
`en`.

## Contracts

Kinds: `record`, `publishing`, `booking`, `merch`, `management`.

```ts
faker.business.contract({ kind: "record" });
```

<Try method="business.contract" />

## Royalty statements

```ts
faker.business.royaltyStatement({ act: "The Unpaid Encores" });
```

The statement covers the last full quarter before `refDate`. The act's share goes against the advance
before anything is payable.

<Try method="business.royaltyStatement" />

## Invoices and grants

Invoice kinds: `rehearsalRent`, `studioDay`, `backlineHire`.

```ts
faker.business.invoice({ kind: "studioDay" });
faker.business.grant();
```

<Try method="business.invoice" />
