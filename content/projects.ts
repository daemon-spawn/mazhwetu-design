import { photos, renders, type Img } from './images';

/**
 * CASE STUDIES
 * ------------
 * The three entries below are SAMPLE case studies (sample: true). They show the
 * page format with temporary imagery and placeholder facts. Replace each one
 * with a real Mazhwetu project: name, year, location, story and photos.
 * Pages for sample entries display a "Sample case study" tag automatically.
 */

export type Comparison = {
  before: Img & { label: string };
  after: Img & { label: string };
};

export type CaseStudy = {
  slug: string;
  title: string;
  service: string;
  segment: string;
  location: string;
  year: string;
  sample: boolean;
  summary: string;
  cover: Img;
  story: { brief: string; approach: string; result: string };
  scope: string[];
  comparison?: Comparison;
  gallery: Img[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'contemporary-family-home',
    title: 'Contemporary family home',
    service: 'Construction',
    segment: 'Residential',
    location: 'To be confirmed',
    year: 'To be confirmed',
    sample: true,
    summary: 'A new home planned around indoor–outdoor living, taken from first drawings to handover.',
    cover: photos.home,
    story: {
      brief: 'The client wanted a home with generous glazing, a covered outdoor room and a garden that would be easy to maintain.',
      approach: 'We developed concept drawings first so the layout, openings and outdoor spaces could be agreed before work began. Construction then followed a confirmed scope and programme.',
      result: 'A finished home designed around how the family lives, with the outdoor spaces delivered as part of the same build.',
    },
    scope: ['Construction', 'Concrete & paving', 'Landscapes & gardens', 'Irrigation systems'],
    comparison: {
      before: { ...photos.site, label: 'Before' },
      after: { ...photos.home, label: 'After' },
    },
    gallery: [photos.home, photos.pool, renders.front],
  },
  {
    slug: 'garden-and-pool-transformation',
    title: 'Garden & pool transformation',
    service: 'Landscaping & outdoor spaces',
    segment: 'Private estates',
    location: 'To be confirmed',
    year: 'To be confirmed',
    sample: true,
    summary: 'An underused garden reworked into a pool, paved terrace and planted beds, visualised before a single stone was moved.',
    cover: photos.pool,
    story: {
      brief: 'The owners wanted to use their garden every day: a pool, a paved terrace for entertaining and planting that would hold up through dry months.',
      approach: 'A concept render let the owners compare layouts and finishes. We then handled excavation, the pool shell, tiling, paving, planting and an automatic irrigation system.',
      result: 'A garden that works as an outdoor living space, with irrigation in place to keep it looking right.',
    },
    scope: ['Swimming pools & water features', 'Concrete & paving', 'Landscapes & gardens', 'Irrigation systems'],
    comparison: {
      before: { ...renders.poolWide, label: 'Concept' },
      after: { ...photos.pool, label: 'Completed' },
    },
    gallery: [photos.pool, photos.garden, photos.outdoor],
  },
  {
    slug: 'office-remodel-and-cabinetry',
    title: 'Office remodel & cabinetry',
    service: 'Remodelling & renovations',
    segment: 'Commercial',
    location: 'To be confirmed',
    year: 'To be confirmed',
    sample: true,
    summary: 'A commercial interior modernised with new ceilings, bulkheads and custom cabinetry.',
    cover: photos.interior,
    story: {
      brief: 'The business needed a more practical, modern workspace without a long shutdown.',
      approach: 'We planned the work in phases, starting with ceilings and bulkheads, then fitted custom cabinetry designed around storage and daily use.',
      result: 'A refreshed interior with finishes chosen to last and storage built where it’s needed.',
    },
    scope: ['Remodelling & renovations', 'Ceilings & bulkheads', 'Cabinetry'],
    gallery: [photos.interior, renders.joinery, renders.kitchen],
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);

/** GALLERY: categories follow the owner's brief. Replace items with real project photos. */
export const galleryCategories = [
  'Construction',
  'Renovations',
  'Landscapes & Gardens',
  'Swimming Pools',
  'Water Features',
  'Patios & Pergolas',
  'Bomas & Braai Areas',
  'Paving & Concrete',
  'Cabinetry',
  'Groundskeeping',
  'Outdoor Spaces',
] as const;

export type GalleryCategory = (typeof galleryCategories)[number];

export type GalleryItem = Img & {
  id: string;
  title: string;
  service: string;
  segment: string;
  location?: string;
  categories: GalleryCategory[];
  caseStudy?: string;
};

export const gallery: GalleryItem[] = [
  { id: 'g1', ...photos.home, title: 'Contemporary family home', service: 'Construction', segment: 'Residential', categories: ['Construction', 'Outdoor Spaces'], caseStudy: 'contemporary-family-home' },
  { id: 'g2', ...photos.pool, title: 'Garden & pool transformation', service: 'Swimming pools', segment: 'Private estates', categories: ['Swimming Pools', 'Water Features', 'Paving & Concrete', 'Outdoor Spaces'], caseStudy: 'garden-and-pool-transformation' },
  { id: 'g3', ...photos.site, title: 'Construction in progress', service: 'Construction', segment: 'Developments', categories: ['Construction'] },
  { id: 'g4', ...photos.outdoor, title: 'Covered outdoor living', service: 'Patios & pergolas', segment: 'Residential', categories: ['Patios & Pergolas', 'Bomas & Braai Areas', 'Outdoor Spaces'] },
  { id: 'g5', ...photos.interior, title: 'Office remodel & cabinetry', service: 'Renovations', segment: 'Commercial', categories: ['Renovations', 'Cabinetry'], caseStudy: 'office-remodel-and-cabinetry' },
  { id: 'g6', ...photos.garden, title: 'Planted garden', service: 'Landscapes & gardens', segment: 'Private estates', categories: ['Landscapes & Gardens'] },
  { id: 'g7', ...photos.grounds, title: 'Maintained grounds', service: 'Groundskeeping', segment: 'Developments', categories: ['Groundskeeping', 'Landscapes & Gardens'] },
];

/** Home page: five featured items in the scattered layout. */
export const featured = [
  { ...caseStudies[0].cover, title: caseStudies[0].title, meta: caseStudies[0].segment, href: `/projects/${caseStudies[0].slug}` },
  { ...photos.outdoor, title: 'Patios & pergolas', meta: 'Residential', href: '/projects#gallery' },
  { ...caseStudies[2].cover, title: caseStudies[2].title, meta: caseStudies[2].segment, href: `/projects/${caseStudies[2].slug}` },
  { ...caseStudies[1].cover, title: caseStudies[1].title, meta: caseStudies[1].segment, href: `/projects/${caseStudies[1].slug}` },
  { ...photos.garden, title: 'Landscapes & gardens', meta: 'Private estates', href: '/projects#gallery' },
];
