'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { Comparison } from '@/content/projects';

/** Drag (or use arrow keys on) the handle to compare two images. */
export function BeforeAfter({ comparison }: { comparison: Comparison }) {
  const [pos, setPos] = useState(50);
  const { before, after } = comparison;

  return (
    <div className="ba" style={{ ['--pos' as string]: `${pos}%` }}>
      <div className="ba__layer">
        <Image src={after.src} alt={after.alt} fill sizes="(max-width: 1100px) 100vw, 1200px" />
        <span className="ba__tag ba__tag--right">{after.label}</span>
      </div>
      <div className="ba__layer ba__layer--before" aria-hidden="true">
        <Image src={before.src} alt="" fill sizes="(max-width: 1100px) 100vw, 1200px" />
        <span className="ba__tag">{before.label}</span>
      </div>
      <div className="ba__handle" aria-hidden="true">
        <span className="ba__knob">
          <svg width="22" height="12" viewBox="0 0 22 12" fill="none">
            <path d="M6 1L1 6L6 11M16 1L21 6L16 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
      <input
        className="ba__range"
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`Compare ${before.label.toLowerCase()} and ${after.label.toLowerCase()} images. ${before.alt}`}
      />
    </div>
  );
}
