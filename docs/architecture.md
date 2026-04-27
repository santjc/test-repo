# Architecture

`Documenta Blog` is structured to feel like a small production-ready editorial site without requiring a heavy implementation.

## Core Shape

- `Next.js 16` with the App Router powers the public site.
- `Sanity` provides the intended CMS and schema layer.
- `lib/blog.ts` keeps a tiny local seed dataset so the app still works as a minimal demo.
- Markdown docs explain the architecture, setup, and content model in plain English.

## Public App

The current public routes are intentionally compact:

- `app/page.tsx` is the homepage
- `app/blog/[[...slug]]/page.tsx` handles both the blog index and article detail pages
- `app/layout.tsx` owns shared metadata and global layout concerns

This single catch-all route makes the routing story easy to inspect while still looking like a realistic App Router project.

## CMS Layer

The repository includes the main files a profiler would expect in a Sanity-backed codebase:

- `sanity.config.ts`
- `sanity.cli.ts`
- `schema.ts`

The content model is intentionally small and includes:

- `page`
- `post`
- `author`
- `siteSettings`

## Rendering Strategy

- the homepage is static by default
- the blog uses time-based revalidation with `revalidate = 3600`
- the repo is set up to support published CMS content later, while local seed content keeps local testing friction low today

## Major Trade-Off

This repository optimizes for inspectability over completeness. It looks like a plausible early-stage `Next.js` + `Sanity` product, but avoids database, auth, background jobs, and advanced content delivery so repo-profiling tests can focus on high-signal files.
