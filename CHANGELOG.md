# Changelog

Notable changes to rockfaker. Versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [3.9.0] - 2026-12-29

### Added

- `rockfaker` command: seeded data as JSON, CSV or SQL from the terminal, for example
  `npx rockfaker users 100 --locale da --format csv`.
- `workspace` module: one company with users, messages and events that refer to each other. Also
  importable as `rockfaker/workspace`, with a fixture, its JSON Schema and `GET /workspace` in the
  demo API. Existing output is unchanged.

### Changed

- `users.users` and `company.companies` no longer throw when you ask for more than there are
  distinct names; further e-mail addresses and company names get a number. Output that worked
  before is unchanged.

## [3.8.0] - 2026-12-29

### Added

- `events` module: calendar and booking events (rehearsals, concerts, meetings, workshops and
  parties) with locations, times, organizers and attendees. Also importable as `rockfaker/events`,
  with a fixture, its JSON Schema and `GET /events` in the demo API. Existing output is unchanged.

## [3.7.0] - 2026-12-29

### Added

- `messages` module: e-mails, chat and text messages and notifications with senders, recipients,
  subjects and timestamps. Also importable as `rockfaker/messages`, with a fixture, its JSON Schema
  and `GET /messages` in the demo API. Existing output is unchanged.

## [3.6.0] - 2026-12-28

### Added

- `company` module: invented companies with names, registration numbers, test domains, addresses,
  departments, job titles and slogans. Also importable as `rockfaker/company`, with a fixture, its JSON
  Schema and `GET /companies` in the demo API. Existing output is unchanged.

## [3.5.0] - 2026-12-28

### Added

- `string`, `number`, `date`, `phone` and `lorem` modules for basic values: UUIDs, numbers, dates
  counted from `refDate`, phone numbers that reach no one and filler text made of music words.
  Also importable as `rockfaker/string` and so on. Existing output is unchanged.

## [3.4.1] - 2026-12-27

### Changed

- Better search and share information on rockfaker.dev and in the npm description and keywords.

## [3.4.0] - 2026-12-27

### Added

- `users` and `address` modules for any app, also as `rockfaker/users` and `rockfaker/address`, with a
  users fixture, its JSON Schema and `GET /users` in the demo API.

## [3.3.0] - 2026-12-27

### Added

- `business` module: invented music-business contracts, royalty statements, invoices and grant
  applications, also as `rockfaker/business`.

## [3.2.0] - 2026-12-27

### Added

- JSON Schemas for every fixture: `rockfaker/schemas/<name>.schema.json`, also at
  `https://rockfaker.dev/schemas/`.

## [3.1.0] - 2026-12-27

### Added

- An entry point for each module, such as `rockfaker/gig` with `createGig()`. The seeded output is
  the same as from the full faker.

## [3.0.0] - 2026-12-26

### Changed

- **Breaking:** the fixtures and the Mockoon demo API are generic. Files moved and the mock was
  renamed; see [Upgrading](https://rockfaker.dev/guide/upgrading) for the old and new paths.
  The library, its methods and its seeded output are the same as in 2.0.0.
- Releases are published to npm from GitHub Actions, with provenance.

### Removed

- **Breaking:** the tenant bootstrap, theme token and key set fixtures.

### Fixed

- The `education` module has English demo data, so it works with the `en` locale.

### Documentation

- Installing from npm, running the MCP server with `npx` and setting up Mockoon.

## [2.0.0] - 2026-12-25

The first version on npm.

### Added

- Modules: `time`, `handle`, `catalog`, `gear`, `gig`, `tour`, `festival`, `soundcheck`, `fans`,
  `community`, `shop`, `world`, `places`, `intranet` and `industry`, plus seeded education demo
  data.
- Engine tools: `fork`, `multiple`, `unique`, `bool`, `template` and `refDate`.
- A Swedish locale.
- An MCP server (`rockfaker-mcp`) that gives AI assistants seeded data.
- A documentation site with an API reference at [rockfaker.dev](https://rockfaker.dev).

### Changed

- **Breaking:** invented bands, records, gear and venues are replaced by real ones, so seeded
  output differs from 1.x. See [Upgrading](https://rockfaker.dev/guide/upgrading).

Versions before 2.0.0 were not published to npm; their history is in git.

[Unreleased]: https://github.com/30Blackbirds/rockfaker/compare/v3.9.0...HEAD
[3.9.0]: https://github.com/30Blackbirds/rockfaker/releases/tag/v3.9.0
[3.8.0]: https://github.com/30Blackbirds/rockfaker/releases/tag/v3.8.0
[3.7.0]: https://github.com/30Blackbirds/rockfaker/releases/tag/v3.7.0
[3.6.0]: https://github.com/30Blackbirds/rockfaker/releases/tag/v3.6.0
[3.5.0]: https://github.com/30Blackbirds/rockfaker/releases/tag/v3.5.0
[3.4.1]: https://github.com/30Blackbirds/rockfaker/releases/tag/v3.4.1
[3.4.0]: https://github.com/30Blackbirds/rockfaker/releases/tag/v3.4.0
[3.3.0]: https://github.com/30Blackbirds/rockfaker/releases/tag/v3.3.0
[3.2.0]: https://github.com/30Blackbirds/rockfaker/releases/tag/v3.2.0
[3.1.0]: https://github.com/30Blackbirds/rockfaker/releases/tag/v3.1.0
[3.0.0]: https://github.com/30Blackbirds/rockfaker/releases/tag/v3.0.0
[2.0.0]: https://github.com/30Blackbirds/rockfaker/commit/c810da8
