import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projects, getProject } from '@/data/projects';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: `${p.name} · Aditya Pandey`, description: p.summary } : {};
}

export default async function ProjectPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();

  const i = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(i + 1) % projects.length];

  return (
    <article className="wrap case">
      <nav aria-label="Breadcrumb" className="crumbs">
        <Link href="/#work">Work</Link> / <span aria-current="page">{p.name}</span>
      </nav>

      <header className="case-head">
        <h1>{p.name}</h1>
        <p className="lead">{p.tagline}</p>
        <div className="actions">
          {p.links.map((l, n) => (
            <span key={l.href} className="link-with-note">
              <a className={n === 0 ? 'btn' : 'btn btn-ghost'} href={l.href} target="_blank" rel="noopener">{l.label} ↗</a>
              {l.note && <small>{l.note}</small>}
            </span>
          ))}
        </div>
        <dl className="facts">
          {p.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
        </dl>
        <ul className="tags">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
      </header>

      {p.media[0]?.type === 'video' && (
        <figure className="video">
          <video controls preload="none" poster={p.media[0].poster} playsInline>
            <source src={p.media[0].src} type="video/mp4" />
          </video>
          <figcaption>{p.media[0].caption}</figcaption>
        </figure>
      )}

      <div className="case-grid">
        <section>
          <h2>The problem</h2>
          <p>{p.problem}</p>
        </section>
        <section>
          <h2>My role</h2>
          <p>{p.role}</p>
        </section>
      </div>

      <section>
        <h2>What it does</h2>
        <div className="built">
          {p.built.map((b) => (
            <div key={b.title}><h3>{b.title}</h3><p>{b.text}</p></div>
          ))}
        </div>
      </section>

      <section>
        <h2>Engineering decisions</h2>
        <ol className="decisions">
          {p.decisions.map((d) => (
            <li key={d.title}><h3>{d.title}</h3><p>{d.text}</p></li>
          ))}
        </ol>
      </section>

      {p.media.some((m) => m.type === 'image') && (
        <section>
          <h2>Screens</h2>
          <div className="shots">
            {p.media.map((m) =>
              m.type === 'image' ? (
                <figure key={m.src}>
                  <a href={m.src} target="_blank" rel="noopener"><img src={m.src} alt={m.alt} loading="lazy" /></a>
                  <figcaption>{m.caption}</figcaption>
                </figure>
              ) : null,
            )}
          </div>
        </section>
      )}

      <section>
        <h2>What I would do next</h2>
        <p>{p.next}</p>
      </section>

      <nav className="next-project" aria-label="Next project">
        <Link href="/#work">← All work</Link>
        <Link href={`/projects/${next.slug}/`}>Next: {next.name} →</Link>
      </nav>
    </article>
  );
}
