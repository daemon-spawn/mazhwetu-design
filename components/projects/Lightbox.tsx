'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { lockScroll } from '@/lib/lenis';

export type LightboxItem = { src: string; alt: string; title?: string; meta?: string };

export function Lightbox({
  items,
  index,
  onClose,
  onIndex,
}: {
  items: LightboxItem[];
  index: number;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const item = items[index];
  const go = (d: number) => onIndex((index + d + items.length) % items.length);

  useEffect(() => {
    lockScroll(true);
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => {
      lockScroll(false);
      opener?.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!item) return null;

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={item.title ?? 'Image viewer'} onClick={onClose}>
      <div className="lightbox__stage" onClick={(e) => e.stopPropagation()}>
        <Image key={item.src} src={item.src} alt={item.alt} fill sizes="100vw" className="lightbox__img" />
      </div>
      <div className="lightbox__bar" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox__caption">
          {item.title && <strong>{item.title}</strong>}
          {item.meta && <span>{item.meta}</span>}
        </div>
        <div className="lightbox__controls">
          <span className="lightbox__count">
            {index + 1} / {items.length}
          </span>
          <button type="button" className="icon-btn" onClick={() => go(-1)} aria-label="Previous image">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M11 4L6 9L11 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button type="button" className="icon-btn" onClick={() => go(1)} aria-label="Next image">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M7 4L12 9L7 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button ref={closeRef} type="button" className="btn btn--ghost-dark" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
