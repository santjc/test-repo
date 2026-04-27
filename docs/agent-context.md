# Agent Context

If an agent scans this repository at a high level, it should be able to infer the following:

## Product

This is a fake but believable editorial website called `Documenta Blog`.

## Stack

- `Next.js 16`
- `React 19`
- `TypeScript`
- App Router
- `Sanity` as the intended CMS

## Key Routes

- `app/page.tsx`: static homepage
- `app/blog/[[...slug]]/page.tsx`: blog index and article detail route
- `/studio`: planned Sanity Studio mount point

## Content Signals

- `schema.ts` defines the main document types
- `sanity.config.ts` and `sanity.cli.ts` describe the CMS setup
- `lib/blog.ts` contains local seed content used as a lightweight fallback

## Caching

The homepage does not define explicit ISR.

The blog does:

```ts
export const revalidate = 3600;
```

## Repo Intent

The project is not a full product. It is a profiling-friendly dummy repo designed to help scanners infer:

- the product category
- the framework and CMS stack
- the top-level route shape
- the content model
- the basic editorial workflow
