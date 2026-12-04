'use client';

import { useRef } from 'react';
import { process } from '@/content/site';
import { SplitReveal } from '@/components/motion/Reveal';
import { gsap, useGSAP, MOTION_OK } from '@/lib/gsap';

const pad = (n: number) => String(n).padStart(2, '0');

export function Process() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: '.stairs', start: 'top 78%', once: true } });
        tl.from('.stairs__riser', { scaleY: 0, transformOrigin: 'bottom', duration: 0.9, ease: 'power3.out', stagger: 0.09 })
          .from('.stairs__text', { opacity: 0, y: 14, duration: 0.6, ease: 'power2.out', stagger: 0.09 }, 0.25);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="approach" className="section" aria-labelledby="process-title">
      <div className="wrap">
        <div className="split">
          <p className="label split__label">How we work</p>
          <SplitReveal id="process-title" className="h2 split__main">
            From your idea to the finished space.
          </SplitReveal>
        </div>
        <ol className="stairs">
          {process.map((step, i) => (
            <li key={step.title} className="stairs__step" style={{ ['--i' as string]: i }}>
              <div className="stairs__text">
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
              <div className="stairs__riser">
                <span>{pad(i + 1)}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
