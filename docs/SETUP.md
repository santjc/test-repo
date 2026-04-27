# Setup

This repository is intentionally small, but it is documented like a real `Next.js` + `Sanity` project.

## Requirements

- Node.js 20+
- npm 10+

## Install

```bash
npm install
```

## Run the Website

```bash
npm run dev
```

The public app is expected at `http://localhost:3000`.

## Run the CMS

```bash
npm run sanity:dev
```

The repo assumes a Sanity Studio mount at `/studio` for local editorial work.

## Environment Variables

Create a local `.env.local` file with fake development values as needed:

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SANITY_PROJECT_ID=demo1234
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_READ_TOKEN=replace-me-with-a-fake-token
SANITY_STUDIO_PREVIEW_URL=http://localhost:3000
```

## Notes

- Use fake values only in this repo.
- The site can still be profiled even if the Sanity dataset is not live.
- Local seed content in `lib/blog.ts` keeps the frontend demo lightweight while the CMS layer remains visible in config and docs.
