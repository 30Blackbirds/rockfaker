# Contributing

```bash
bun install
bun test
bun run build
bun run fixtures:check
```

- Every piece of fake data carries a musical reference.
- The published library has no runtime dependencies.
- The same seed must keep giving the same output; the golden snapshot checks it.
- Add user-visible changes to `CHANGELOG.md` under Unreleased.

The full rules are in [AGENTS.md](./AGENTS.md).
