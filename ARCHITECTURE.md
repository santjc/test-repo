# Architecture Overview

`Documenta Blog` is a compact `Next.js` App Router project shaped like an early-stage content platform.

## What Exists Today

- a public site in `app/`
- a small local editorial dataset in `lib/blog.ts`
- repo-level docs that describe setup, architecture, and contribution flow
- a minimal `Sanity` configuration and schema to make the CMS layer explicit

## Intended Product Shape

The long-term architecture is straightforward:

1. editors manage structured content in `Sanity`
2. the `Next.js` app renders published content for the public site
3. static and ISR-friendly routes keep the delivery model simple

## Main Concerns

- routing lives in `app/`
- content modeling lives in `schema.ts`
- CMS configuration lives in `sanity.config.ts` and `sanity.cli.ts`
- operational guidance lives in `docs/`

## Rendering Strategy

- homepage: static by default
- blog listing and detail pages: time-based revalidation
- studio: expected to live at `/studio`

## Non-Goals

This dummy repo intentionally avoids complex backend services, authentication, and deep data access layers. The goal is to present a believable repository profile with high-signal files, not a full implementation.
