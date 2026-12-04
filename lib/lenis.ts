import type Lenis from 'lenis';

/** Shared handle so overlays can pause smooth scrolling while open. */
export const lenisRef: { current: Lenis | null } = { current: null };

export function lockScroll(lock: boolean) {
  if (lock) {
    lenisRef.current?.stop();
    document.documentElement.style.overflow = 'hidden';
  } else {
    lenisRef.current?.start();
    document.documentElement.style.overflow = '';
  }
}
