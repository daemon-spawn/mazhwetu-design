'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { Img } from '@/content/images';
import { Lightbox } from './Lightbox';

export function CaseGallery({ images, title }: { images: Img[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const items = images.map((img) => ({ src: img.src, alt: img.alt, title, meta: img.kind === 'render' ? 'Concept render' : undefined }));

  return (
    <>
      <ul className="case-gallery">
        {images.map((img, i) => (
          <li key={img.src} className={`case-gallery__item case-gallery__item--${i % 3}`}>
            <button type="button" className="gallery__open" data-cursor="Open" onClick={() => setOpen(i)} aria-label={`View image ${i + 1} of ${images.length} full screen`}>
              <span className="media case-gallery__media">
                <Image src={img.src} alt={img.alt} fill sizes="(max-width: 720px) 100vw, 50vw" />
              </span>
            </button>
            {img.kind === 'render' && <span className="case-gallery__note">Concept render</span>}
          </li>
        ))}
      </ul>
      {open !== null && <Lightbox items={items} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </>
  );
}
