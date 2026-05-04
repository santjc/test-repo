import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllEntries, getEntryBySlug, getEntryHref } from "@/lib/blog";

export const revalidate = 3600;
const entryKinds = ["post", "note", "doc"] as const;
type EntryKind = (typeof entryKinds)[number];

type BlogPageProps = {
  params: Promise<{
    slug?: string[];
  }>;
  searchParams: Promise<{
    kind?: string;
  }>;
};

export function generateStaticParams() {
  return getAllEntries().map((entry) => ({
    slug: entry.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;

  if (!slug?.length) {
    return {
      title: "Blog",
      description:
        "Indice editorial de Documenta Blog con contenido de ejemplo y enfoque minimal.",
    };
  }

  const entry = getEntryBySlug(slug);

  if (!entry) {
    return {
      title: "Articulo no encontrado",
    };
  }

  return {
    title: entry.title,
    description: entry.summary,
  };
}

export default async function BlogPage({ params, searchParams }: BlogPageProps) {
  const { slug } = await params;
  const { kind } = await searchParams;
  const entries = getAllEntries();
  const selectedKind = entryKinds.includes(kind as EntryKind)
    ? (kind as EntryKind)
    : undefined;
  const visibleEntries = selectedKind
    ? entries.filter((entry) => entry.kind === selectedKind)
    : entries;

  if (!slug?.length) {
    return (
      <main className="page-shell">
        <header className="hero">
          <p className="eyebrow">Blog</p>
          <div className="blog-header">
            <div>
              <h1>Notas para bots y humanos</h1>
              <p className="lede">
                Un indice editorial chico que resume arquitectura, alcance y
                decisiones del repo.
              </p>
            </div>
            <Link className="button button-secondary" href="/">
              Volver al inicio
            </Link>
          </div>
        </header>

        <section className="post-list">
          <div className="meta-row">
            <span>Filter:</span>
            <Link href="/blog">all</Link>
            {entryKinds.map((kindOption) => (
              <Link key={kindOption} href={`/blog?kind=${kindOption}`}>
                {kindOption}
              </Link>
            ))}
          </div>
          {visibleEntries.map((entry) => (
            <article className="post-card" key={entry.slug.join("/")}>
              <p className="eyebrow">{entry.kind}</p>
              <h2>
                <Link href={getEntryHref(entry.slug)}>{entry.title}</Link>
              </h2>
              <p>{entry.summary}</p>
              <div className="meta-row">
                <span>{entry.updatedAt}</span>
                <span>{entry.slug.join("/")}</span>
              </div>
            </article>
          ))}
        </section>
      </main>
    );
  }

  const entry = getEntryBySlug(slug);

  if (!entry) {
    notFound();
  }

  return (
    <main className="page-shell">
      <article className="article">
        <Link className="breadcrumb" href="/blog">
          /blog
        </Link>
        <p className="eyebrow">{entry.kind}</p>
        <h1>{entry.title}</h1>
        <p className="lede">{entry.summary}</p>

        <div className="meta-row">
          <span>Actualizado: {entry.updatedAt}</span>
          <span>Ruta: {entry.slug.join("/")}</span>
        </div>

        <ul className="tag-list" aria-label="Etiquetas">
          {entry.tags.map((tag) => (
            <li className="tag" key={tag}>
              {tag}
            </li>
          ))}
        </ul>

        <div className="article-copy">
          {entry.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </article>
    </main>
  );
}
