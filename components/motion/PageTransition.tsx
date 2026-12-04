'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { gsap, REDUCED } from '@/lib/gsap';

/** Curtain wipe between pages. Same-page anchor links are left to Lenis. */
export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const curtain = useRef<HTMLDivElement>(null);
  const pending = useRef(false);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest('a');
      if (!a) return;
      const href = a.getAttribute('href') ?? '';
      if (!href.startsWith('/') || a.target === '_blank' || a.hasAttribute('download')) return;
      const url = new URL(href, window.location.href);
      if (url.pathname === window.location.pathname) return;
      if (window.matchMedia(REDUCED).matches || pending.current) return;
      e.preventDefault();
      e.stopPropagation();
      pending.current = true;
      gsap.set(curtain.current, { display: 'block' });
      gsap.fromTo(curtain.current, { yPercent: 100 }, { yPercent: 0, duration: 0.55, ease: 'power3.inOut', onComplete: () => router.push(href) });
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [router]);

  useEffect(() => {
    if (!pending.current) return;
    pending.current = false;
    gsap.to(curtain.current, {
      yPercent: -100,
      duration: 0.65,
      ease: 'power3.inOut',
      delay: 0.15,
      onComplete: () => gsap.set(curtain.current, { display: 'none' }),
    });
  }, [pathname]);

  return <div ref={curtain} className="curtain" aria-hidden="true" />;
}
