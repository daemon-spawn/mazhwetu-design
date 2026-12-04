'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ctas, nav, site } from '@/content/site';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { gsap, useGSAP, MOTION_OK, REDUCED } from '@/lib/gsap';
import { lenisRef, lockScroll } from '@/lib/lenis';

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Hide on scroll down, show on scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 240 && y > last);
      last = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the menu on navigation.
  useEffect(() => setOpen(false), [pathname]);

  /** Close with a short fade; skipped under reduced motion. */
  const close = (returnFocus = true) => {
    const el = overlay.current;
    const done = () => {
      setOpen(false);
      if (returnFocus) menuButton.current?.focus();
    };
    if (!el || window.matchMedia(REDUCED).matches) return done();
    gsap.to(el, { opacity: 0, duration: 0.25, ease: 'power2.in', onComplete: done });
  };

  useEffect(() => {
    lockScroll(open);
    if (!open) return;
    closeButton.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      // Keep keyboard focus inside the open menu.
      if (e.key === 'Tab' && overlay.current) {
        const items = Array.from(overlay.current.querySelectorAll<HTMLElement>(FOCUSABLE));
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  /**
   * Links to a section on the current page: smooth scrolling is paused while the menu is
   * open, so unlock first, then scroll there ourselves. Other pages go through the router.
   */
  const go = (href: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    const url = new URL(href, window.location.href);
    const target = url.hash ? document.querySelector<HTMLElement>(url.hash) : null;
    if (url.pathname !== window.location.pathname || !target) {
      setOpen(false);
      return;
    }
    e.preventDefault();
    lockScroll(false);
    setOpen(false);
    window.history.pushState(null, '', url.hash);
    const lenis = lenisRef.current;
    if (lenis) lenis.scrollTo(target, { offset: -88 });
    else target.scrollIntoView({ behavior: window.matchMedia(REDUCED).matches ? 'auto' : 'smooth' });
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  };

  useGSAP(
    () => {
      if (!open || !overlay.current) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(overlay.current, { opacity: 0, duration: 0.3, ease: 'power2.out' });
        // Animate the inner label, not the link: the link has a CSS transform transition for hover,
        // which would fight the tween and leave labels stuck part-way.
        gsap.fromTo(
          '.menu__label',
          { yPercent: 110 },
          { yPercent: 0, duration: 0.8, ease: 'power4.out', stagger: 0.05, delay: 0.05, clearProps: 'transform' },
        );
      });
      return () => mm.revert();
    },
    { dependencies: [open], scope: overlay },
  );

  return (
    <>
      <header className={`site-header${hidden && !open ? ' is-hidden' : ''}${scrolled ? ' is-scrolled' : ''}`}>
        <div className="wrap site-header__inner">
          <Link href="/" className="site-header__logo" aria-label={`${site.name} home`}>
            <Image src="/images/logo-light.png" alt={site.name} width={636} height={290} priority />
          </Link>
          <button
            ref={menuButton}
            type="button"
            className="btn btn--ghost site-header__menu"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen(true)}
          >
            <svg width="16" height="10" viewBox="0 0 16 10" fill="none" aria-hidden="true">
              <path d="M1 1H15M1 9H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            Menu
          </button>
          <div className="site-header__cta">
            <ButtonLink href={ctas.primary.href}>{ctas.primary.label}</ButtonLink>
          </div>
        </div>
      </header>

      {open && (
        <div ref={overlay} id="site-menu" className="menu dark" role="dialog" aria-modal="true" aria-label="Site menu" data-lenis-prevent>
          <div className="wrap menu__inner">
            <div className="menu__top">
              <Link href="/" className="site-header__logo" aria-label={`${site.name} home`} onClick={go('/')}>
                <Image src="/images/logo-dark.png" alt={site.name} width={636} height={290} />
              </Link>
              <button
                ref={closeButton}
                type="button"
                className="btn btn--ghost-dark site-header__menu"
                onClick={() => close()}
              >
                <svg width="14" height="14" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <path d="M4 4L14 14M14 4L4 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
                Close
              </button>
              <div className="site-header__cta">
                <ButtonLink href={ctas.primary.href} onClick={go(ctas.primary.href)}>
                  {ctas.primary.label}
                </ButtonLink>
              </div>
            </div>
            <div className="menu__body">
              <nav aria-label="Primary">
                <ul className="menu__list">
                  {nav.map((item) => (
                    <li key={item.href} className="menu__item">
                      <Link
                        href={item.href}
                        className="menu__link"
                        aria-current={item.href === pathname ? 'page' : undefined}
                        onClick={go(item.href)}
                      >
                        <span className="menu__label">{item.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="menu__contact">
                <span className="label">Talk to us</span>
                <a href={site.phoneHref}>{site.phone}</a>
                <a href={site.emailHref}>{site.email}</a>
                <span className="muted">{site.address}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
