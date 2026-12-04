'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { gallery, galleryCategories, type GalleryCategory } from '@/content/projects';
import { Lightbox } from './Lightbox';

type Filter = 'All' | GalleryCategory;

export function GalleryGrid() {
  const [filter, setFilter] = useState<Filter>('All');
  const [open, setOpen] = useState<number | null>(null);

  // Only offer categories that currently have photos.
  const categories = useMemo<Filter[]>(
    () => ['All', ...galleryCategories.filter((c) => gallery.some((g) => g.categories.includes(c)))],
    [],
  );
  const items = useMemo(() => (filter === 'All' ? gallery : gallery.filter((g) => g.categories.includes(filter))), [filter]);
  const lightboxItems = items.map((g) => ({
    src: g.src,
    alt: g.alt,
    title: g.title,
    meta: [g.service, g.segment, g.location].filter(Boolean).join(', '),
  }));

  return (
    <>
      <div className="filters" role="group" aria-label="Filter the gallery">
        {categories.map((c) => (
          <button key={c} type="button" className="filter" aria-pressed={filter === c} onClick={() => setFilter(c)}>
            {c}
          </button>
        ))}
      </div>
      <ul className="gallery">
        {items.map((g, i) => (
          <li key={g.id} className="gallery__item">
            <button type="button" className="gallery__open" data-cursor="Open" onClick={() => setOpen(i)} aria-label={`View ${g.title} full screen`}>
              <span className="media gallery__media">
                <Image src={g.src} alt={g.alt} fill sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 33vw" />
              </span>
            </button>
            <div className="gallery__caption">
              <span className="gallery__title">{g.title}</span>
              <span className="gallery__meta">
                {g.service}, {g.segment}
              </span>
              {g.caseStudy && (
                <Link className="gallery__link" href={`/projects/${g.caseStudy}`}>
                  Read the case study
                </Link>
              )}
            </div>
          </li>
        ))}
      </ul>
      {open !== null && <Lightbox items={lightboxItems} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </>
  );
}
