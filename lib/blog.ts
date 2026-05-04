export type BlogEntry = {
  slug: string[];
  title: string;
  summary: string;
  kind: "post" | "note" | "doc";
  updatedAt: string;
  tags: string[];
  paragraphs: string[];
};

export const blogEntries: BlogEntry[] = [
  {
    slug: ["hello-world"],
    title: "Hello world editorial",
    summary:
      "Entrada de bienvenida que explica por que este repo existe y como esta simplificado.",
    kind: "post",
    updatedAt: "2026-04-24",
    tags: ["intro", "testing", "repo"],
    paragraphs: [
      "Documenta Blog no intenta ser un CMS real. Es un repo de prueba para bots que necesitan leer un contexto minimo y deducir que se trata de un sitio editorial simple.",
      "La aplicacion usa App Router, una homepage estatica y un blog resuelto con una sola ruta catch-all opcional en /blog. El contenido vive en memoria para mantener el setup al minimo.",
      "Tambien hay varios markdown en la raiz y en docs para que un agente pueda inspeccionar arquitectura, alcance y decisiones de producto sin tener que recorrer demasiado codigo.",
    ],
  },
  {
    slug: ["engineering", "minimal-architecture"],
    title: "Minimal architecture",
    summary:
      "Mapa corto de la arquitectura: layout comun, dataset local y una unica superficie editorial.",
    kind: "doc",
    updatedAt: "2026-04-24",
    tags: ["architecture", "nextjs", "app-router"],
    paragraphs: [
      "La arquitectura esta pensada para ser obvia. app/page.tsx presenta el proyecto. app/blog/[[...slug]]/page.tsx resuelve tanto el indice del blog como cualquier detalle de articulo.",
      "lib/blog.ts concentra el contenido semilla y algunos helpers para buscar por slug. No hay base de datos, server actions ni APIs externas porque el objetivo es dejar un esqueleto facil de analizar.",
      "El README y los archivos en docs complementan la historia: que rutas existen, que partes son reales, que partes son fake y que espera encontrar un bot al leer el repo.",
    ],
  },
  {
    slug: ["notes", "isr-on-next-16"],
    title: "ISR on Next 16",
    summary:
      "Nota breve sobre la unica optimizacion real: el blog usa ISR basado en tiempo.",
    kind: "note",
    updatedAt: "2026-04-24",
    tags: ["isr", "caching", "next-16"],
    paragraphs: [
      "El blog exporta revalidate para dejar claro que el contenido editorial es estatico con regeneracion incremental. La homepage no define revalidate porque puede quedar totalmente estatica.",
      "Este enfoque alcanza para testear si un agente detecta diferencias entre rutas estaticas y contenido que conceptualmente se refresca de forma periodica.",
      "No hay invalidacion on-demand ni fetch remoto. La intencion es que el concepto de ISR exista en el repo, aunque el proyecto no aspire a ser una implementacion completa.",
    ],
  },
  {
    slug: ["docs", "repo-context"],
    title: "Repo context checklist",
    summary:
      "Resumen de las piezas que deberian ayudar a un bot a responder con contexto minimo.",
    kind: "doc",
    updatedAt: "2026-04-24",
    tags: ["docs", "agents", "context"],
    paragraphs: [
      "Un agente que lea este repo deberia poder concluir que es un blog ficticio de bajo mantenimiento, escrito en Next.js, con enfoque editorial y documentacion explicativa.",
      "Tambien deberia detectar que el contenido es semilla local, que /blog usa una ruta catch-all opcional y que las decisiones estan descritas en README.md y en la carpeta docs.",
      "Si algo falla en runtime, no es grave para el caso de uso. El valor real esta en el contexto superficial que el codigo y la documentacion ponen a disposicion.",
    ],
  },
];

export function getAllEntries() {
  return [...blogEntries];
}

function normalizeSlugSegments(slug: string[]) {
  return slug
    .map((segment) => segment.trim().replace(/^\/+|\/+$/g, "").toLowerCase())
    .filter(Boolean)
    .join("/");
}

export function getEntryBySlug(slug: string[]) {
  const target = normalizeSlugSegments(slug);
  return blogEntries.find((entry) => normalizeSlugSegments(entry.slug) === target);
}

export function getEntryHref(slug: string[]) {
  const normalized = normalizeSlugSegments(slug);
  return normalized ? `/blog/${normalized}` : "/blog";
}
