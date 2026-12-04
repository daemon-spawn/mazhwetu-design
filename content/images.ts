/**
 * TEMPORARY IMAGERY
 * -----------------
 * Photos below are the Unsplash reference images the original build used.
 * They are placeholders only and must be replaced with real Mazhwetu project
 * photography before launch. Files in /public/images/renders are concept
 * renders made for the design phase (fine to keep as "concept" images).
 */

export type Img = { src: string; alt: string; kind: 'photo' | 'render' };

const unsplash = (id: string, w = 2000) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const photos = {
  site: {
    src: unsplash('1503387762-592deb58ef4e'),
    alt: 'Builder marking up architectural drawings on a desk',
    kind: 'photo',
  },
  home: {
    src: unsplash('1600585154340-be6161a56a0c'),
    alt: 'Contemporary home with large glazing and a landscaped front garden',
    kind: 'photo',
  },
  pool: {
    src: unsplash('1600566753086-00f18fb6b3ea'),
    alt: 'Swimming pool with paved surrounds beside a contemporary home',
    kind: 'photo',
  },
  outdoor: {
    src: unsplash('1600607687920-4e2a09cf159d'),
    alt: 'Open-plan dining area with a concrete feature wall and timber floors',
    kind: 'photo',
  },
  garden: {
    src: unsplash('1558904541-efa843a96f01'),
    alt: 'Close-up of a healthy lawn in front of a modern building',
    kind: 'photo',
  },
  interior: {
    src: unsplash('1497366754035-f200968a6e72'),
    alt: 'Renovated interior with timber finishes and built-in joinery',
    kind: 'photo',
  },
  grounds: {
    src: unsplash('1558521958-0a228e77e984'),
    alt: 'Close-up of a pink flower',
    kind: 'photo',
  },
} satisfies Record<string, Img>;

export const renders = {
  front: { src: '/images/renders/front.jpg', alt: 'Concept render of a modern home with a pool and planted terrace', kind: 'render' },
  poolWide: { src: '/images/renders/pool-wide.jpg', alt: 'Concept render of a pool with stone coping beside a glazed living room', kind: 'render' },
  paving: { src: '/images/renders/paving-wide.jpg', alt: 'Concept render of large-format paving and pool coping beside a planted bed', kind: 'render' },
  lawn: { src: '/images/renders/lawn.jpg', alt: 'Concept render of a striped lawn with mature trees and a modern home', kind: 'render' },
  kitchen: { src: '/images/renders/kitchen.jpg', alt: 'Concept render of a kitchen with timber cabinetry and a stone island', kind: 'render' },
  joinery: { src: '/images/renders/svc-kitchen.jpg', alt: 'Concept render of floor-to-ceiling timber cabinetry and pendant lights', kind: 'render' },
  dusk: { src: '/images/renders/dusk.jpg', alt: 'Concept render of a home at dusk with the pool lit', kind: 'render' },
} satisfies Record<string, Img>;
