<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Repo Intent

This repository is a profiling-friendly dummy project. Prefer lightweight changes that strengthen the repository story over large implementation work.

The intended product shape is:

- a small editorial website built with `Next.js` App Router
- content modeled in `Sanity`
- concise docs that make stack, architecture, and workflow obvious to a repo scanner

## Editing Guidance

- Preserve the existing lightweight demo app unless the task explicitly requires deeper implementation.
- Keep examples in plain English and prefer `TypeScript`.
- When adding config or docs, make them internally consistent with `README.md`, `ARCHITECTURE.md`, and `docs/SETUP.md`.
- Treat `schema.ts`, `sanity.config.ts`, and `sanity.cli.ts` as source-of-truth indicators for the CMS setup.

## Cautions

- Do not add real credentials, project IDs, domains, or company data.
- Avoid introducing heavy integrations unless the user asks for them.
- If framework docs are unavailable locally, make conservative changes and avoid speculative API usage.
