'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { featured } from '@/content/projects';
import { ctas, projectsIntro } from '@/content/site';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { SplitReveal } from '@/components/motion/Reveal';
import { gsap, useGSAP, MOTION_OK } from '@/lib/gsap';

const layout = ['scatter__item--a', 'scatter__item--b', 'scatter__item--c', 'scatter__item--d', 'scatter__item--e'];

export function FeaturedProjects() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>('.scatter__media').forEach((media) => {
          gsap.fromTo(
            media.querySelector('img'),
            { scale: 1.3 },
            { scale: 1.12, duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: media, start: 'top 92%', once: true } },
          );
          gsap.fromTo(
            media,
            { clipPath: 'inset(12% 0% 0% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.2,
              ease: 'power3.out',
              scrollTrigger: { trigger: media, start: 'top 92%', once: true },
            },
          );
          gsap.fromTo(
            media.querySelector('img'),
            { yPercent: -5 },
            { yPercent: 5, ease: 'none', scrollTrigger: { trigger: media, start: 'top bottom', end: 'bottom top', scrub: true } },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="work" className="section" aria-labelledby="work-title">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="label">{projectsIntro.label}</p>
            <SplitReveal id="work-title" className="h2">
              {projectsIntro.title}
            </SplitReveal>
          </div>
          <p className="body section-head__aside">{projectsIntro.body}</p>
        </div>
        <div className="scatter">
          {featured.map((item, i) => (
            <Link key={item.title} href={item.href} className={`scatter__item ${layout[i]}`} data-cursor="View">
              <div className="scatter__media media">
                <Image src={item.src} alt={item.alt} fill sizes="(max-width: 720px) 50vw, 45vw" />
              </div>
              <div className="scatter__caption">
                <span className="scatter__title">{item.title}</span>
                <span className="scatter__meta">{item.meta}</span>
              </div>
            </Link>
          ))}
        </div>
        <div className="center-row">
          <ButtonLink href={ctas.allProjects.href} variant="ghost">
            {ctas.allProjects.label}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
