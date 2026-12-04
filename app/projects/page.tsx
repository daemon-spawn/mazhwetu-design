import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { caseStudies } from '@/content/projects';
import { GalleryGrid } from '@/components/projects/GalleryGrid';
import { Reveal, SplitReveal } from '@/components/motion/Reveal';
import { Contact } from '@/components/sections/Contact';

export const metadata: Metadata = {
  title: 'Projects & gallery',
  description: 'Case studies and a gallery of Mazhwetu construction, renovation, landscaping, outdoor living and maintenance work.',
  alternates: { canonical: '/projects' },
};

export default function ProjectsPage() {
  return (
    <>
      <section className="page-hero" aria-labelledby="projects-title">
        <div className="wrap">
          <p className="label">Projects</p>
          <SplitReveal as="h1" id="projects-title" className="h1" immediate>
            Our projects. Our craft. Our proof.
          </SplitReveal>
          <Reveal as="p" className="lede page-hero__lede">
            Great work speaks for itself. Explore a selection of Mazhwetu projects and discover the quality, detail and versatility behind our work.
          </Reveal>
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="cases-title">
        <div className="wrap">
          <h2 id="cases-title" className="label">
            Case studies
          </h2>
          <ul className="cases">
            {caseStudies.map((c, i) => (
              <Reveal as="li" key={c.slug} className="cases__item" delay={i * 0.06}>
                <Link href={`/projects/${c.slug}`} className="cases__link" data-cursor="View">
                  <span className="media cases__media">
                    <Image src={c.cover.src} alt={c.cover.alt} fill sizes="(max-width: 900px) 100vw, 33vw" />
                  </span>
                  <span className="cases__meta">
                    {c.service}, {c.segment}
                  </span>
                  <span className="cases__title">{c.title}</span>
                  <span className="cases__summary">{c.summary}</span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section id="gallery" className="section section--tight gallery-section" aria-labelledby="gallery-title">
        <div className="wrap">
          <div className="section-head">
            <SplitReveal id="gallery-title" className="h2">
              Gallery
            </SplitReveal>
            <p className="body section-head__aside">Filter by service and open any image full screen.</p>
          </div>
          <GalleryGrid />
        </div>
      </section>

      <Contact />
    </>
  );
}
