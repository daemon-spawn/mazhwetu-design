'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, REDUCED } from '@/lib/gsap';
import { lenisRef } from '@/lib/lenis';

export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia(REDUCED).matches) return;

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      anchors: { offset: -88 },
    });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // New page: start at the top (or at the hash target) and re-measure triggers.
  useEffect(() => {
    const lenis = lenisRef.current;
    const hash = window.location.hash;
    if (lenis) {
      if (hash && document.querySelector(hash)) lenis.scrollTo(hash, { offset: -88, immediate: true });
      else lenis.scrollTo(0, { immediate: true });
    }
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return null;
}
