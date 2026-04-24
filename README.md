# Documenta Blog

Repo minimo en `Next.js 16` para simular un blog/documentation site que un bot puede inspeccionar por encima y entender rapido.

La meta no es tener un producto completo. La meta es dejar señales claras en codigo, README, docs y configuracion para que un agente pueda contestar con contexto basico:

- Es un blog editorial chico.
- La homepage vive en `app/page.tsx`.
- Todo el blog vive en un unico catch-all: `app/blog/[[...slug]]/page.tsx`.
- El blog usa ISR con `revalidate`.
- El contenido es fake y vive en `lib/blog.ts`.

## Rutas

- `/`: homepage estatica, sin ISR explicito.
- `/blog`: indice editorial.
- `/blog/*`: detalle de entrada resuelto por el catch-all opcional.

## Estructura corta

- `app/layout.tsx`: metadata global y layout base.
- `app/page.tsx`: portada descriptiva.
- `app/blog/[[...slug]]/page.tsx`: indice + detalle del blog en un solo archivo.
- `lib/blog.ts`: contenido seed y helpers para resolver slugs.
- `docs/architecture.md`: resumen de arquitectura.
- `docs/content-model.md`: modelo de contenido ficticio.
- `docs/agent-context.md`: checklist de contexto para agentes.

## ISR

El blog exporta:

```ts
export const revalidate = 3600;
```

Eso alcanza para comunicar que la seccion editorial usa regeneracion incremental basada en tiempo. No hay invalidacion on-demand ni backend real.

## Correr localmente

```bash
npm run dev
```

Abrir `http://localhost:3000`.

## Notas

- El contenido esta hardcodeado a proposito.
- No hace falta que todo sea production-ready.
- El repo esta pensado para pruebas de agentes y bots que leen contexto superficial.
