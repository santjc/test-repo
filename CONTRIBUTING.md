# Contributing

Keep changes small, readable, and consistent with the repo's lightweight purpose.

## Workflow

1. Create a focused branch such as `docs/update-setup` or `feat/content-schema`.
2. Make the smallest change that keeps the project story coherent.
3. Update docs when you change architecture, setup, or content-model assumptions.

## Checks

Run the basic project checks before opening a PR:

```bash
npm run lint
npm run typecheck
```

If you touch CMS-related files, review:

- `sanity.config.ts`
- `sanity.cli.ts`
- `schema.ts`
- `docs/CONTENT_MODEL.md`

## Content Guidelines

- Use fake but realistic names and examples.
- Do not commit secrets, tokens, or real customer data.
- Prefer plain English in documentation and examples.
