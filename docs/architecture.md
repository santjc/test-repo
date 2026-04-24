# Architecture

`Documenta Blog` usa una arquitectura deliberadamente corta:

- `Next.js 16` con App Router.
- Una homepage estatica en `app/page.tsx`.
- Una sola ruta catch-all opcional en `app/blog/[[...slug]]/page.tsx`.
- Un dataset local en `lib/blog.ts`.

## Objetivo

El repo existe para probar agentes que reciben poco contexto del proyecto. Por eso la arquitectura evita capas extra:

- no hay CMS,
- no hay base de datos,
- no hay API propia,
- no hay autenticacion.

## Decision principal

La decision mas importante es resolver todo el blog dentro de `/blog` con un unico archivo de pagina. Eso hace que un agente pueda detectar rapidamente:

1. donde esta el contenido,
2. como se resuelven slugs,
3. que parte usa ISR.

## Render strategy

- `/` queda estatica.
- `/blog` y `/blog/*` usan `revalidate = 3600`.
- `generateStaticParams()` deja algunos slugs conocidos pregenerados.

## Trade-off

El trade-off es obvio: el proyecto no modela casos reales complejos. A cambio deja una historia muy facil de leer para testing y demos.
