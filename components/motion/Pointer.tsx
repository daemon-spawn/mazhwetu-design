'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from '@/lib/gsap';

/**
 * Pointer extras for mouse users only: a label that follows the cursor over
 * elements with data-cursor="…", and a gentle magnetic pull on buttons.
 */
export function Pointer() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState('');

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const el = ref.current;
    if (!el) return;
    const toX = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3' });
    const toY = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3' });
    const magnets = new Map<HTMLElement, { x: (v: number) => void; y: (v: number) => void }>();
    let current: Element | null = null;

    const magnet = (m: HTMLElement) => {
      let q = magnets.get(m);
      if (!q) {
        q = { x: gsap.quickTo(m, 'x', { duration: 0.45, ease: 'power3' }), y: gsap.quickTo(m, 'y', { duration: 0.45, ease: 'power3' }) };
        magnets.set(m, q);
        m.addEventListener('mouseleave', () => {
          q!.x(0);
          q!.y(0);
        });
      }
      return q;
    };

    const onMove = (e: MouseEvent) => {
      toX(e.clientX);
      toY(e.clientY);
      const target = e.target as Element;
      const labelled = target.closest('[data-cursor]');
      if (labelled !== current) {
        current = labelled;
        setLabel(labelled?.getAttribute('data-cursor') ?? '');
      }
      const m = target.closest('.btn') as HTMLElement | null;
      if (m) {
        const r = m.getBoundingClientRect();
        const q = magnet(m);
        q.x((e.clientX - (r.left + r.width / 2)) * 0.22);
        q.y((e.clientY - (r.top + r.height / 2)) * 0.22);
      }
    };
    document.addEventListener('mousemove', onMove, { passive: true });
    return () => document.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <div ref={ref} className={`cursor${label ? ' is-on' : ''}`} aria-hidden="true">
      <span>{label}</span>
    </div>
  );
}
