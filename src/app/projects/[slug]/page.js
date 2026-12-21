import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { caseStudies, getStudy } from "../../../data/caseStudies";

/* eslint-disable @next/next/no-img-element */
export const dynamicParams = false;
export const generateStaticParams = () => caseStudies.map((c) => ({ slug: c.slug }));
export async function generateMetadata({ params }) {
  const c = getStudy((await params).slug);
  return c ? { title: `${c.title} | Case study`, description: c.tagline } : {};
}

export default async function CaseStudy({ params }) {
  const c = getStudy((await params).slug);
  if (!c) notFound();
  const i = caseStudies.indexOf(c);
  const next = caseStudies[(i + 1) % caseStudies.length];
  const prev = caseStudies[(i - 1 + caseStudies.length) % caseStudies.length];
  const hasHighlights = Boolean(c.highlights?.length);
  const hasScreenshots = Boolean(c.screenshots.length);
  const methodologyNumber = hasHighlights ? "04" : "03";
  const toolsNumber = hasHighlights ? "05" : "04";
  const screenshotsNumber = hasHighlights ? "06" : "05";
  const findingsNumber = hasHighlights ? (hasScreenshots ? "07" : "06") : (hasScreenshots ? "06" : "05");
  const limitationsNumber = hasHighlights ? (hasScreenshots ? "08" : "07") : (hasScreenshots ? "07" : "06");
  return (
    <article className="section-wrap case">
      <Link href="/#projects" className="back"><ArrowLeft size={14} /> ~/projects</Link>
      <div className="page-head">
        <span className="eyebrow">{c.domain.toUpperCase()} · {c.status.toUpperCase()}</span>
        <h1>{c.title}</h1>
        <p>{c.tagline}</p>
        <div className="hero-actions">
          {c.repo && <a className="button-primary" href={c.repo} target="_blank" rel="noreferrer"><Github size={16} /> GitHub repository <ArrowUpRight size={14} /></a>}
          {c.live && (c.live.href.startsWith("http")
            ? <a className="button-ghost" href={c.live.href} target="_blank" rel="noreferrer">{c.live.label} <ArrowUpRight size={14} /></a>
            : <Link className="button-ghost" href={c.live.href}>{c.live.label}</Link>)}
        </div>
      </div>

      <div className="case-grid">
        <section><h2>01 · Problem statement</h2><p>{c.problem}</p></section>
        <section><h2>02 · Architecture</h2>
          <ol className="flow">{c.architecture.map((s, k) => <li key={s}><span>{k + 1}</span>{s}</li>)}</ol>
        </section>
        {hasHighlights && <section><h2>03 · Key features</h2><ul className="bul">{c.highlights.map((feature) => <li key={feature}>{feature}</li>)}</ul></section>}
        <section><h2>{methodologyNumber} · Methodology</h2><ul className="bul">{c.methodology.map((m) => <li key={m}>{m}</li>)}</ul></section>
        <section><h2>{toolsNumber} · Tools</h2><div className="project-stack">{c.tools.map((t) => <span key={t}>{t}</span>)}</div>
          {c.code && <pre className="code" aria-label="Key detection logic">{c.code}</pre>}
        </section>
        {c.screenshots.length > 0 && (
          <section><h2>{screenshotsNumber} · Screenshots</h2>
            <div className="shots">{c.screenshots.map(([src, cap]) => (
              <figure key={src}><img src={src} alt={cap} loading="lazy" /><figcaption>{cap}</figcaption></figure>
            ))}</div>
          </section>
        )}
        <section><h2>{findingsNumber} · Findings / outcomes</h2><ul className="bul">{c.findings.map((m) => <li key={m}>{m}</li>)}</ul></section>
        <section><h2>{limitationsNumber} · Limitations &amp; next steps</h2><ul className="bul">{c.limitations.map((m) => <li key={m}>{m}</li>)}</ul></section>
      </div>

      <nav className="case-nav" aria-label="More case studies">
        <Link href={`/projects/${prev.slug}`}><ArrowLeft size={14} /> {prev.title}</Link>
        <Link href={`/projects/${next.slug}`}>{next.title} <ArrowRight size={14} /></Link>
      </nav>
    </article>
  );
}
