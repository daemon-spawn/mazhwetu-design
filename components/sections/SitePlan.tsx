'use client';

import { useRef } from 'react';
import { gsap, useGSAP, MOTION_OK } from '@/lib/gsap';

/**
 * Concept site plan, drawn inline so it can draw itself on scroll and take its colours
 * from the section theme. Order follows how a plan is built up: boundary, house, outdoor
 * rooms, pool, paths, lawn and trees, then labels and the north point.
 */

const ink = { fill: 'none', stroke: 'var(--plan-ink)', strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
const green = { ...ink, stroke: 'var(--plan-green)' } as const;

const grid = [460, 480, 500, 520, 540, 560, 580, 600];
const gridH = [140, 160, 180, 200, 220, 240, 260, 280];
const stones: [number, number][] = [[642, 330], [622, 372], [646, 414], [626, 456], [648, 498]];
const nodes: [number, number][] = [[70, 540], [405, 540], [740, 540], [740, 700], [405, 700], [70, 700]];
const trees: [number, number, number, number][] = [[130, 610, 54, 33], [330, 640, 38, 24], [650, 616, 64, 40], [520, 655, 26, 16]];

function Label({ x, y, children, tone = 'ink', size = 13 }: { x: number; y: number; children: string; tone?: 'ink' | 'green'; size?: number }) {
  return (
    <text x={x} y={y} className={`plan__label plan__label--${tone}`} fontSize={size} textAnchor="middle">
      {children}
    </text>
  );
}

export function SitePlan() {
  const ref = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(ref);
        const draw = (sel: string, d = 0.9, stagger = 0) => ({ targets: q(sel), vars: { drawSVG: 0, duration: d, stagger, ease: 'power2.inOut' } });
        const tl = gsap.timeline({
          defaults: { ease: 'power2.out' },
          scrollTrigger: { trigger: ref.current, start: 'top 78%', once: true },
        });
        const add = (s: ReturnType<typeof draw>, at?: string | number) => tl.from(s.targets, s.vars, at);
        const fade = (sel: string, at?: string | number, d = 0.5) => tl.from(q(sel), { opacity: 0, duration: d, stagger: 0.04 }, at);
        const pop = (sel: string, at?: string | number, stagger = 0.08) =>
          tl.from(q(sel), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.45, stagger, ease: 'back.out(2)' }, at);

        fade('.s-boundary', 0, 0.6);
        // House
        add(draw('.s-house-out', 1), 0.15);
        add(draw('.s-house-in', 0.6), '-=0.35');
        fade('.s-house-label', '-=0.2');
        // Patio and pergola
        add(draw('.s-patio-out', 0.8), '-=0.5');
        add(draw('.s-patio-grid', 0.35, 0.025), '-=0.35');
        fade('.s-patio-dash, .s-patio-label', '-=0.2');
        // Boma
        add(draw('.s-boma', 0.8, 0.12), '-=0.6');
        fade('.s-boma-dash, .s-boma-label', '-=0.3');
        // Pool
        add(draw('.s-pool', 0.9, 0.1), '-=0.5');
        add(draw('.s-pool-steps', 0.4, 0.06), '-=0.4');
        add(draw('.s-pool-water', 0.6, 0.08), '-=0.3');
        fade('.s-pool-label', '-=0.3');
        // Stepping stones, laid one after another
        pop('.s-stone', '-=0.3', 0.1);
        // Lawn and irrigation points
        fade('.s-lawn', '-=0.2', 0.6);
        pop('.s-node', '-=0.4', 0.06);
        fade('.s-lawn-label', '-=0.2');
        // Trees
        add(draw('.s-tree', 0.8, 0.1), '-=0.5');
        fade('.s-tree-dash, .s-tree-mark', '-=0.4');
        // North point
        tl.from(q('.s-north'), { opacity: 0, rotation: -40, svgOrigin: '712 88', duration: 0.7 }, '-=0.3');
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <svg
      ref={ref}
      className="plan"
      viewBox="0 0 800 760"
      width={800}
      height={760}
      role="img"
      aria-label="Concept site plan with a residence, patio and pergola, boma, pool, stepping stones and an irrigated lawn"
    >
      {/* Site boundary */}
      <path className="s-boundary" d="M40 40H760V720H40Z" {...ink} strokeWidth={1} strokeOpacity={0.35} strokeDasharray="10 8" />

      {/* Residence */}
      <path className="s-house-out" d="M100 90H440V300H100Z" {...ink} strokeWidth={2.2} strokeOpacity={0.9} />
      <path className="s-house-in" d="M260 90V170M260 206V220M100 200H220M340 300V250M340 220V200H440" {...ink} strokeWidth={1.4} strokeOpacity={0.6} />
      <path className="s-house-in" d="M260 206a36 36 0 0 0 -36 -36" {...ink} strokeWidth={1} strokeOpacity={0.45} />
      <g className="s-house-label"><Label x={180} y={150}>Residence</Label></g>

      {/* Patio and pergola */}
      <path className="s-patio-out" d="M440 120H620V300H440Z" {...ink} strokeWidth={1.6} strokeOpacity={0.85} />
      {grid.map((x) => (
        <path key={`v${x}`} className="s-patio-grid" d={`M${x} 120V300`} {...ink} strokeWidth={0.8} strokeOpacity={0.18} />
      ))}
      {gridH.map((y) => (
        <path key={`h${y}`} className="s-patio-grid" d={`M440 ${y}H620`} {...ink} strokeWidth={0.8} strokeOpacity={0.18} />
      ))}
      <path className="s-patio-dash" d="M452 132H608V288H452Z" {...ink} strokeWidth={1.2} strokeOpacity={0.6} strokeDasharray="6 6" />
      <g className="s-patio-label"><Label x={530} y={108}>Patio &amp; pergola</Label></g>

      {/* Boma and braai */}
      <circle className="s-boma" cx={690} cy={200} r={44} {...ink} strokeWidth={1.6} strokeOpacity={0.85} />
      <circle className="s-boma-dash" cx={690} cy={200} r={30} {...ink} strokeWidth={1} strokeOpacity={0.4} strokeDasharray="4 5" />
      <circle className="s-boma" cx={690} cy={200} r={11} {...green} strokeWidth={1.6} strokeOpacity={0.95} />
      <g className="s-boma-label"><Label x={690} y={266}>Boma &amp; braai</Label></g>

      {/* Pool */}
      <path className="s-pool" d="M168 368H572V512H168Z" {...ink} strokeWidth={1} strokeOpacity={0.45} />
      <path className="s-pool" d="M180 380H560V500H180Z" {...ink} strokeWidth={2} strokeOpacity={0.9} />
      {[196, 212, 228].map((x) => (
        <path key={x} className="s-pool-steps" d={`M${x} 384V496`} {...ink} strokeWidth={0.9} strokeOpacity={0.4} />
      ))}
      {['M200 420H330', 'M410 420H540', 'M220 470H340', 'M400 470H520'].map((d) => (
        <path key={d} className="s-pool-water" d={d} {...green} strokeWidth={1.1} strokeOpacity={0.7} />
      ))}
      <g className="s-pool-label"><Label x={370} y={450}>Pool</Label></g>

      {/* Stepping stones */}
      {stones.map(([cx, cy]) => (
        <ellipse key={`${cx}-${cy}`} className="s-stone" cx={cx} cy={cy} rx={17} ry={10} {...green} fill="var(--plan-green)" fillOpacity={0.18} strokeWidth={1.4} strokeOpacity={0.95} />
      ))}

      {/* Irrigated lawn */}
      <path className="s-lawn" d="M70 540H740V700H70Z" {...green} strokeWidth={1.1} strokeOpacity={0.7} strokeDasharray="3 7" />
      {nodes.map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} className="s-node" cx={cx} cy={cy} r={4.5} {...green} fill="var(--plan-bg)" strokeWidth={1.4} />
      ))}
      <g className="s-lawn-label"><Label x={405} y={575} tone="green">Irrigated lawn</Label></g>

      {/* Trees */}
      {trees.map(([cx, cy, r, r2]) => (
        <g key={`${cx}-${cy}`}>
          <circle className="s-tree" cx={cx} cy={cy} r={r} {...green} strokeWidth={1.4} strokeOpacity={0.9} />
          <circle className="s-tree-dash" cx={cx} cy={cy} r={r2} {...green} strokeWidth={0.9} strokeOpacity={0.4} strokeDasharray="3 5" />
          <path className="s-tree-mark" d={`M${cx - 5} ${cy}H${cx + 5}M${cx} ${cy - 5}V${cy + 5}`} {...green} strokeWidth={1.2} strokeOpacity={0.9} />
        </g>
      ))}

      {/* North point */}
      <g className="s-north">
        <circle cx={712} cy={88} r={18} {...ink} strokeWidth={1} strokeOpacity={0.6} />
        <path d="M712 72L703 98L712 91L721 98Z" {...ink} fill="var(--plan-ink)" fillOpacity={0.85} strokeWidth={1.2} strokeOpacity={0.85} />
        <Label x={712} y={62} size={12}>N</Label>
      </g>
    </svg>
  );
}
