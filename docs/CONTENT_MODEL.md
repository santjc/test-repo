# Content Model

The Sanity schema is intentionally small and covers the core editorial needs of the site.

## `page`

Reusable marketing or evergreen pages.

Fields:

- `title`
- `slug`
- `description`
- `body`

Typical examples:

- home
- about
- services

## `post`

Editorial content for the `/blog` section.

Fields:

- `title`
- `slug`
- `excerpt`
- `publishedAt`
- `author`
- `body`
- `featuredImage`

## `author`

Simple author profile used by blog posts.

Fields:

- `name`
- `slug`
- `role`
- `bio`
- `avatar`

## `siteSettings`

Singleton-style configuration for shared site metadata.

Fields:

- `siteTitle`
- `siteDescription`
- `primaryNavigation`
- `footerText`
- `ogFallbackTitle`

## Modeling Notes

- Slugs should be human-readable and stable.
- `post.author` references `author`.
- `siteSettings` is intended to be edited infrequently but read often.
