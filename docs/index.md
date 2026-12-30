---
title: "Seeded fake data for JavaScript and TypeScript"
description: "Generate repeatable fake test data with a seed: people, users, addresses, shops and more, in English, Danish and Swedish. Zero dependencies, MIT."
layout: home
hero:
  name: rockfaker
  text: Test data with a backline
  tagline: Seeded fake data for development and tests. Every name, place and error message carries a musical reference, in English, Danish and Swedish.
  image:
    src: /pick.svg
    alt: A red guitar pick with a gold lightning bolt
  actions:
    - theme: brand
      text: Get started
      link: /guide/getting-started
    - theme: alt
      text: Try it in the browser
      link: /playground
features:
  - title: Same seed, same setlist
    details: A seed gives the same output every run, so tests and demos stay put.
  - title: Zero runtime dependencies
    details: The library is plain TypeScript and runs in Node, Bun and the browser.
  - title: Whole objects, not loose strings
    details: Bands with members, albums with tracklists, tours with off days, places with rooms.
  - title: Safe to publish
    details: E-mail and web addresses are under example.test. Bands, records, gear and venues are real; customers are not.
  - title: Fixtures and HTTP mocks
    details: Committed JSON and Mockoon environments serve the same data without writing code.
  - title: Ask your assistant
    details: A small MCP server lets an AI assistant generate data with a seed you choose.
---

## Install

```bash
npm install --save-dev rockfaker
```

Or `bun add -d rockfaker`. To get a file without writing code, use the [command line](/guide/cli):

```bash
npx rockfaker users 100 --format csv > users.csv
```

## One call to hear it

This runs the library in your browser. Change the seed or the language.

<Try method="gig.show" />
