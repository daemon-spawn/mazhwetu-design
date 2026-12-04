import type { Metadata } from 'next';
import Image from 'next/image';
import { about, afterSales, approach, difference, segments, site, values } from '@/content/site';
import { Reveal, SplitReveal } from '@/components/motion/Reveal';
import { Contact } from '@/components/sections/Contact';

export const metadata: Metadata = {
  title: 'About',
  description: 'Established in 2015, Mazhwetu General Works provides construction, maintenance, landscaping, groundskeeping and allied services.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero" aria-labelledby="about-title">
        <div className="wrap">
          <p className="label">{about.label}</p>
          <SplitReveal as="h1" id="about-title" className="h1" immediate>
            {about.title}
          </SplitReveal>
        </div>
      </section>

      <section className="section section--tight" aria-label="Our story">
        <div className="wrap about-story">
          <Reveal className="media about-story__media">
            <Image src={about.image.src} alt={about.image.alt} fill priority sizes="(max-width: 900px) 100vw, 50vw" />
          </Reveal>
          <div className="about-story__copy">
            {about.body.map((p) => (
              <Reveal as="p" key={p} className="lede">
                {p}
              </Reveal>
            ))}
            <Reveal className="about-story__focus">
              <p className="label">{about.focusIntro}</p>
              <ul>
                {about.focus.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal as="dl" className="credentials credentials--light">
              <div>
                <dt>Registered company</dt>
                <dd>Reg. No. {site.registration}</dd>
              </div>
              <div>
                <dt>Established</dt>
                <dd>{site.established}</dd>
              </div>
              <div>
                <dt>Working across</dt>
                <dd>{segments.join(', ')}</dd>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section stone" aria-labelledby="difference-title">
        <div className="wrap split">
          <p className="label split__label">{difference.label}</p>
          <div className="split__main">
            <SplitReveal id="difference-title" className="h2">
              {difference.title}
            </SplitReveal>
            <Reveal as="p" className="lede">
              {difference.body}
            </Reveal>
            <div className="about-pair">
              <Reveal>
                <h3 className="h3">{approach.title}</h3>
                <p className="body">{approach.body}</p>
              </Reveal>
              <Reveal delay={0.08}>
                <h3 className="h3">{afterSales.title}</h3>
                <p className="body">{afterSales.body}</p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="values-title">
        <div className="wrap">
          <p className="label">Our values</p>
          <SplitReveal id="values-title" className="h2">
            What drives us.
          </SplitReveal>
          <ul className="values">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} className="values__item" delay={i * 0.04}>
                <h3>{v.title}</h3>
                <p>{v.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Contact />
    </>
  );
}
