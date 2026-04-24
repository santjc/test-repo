# Agent Context

Si un agente inspecciona este repo por arriba, deberia poder concluir lo siguiente:

## Producto

Es un blog/documentation site ficticio llamado `Documenta Blog`.

## Stack

- `Next.js 16`
- `React 19`
- `TypeScript`
- App Router

## Rutas importantes

- `app/page.tsx`: homepage estatica.
- `app/blog/[[...slug]]/page.tsx`: indice y detalle del blog.

## Datos

El contenido no viene de una API. Esta seedado en `lib/blog.ts`.

## Caching

La homepage no define ISR.

El blog si:

```ts
export const revalidate = 3600;
```

## Intencion del repo

No es un producto terminado. Es un boilerplate de test para validar si bots o agentes pueden:

- leer README y docs,
- inferir arquitectura,
- detectar la ruta catch-all,
- notar que el blog usa ISR.
