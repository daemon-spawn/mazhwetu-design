import Image from 'next/image';
import { reasons, segments, site } from '@/content/site';
import { photos } from '@/content/images';
import { Reveal, SplitReveal } from '@/components/motion/Reveal';

export function WhyMazhwetu() {
  return (
    <section id="why" className="section dark" aria-labelledby="why-title">
      <div className="wrap">
        <div className="why-head">
          <p className="label">Why Mazhwetu</p>
          <SplitReveal id="why-title" className="h2">
            More than a service. A commitment to the result.
          </SplitReveal>
        </div>
        <div className="why">
        <div className="why__media-col">
          <Reveal className="why__media">
            <div className="media why__image">
              <Image src={photos.home.src} alt={photos.home.alt} fill sizes="(max-width: 900px) 100vw, 40vw" />
            </div>
          </Reveal>
        </div>
        <div className="why__list-col">
          <ul className="reasons">
            {reasons.map((r, i) => (
              <Reveal as="li" key={r.title} className="reasons__row" delay={i * 0.04}>
                <h3>{r.title}</h3>
                <p>{r.body}</p>
              </Reveal>
            ))}
          </ul>
          <Reveal as="dl" className="credentials">
            <div>
              <dt>Registered company</dt>
              <dd>{site.legalName}, Reg. No. {site.registration}</dd>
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
      </div>
    </section>
  );
}
