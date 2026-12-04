'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { services } from '@/content/site';
import { gsap, useGSAP, MOTION_OK, REDUCED } from '@/lib/gsap';

const pad = (n: number) => String(n).padStart(2, '0');
const GAP = 16;

export function ServicesIndex() {
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1);
  const shown = useRef(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>('.svc__row').forEach((row) => {
          gsap.from(row.querySelectorAll('.svc__mask > span'), {
            yPercent: 110,
            duration: 1,
            ease: 'power4.out',
            scrollTrigger: { trigger: row, start: 'top 90%', once: true },
          });
          gsap.from(row.querySelector('.svc__detail'), {
            opacity: 0,
            y: 16,
            duration: 0.9,
            delay: 0.15,
            ease: 'power3.out',
            scrollTrigger: { trigger: row, start: 'top 90%', once: true },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  /**
   * Anchor the preview to the hovered row: it sits in the description column, just below
   * the row (or just above it near the end of the list), so it never covers the text being read.
   */
  const place = (row: HTMLElement) => {
    const box = list.current?.getBoundingClientRect();
    const detail = row.querySelector('.svc__detail')?.getBoundingClientRect();
    const el = preview.current;
    if (!box || !detail || !el) return;
    const r = row.getBoundingClientRect();
    const width = detail.width;
    const height = width * 0.75;
    const below = r.bottom - box.top + GAP;
    const y = below + height <= box.height ? below : r.top - box.top - height - GAP;
    const x = detail.left - box.left;
    const instant = !shown.current || window.matchMedia(REDUCED).matches;
    gsap.killTweensOf(el);
    gsap.set(el, { width, height });
    if (instant) gsap.set(el, { x, y });
    else gsap.to(el, { x, y, duration: 0.55, ease: 'power3.out' });
    shown.current = true;
  };

  const enter = (i: number) => (e: React.MouseEvent<HTMLLIElement>) => {
    place(e.currentTarget);
    setActive(i);
  };

  const leave = () => {
    shown.current = false;
    setActive(-1);
  };

  return (
    <div ref={root} className="svc">
      <ol ref={list} className="svc__list" onMouseLeave={leave}>
        {services.map((s, i) => (
          <li key={s.name} className="svc__row" onMouseEnter={enter(i)}>
            <h3 className="svc__name">
              <span className="svc__mask">
                <span className="svc__num">{pad(i + 1)}</span>
              </span>
              <span className="svc__mask">
                <span>{s.name}</span>
              </span>
            </h3>
            <div className="svc__thumb media">
              <Image src={s.image.src} alt="" fill sizes="100vw" />
            </div>
            <p className="svc__detail">{s.body}</p>
          </li>
        ))}
      </ol>
      <div ref={preview} className={`svc__preview media${active >= 0 ? ' is-visible' : ''}`} aria-hidden="true">
        {services.map((s, i) => (
          <Image
            key={s.name}
            src={s.image.src}
            alt=""
            fill
            sizes="400px"
            className={i === active ? 'is-active' : undefined}
          />
        ))}
      </div>
    </div>
  );
}
