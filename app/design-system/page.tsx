import Link from "next/link";

export const metadata = {
  title: "Design System",
};

const tags = ["next.js", "typescript", "sanity", "tailwind"];

export default function DesignSystemPage() {
  return (
    <main className="page-shell">
      <Link className="breadcrumb" href="/">
        ← Home
      </Link>

      <section className="hero">
        <p className="eyebrow">Design System</p>
        <h1>Components</h1>
        <p className="lede">
          Reference for the global CSS classes used across this project.
        </p>
        <div className="actions">
          <a className="button button-primary" href="#buttons">
            Buttons
          </a>
          <a className="button button-secondary" href="#tags">
            Tags
          </a>
        </div>
      </section>

      <section className="panel-grid" aria-label="Panel grid">
        <article className="panel">
          <h2>Panel one</h2>
          <p>Content inside a panel-grid item.</p>
        </article>
        <article className="panel">
          <h2>Panel two</h2>
          <p>Each column uses the panel surface style.</p>
        </article>
        <article className="panel">
          <h2>Panel three</h2>
          <p>Grid collapses to a single column on small screens.</p>
        </article>
      </section>

      <section className="panel" id="buttons">
        <h2>Buttons</h2>
        <div className="actions">
          <a className="button button-primary" href="#">
            Primary
          </a>
          <a className="button button-secondary" href="#">
            Secondary
          </a>
        </div>
      </section>

      <section className="panel" id="tags">
        <h2>Tags &amp; meta</h2>
        <ul className="tag-list">
          {tags.map((tag) => (
            <li className="tag" key={tag}>
              {tag}
            </li>
          ))}
        </ul>
        <div className="meta-row" style={{ marginTop: "1.25rem" }}>
          <span>May 15 2026</span>
          <span>4 min read</span>
          <span>post</span>
        </div>
      </section>

      <article className="article">
        <p className="eyebrow">Eyebrow label</p>
        <h1>Article surface</h1>
        <div className="article-copy">
          <p>
            The <code>.article</code> class mirrors <code>.panel</code> but is
            intended for long-form content. Body copy uses the{" "}
            <code>--muted</code> foreground token.
          </p>
          <ul>
            <li>List item one</li>
            <li>List item two</li>
            <li>List item three</li>
          </ul>
        </div>
      </article>
    </main>
  );
}
