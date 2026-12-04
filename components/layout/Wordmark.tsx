'use client';

import { useRef } from 'react';
import { gsap, SplitText, useGSAP, MOTION_OK } from '@/lib/gsap';

export function Wordmark() {
  const ref = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const split = SplitText.create(el, { type: 'chars', mask: 'chars' });
        gsap.from(split.chars, {
          yPercent: 110,
          duration: 1.1,
          ease: 'power4.out',
          stagger: 0.04,
          scrollTrigger: { trigger: el, start: 'top 95%', once: true },
        });
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <p ref={ref} className="site-footer__wordmark" aria-hidden="true">
      Mazhwetu
    </p>
  );
}
