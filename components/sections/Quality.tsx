'use client';

import { useRef } from 'react';
import { quality, testimonials } from '@/content/site';
import { SplitReveal, Reveal } from '@/components/motion/Reveal';
import { gsap, useGSAP, MOTION_OK } from '@/lib/gsap';

export function Quality() {
  const root = useRef<HTMLElement>(null);
  const t = testimonials[0];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: '.quote', start: 'top 82%', once: true } });
        tl.from('.quote__line', { scaleX: 0, transformOrigin: 'left', duration: 1, ease: 'power3.inOut' })
          .from('.quote__mark, .quote blockquote, .quote figcaption', { opacity: 0, y: 22, duration: 0.8, ease: 'power3.out', stagger: 0.12 }, 0.3);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="section quality" aria-labelledby="quality-title">
      <div className="wrap">
        <SplitReveal id="quality-title" className="h1">
          {quality.statement}
        </SplitReveal>
        <div className="quality__grid">
          <Reveal className="quality__copy">
            <h3 className="h3">{quality.title}</h3>
            <p className="body">{quality.body}</p>
          </Reveal>
          <figure className="quote" aria-labelledby="testimonial-title">
            <span className="quote__line" aria-hidden="true" />
            <h3 id="testimonial-title" className="label">Let the finished work speak.</h3>
            <span className="quote__mark" aria-hidden="true">“</span>
            <blockquote>{t ? t.quote : '[Verified client testimonial goes here, in the client’s own words.]'}</blockquote>
            <figcaption>{t ? `${t.name}, ${t.project}` : '[Client name], [Project]'}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
