import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { caseStudies, getCaseStudy } from '@/content/projects';
import { ctas } from '@/content/site';
import { BeforeAfter } from '@/components/projects/BeforeAfter';
import { CaseGallery } from '@/components/projects/CaseGallery';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Reveal, SplitReveal } from '@/components/motion/Reveal';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) return {};
  return {
    title: c.title,
    description: c.summary,
    alternates: { canonical: `/projects/${c.slug}` },
    robots: c.sample ? { index: false } : undefined,
  };
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) notFound();

  const index = caseStudies.findIndex((x) => x.slug === c.slug);
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <article className="case">
      <header className="page-hero case__head">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="crumbs">
            <Link href="/projects">Projects</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{c.title}</span>
          </nav>
          {c.sample && <p className="sample-tag">Sample case study, replace with a real project</p>}
          <SplitReveal as="h1" className="h1" immediate>
            {c.title}
          </SplitReveal>
          <Reveal as="p" className="lede page-hero__lede">
            {c.summary}
          </Reveal>
          <Reveal as="dl" className="case__facts">
            <div>
              <dt>Service</dt>
              <dd>{c.service}</dd>
            </div>
            <div>
              <dt>Client type</dt>
              <dd>{c.segment}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{c.location}</dd>
            </div>
            <div>
              <dt>Year</dt>
              <dd>{c.year}</dd>
            </div>
          </Reveal>
        </div>
      </header>

      <Reveal className="case__cover">
        <div className="media case__cover-media">
          <Image src={c.cover.src} alt={c.cover.alt} fill priority sizes="100vw" />
        </div>
      </Reveal>

      <section className="section" aria-label="Project story">
        <div className="wrap case__story">
          <Reveal className="case__block">
            <h2 className="label">The brief</h2>
            <p className="lede">{c.story.brief}</p>
          </Reveal>
          <Reveal className="case__block">
            <h2 className="label">Our approach</h2>
            <p className="body">{c.story.approach}</p>
          </Reveal>
          <Reveal className="case__block">
            <h2 className="label">The result</h2>
            <p className="body">{c.story.result}</p>
          </Reveal>
          <Reveal className="case__block">
            <h2 className="label">Scope</h2>
            <ul className="case__scope">
              {c.scope.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {c.comparison && (
        <section className="section section--tight" aria-labelledby="compare-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="compare-title" className="h2">
                {c.comparison.before.label} and {c.comparison.after.label.toLowerCase()}
              </h2>
              <p className="body section-head__aside">Drag the handle to compare.</p>
            </div>
            <Reveal>
              <BeforeAfter comparison={c.comparison} />
            </Reveal>
          </div>
        </section>
      )}

      <section className="section section--tight" aria-labelledby="case-gallery-title">
        <div className="wrap">
          <h2 id="case-gallery-title" className="h2">
            Gallery
          </h2>
          <CaseGallery images={c.gallery} title={c.title} />
        </div>
      </section>

      <section className="section dark next-project" aria-label="Next project">
        <div className="wrap next-project__inner">
          <div>
            <p className="label">Next project</p>
            <Link href={`/projects/${next.slug}`} className="next-project__link">
              {next.title}
            </Link>
          </div>
          <ButtonLink href={ctas.primary.href}>{ctas.primary.label}</ButtonLink>
        </div>
      </section>
    </article>
  );
}
