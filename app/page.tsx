import Link from "next/link";

const highlights = [
  {
    title: "Blog catch-all",
    description:
      "Toda la seccion editorial vive en /blog y usa una sola ruta catch-all opcional.",
  },
  {
    title: "ISR simple",
    description:
      "Las paginas del blog se regeneran por tiempo con un revalidate alto y sin complejidad extra.",
  },
  {
    title: "Repo explicativo",
    description:
      "README, docs y contenido fake dejan suficiente contexto para que un agente infiera la arquitectura.",
  },
];

const docs = [
  "README.md",
  "docs/architecture.md",
  "docs/content-model.md",
  "docs/agent-context.md",
];

export default function Home() {
  return (
    <main className="page-shell">
       <section className="hero">
         <p className="eyebrow">Test Repo</p>
         <h1>basement.test</h1>
        <p className="lede">
          Boilerplate minimo en Next.js para simular un blog orientado a
          documentacion. La homepage es estatica y el blog vive en un unico
          catch-all con ISR.
        </p>
        <div className="actions">
          <Link className="button button-primary" href="/blog">
            Ir al blog
          </Link>
          <a className="button button-secondary" href="#contexto">
            Ver contexto
          </a>
        </div>
      </section>

      <section className="panel-grid" aria-label="Aspectos principales">
        {highlights.map((item) => (
          <article className="panel" key={item.title}>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
          </article>
        ))}
      </section>

      <section className="panel" id="contexto">
        <h2>Que deberia detectar un agente</h2>
        <p>
          Este repo finge ser un blog editorial chico con contenido en memoria,
          una sola superficie publica en <code>/blog</code> y varias notas en
          markdown para describir alcance, arquitectura y decisiones.
        </p>
        <ul className="plain-list">
          {docs.map((doc) => (
            <li key={doc}>
              <code>{doc}</code>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
