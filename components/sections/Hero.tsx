'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { ctas, disciplines, hero, segments, site } from '@/content/site';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { SplitReveal } from '@/components/motion/Reveal';
import { gsap, useGSAP, EASE, MOTION_OK, REDUCED } from '@/lib/gsap';

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  // Attach the HLS stream: native in Safari, hls.js elsewhere.
  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const reduced = window.matchMedia(REDUCED).matches;
    let destroy: (() => void) | undefined;
    let cancelled = false;

    const start = () => {
      if (reduced) return;
      el.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    };

    if (el.canPlayType('application/vnd.apple.mpegurl')) {
      el.src = site.heroVideo;
      el.addEventListener('loadedmetadata', start, { once: true });
    } else {
      import('hls.js').then(({ default: Hls }) => {
        if (cancelled || !Hls.isSupported()) return;
        const hls = new Hls({ capLevelToPlayerSize: true, maxBufferLength: 12 });
        hls.loadSource(site.heroVideo);
        hls.attachMedia(el);
        hls.on(Hls.Events.MANIFEST_PARSED, start);
        destroy = () => hls.destroy();
      });
    }
    return () => {
      cancelled = true;
      destroy?.();
    };
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from('.hero__fade', { y: 20, opacity: 0, duration: 1, ease: EASE, stagger: 0.08, delay: 0.35 });
        gsap.from(frame.current, { scale: 0.96, opacity: 0, duration: 1.4, ease: 'power3.out', delay: 0.5 });
        // The framed media opens to full width as the page scrolls.
        const w = window.innerWidth;
        const inset = Math.round(Math.max(20, Math.min(56, w * 0.04)) + Math.max(0, (w - 1440) / 2));
        gsap.fromTo(
          frame.current,
          { clipPath: `inset(0px ${inset}px 0px ${inset}px)` },
          {
            clipPath: 'inset(0px 0px 0px 0px)',
            ease: 'none',
            scrollTrigger: { trigger: frame.current, start: 'top 85%', end: 'top 15%', scrub: true },
          },
        );
        gsap.to('.hero__media', {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: { trigger: frame.current, start: 'top top', end: 'bottom top', scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const toggle = () => {
    const el = video.current;
    if (!el) return;
    if (el.paused) el.play().then(() => setPlaying(true)).catch(() => undefined);
    else {
      el.pause();
      setPlaying(false);
    }
  };

  return (
    <section ref={root} className="hero" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="hero__rating hero__fade">
          <Image src="/images/rating-4-5.png" alt="Laurel wreath with four and a half stars" width={720} height={224} priority />
          <span>{site.rating.label}</span>
        </div>
        <SplitReveal as="h1" id="hero-title" className="hero__title" immediate delay={0.1}>
          <span className="hero__line">{hero.lines[0]} </span>
          <span className="hero__line">{hero.lines[1]}</span>
        </SplitReveal>
        <div className="hero__row">
          <ul className="hero__disciplines hero__fade" aria-label="What we do">
            {disciplines.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <div className="hero__actions hero__fade">
            <ButtonLink href={ctas.primary.href}>{ctas.primary.label}</ButtonLink>
            <ButtonLink href={ctas.projects.href} variant="ghost">
              {ctas.projects.label}
            </ButtonLink>
          </div>
        </div>
      </div>

      <div ref={frame} className="hero__frame">
        <video
          ref={video}
          className="hero__media"
          poster={site.heroPoster}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Showreel of Mazhwetu projects"
        />
        <span className="hero__cue" aria-hidden="true">
          <span>Scroll</span>
          <i />
        </span>
        <button type="button" className="hero__toggle" onClick={toggle} aria-label={playing ? 'Pause video' : 'Play video'}>
          {playing ? (
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              <rect x="2" y="1.5" width="3.5" height="11" rx="1" fill="currentColor" />
              <rect x="8.5" y="1.5" width="3.5" height="11" rx="1" fill="currentColor" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M3 1.8v10.4a.6.6 0 0 0 .9.5l8.4-5.2a.6.6 0 0 0 0-1L3.9 1.3a.6.6 0 0 0-.9.5z" fill="currentColor" />
            </svg>
          )}
        </button>
      </div>

      <div className="wrap">
        <dl className="hero__strip">
          <div>
            <dt>Clients</dt>
            <dd>{segments.join(', ')}</dd>
          </div>
          <div>
            <dt>Established</dt>
            <dd>{site.established}</dd>
          </div>
          <div>
            <dt>Registered company</dt>
            <dd>Reg. No. {site.registration}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
