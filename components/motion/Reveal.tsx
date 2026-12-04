'use client';

import { createElement, useRef, type ElementType, type ReactNode } from 'react';
import { gsap, SplitText, useGSAP, EASE, MOTION_OK } from '@/lib/gsap';

type RevealProps = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  delay?: number;
  y?: number;
  id?: string;
};

/** Fades and lifts its content once, as it enters the viewport. */
export function Reveal({ children, className, as = 'div', delay = 0, y = 28, id }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(ref.current, {
          y,
          opacity: 0,
          duration: 1,
          delay,
          ease: EASE,
          scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return createElement(as, { ref, className, id }, children);
}

type SplitProps = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  id?: string;
  /** Animate on load instead of on scroll (hero). */
  immediate?: boolean;
  delay?: number;
};

/** Heading whose lines rise from behind a mask as it comes into view. */
export function SplitReveal({ children, className, as = 'h2', id, immediate = false, delay = 0 }: SplitProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const split = SplitText.create(el, {
          type: 'lines',
          mask: 'lines',
          autoSplit: true,
          onSplit(self) {
            return gsap.from(self.lines, {
              yPercent: 110,
              duration: 1.1,
              delay,
              ease: 'power4.out',
              stagger: 0.09,
              scrollTrigger: immediate ? undefined : { trigger: el, start: 'top 86%', once: true },
            });
          },
        });
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return createElement(as, { ref, className, id }, children);
}
