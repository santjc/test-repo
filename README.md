# Documenta Blog

`Documenta Blog` is a small editorial website and documentation sandbox built to look like an early-stage production `Next.js` + `Sanity` project.

The repository is intentionally lightweight, but it should still give a profiler enough signals to infer the main stack and workflow:

- `Next.js 16` with the App Router
- `React 19` and `TypeScript`
- `Sanity Studio` mounted at `/studio`
- editorial content types such as `page`, `post`, `author`, and `siteSettings`
- a docs-first repo with clear setup and architecture notes

## Product Summary

The app represents a small content-led website for a studio or editorial brand. The public surface is intentionally simple:

- `/` is the marketing-style homepage
- `/blog` is the editorial index
- `/blog/*` is resolved by the catch-all route in `app/blog/[[...slug]]/page.tsx`
- `/studio` is the planned authoring surface for editors

To keep this repository easy to run during manual profiling tests, some page content is still seeded locally in `lib/blog.ts`. The repository context, config files, and schema are structured as if published content is managed in Sanity.

## Stack Summary

- frontend: `Next.js`, App Router, `TypeScript`
- content platform: `Sanity Studio`, schema in `schema.ts`
- deployment target: `Vercel` or any container platform that can run a standalone Next.js build
- runtime concerns: simple middleware, image remote patterns, and a small set of contributor docs

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Start the app:

```bash
npm run dev
```

3. Optional: run the Sanity Studio locally:

```bash
npm run sanity:dev
```

The website defaults to `http://localhost:3000`. Studio is expected at `http://localhost:3000/studio` when the CMS is wired into the app shell.

## Deployment Note

The repo is configured like a production-facing Next.js app that can ship as a standalone build. A typical deployment would run the public site on Vercel and connect it to a hosted Sanity dataset for editorial content.

## Content Workflow

Editors create or update pages, posts, and site settings in Sanity Studio. Published content is intended to be consumed by the Next.js site, while local seed content remains available as a fallback during early development and test profiling.

## Supporting Docs

- `ARCHITECTURE.md`
- `CONTRIBUTING.md`
- `docs/README.md`
- `docs/architecture.md`
- `docs/SETUP.md`
- `docs/CONTENT_MODEL.md`
- `docs/agent-context.md`
// edited by bridge runner v1
