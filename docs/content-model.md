# Content Model

El contenido del blog vive en `lib/blog.ts` como un arreglo de objetos.

## Campos

- `slug`: segmentos de URL.
- `title`: titulo visible y metadata.
- `summary`: resumen corto.
- `kind`: `post`, `note` o `doc`.
- `updatedAt`: fecha simple en texto.
- `tags`: lista minima de etiquetas.
- `paragraphs`: cuerpo en bloques de texto.

## Por que asi

Este modelo no busca ser flexible ni escalable. Busca ser legible:

- un bot puede leerlo rapido,
- una persona puede editarlo sin contexto extra,
- la ruta catch-all puede renderizar indice y detalle sin depender de otra capa.

## Alcance editorial ficticio

El sitio simula un blog tecnico/editorial sobre:

- arquitectura minima,
- decisiones de framework,
- notas de ISR,
- contexto del repo para agentes.
