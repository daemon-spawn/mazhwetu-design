import { photos, renders, type Img } from './images';

/** Business facts. Only verified facts belong here. */
export const site = {
  name: 'Mazhwetu General Works',
  legalName: 'Mazhwetu General Works (Pty) Ltd',
  tagline: 'Value created in our execution.',
  established: '2015',
  registration: '2015/074342/07',
  address: '2954 Ext 6, Diepsloot',
  phone: '083 483 0390',
  phoneHref: 'tel:+27834830390',
  email: 'info@mazhwetu.com',
  emailHref: 'mailto:info@mazhwetu.com',
  adminEmail: 'administration@mazhwetu.com',
  adminEmailHref: 'mailto:administration@mazhwetu.com',
  website: 'www.mazhwetu.com',
  rating: {
    value: '4.5',
    label: 'Rated 4.5 out of 5 by our clients',
    /** Link the rating to its public source (e.g. Google reviews) before launch. */
    sourceUrl: '',
  },
  /** Temporary hero video (HLS). Replace with Mazhwetu project footage. */
  heroVideo: 'https://vz-a28667fb-df9.b-cdn.net/8f344e04-d65d-43c3-8253-d245c4b980e6/playlist.m3u8',
  heroPoster: photos.home.src,
} as const;

export const disciplines = ['Construction', 'Renovation', 'Landscaping', 'Outdoor spaces', 'Maintenance'] as const;
export const segments = ['Residential', 'Commercial', 'Private estates', 'Developments'] as const;

export const nav = [
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/#services' },
  { label: 'Projects', href: '/projects' },
  { label: 'Gallery', href: '/projects#gallery' },
  { label: 'Contact', href: '/#contact' },
] as const;

export const ctas = {
  primary: { label: 'Start your project', href: '/#contact' },
  projects: { label: 'View our projects', href: '/projects' },
  allProjects: { label: 'View all projects', href: '/projects' },
} as const;

export const hero = {
  lines: ['We create places & spaces', 'that work, inspire & last.'],
} as const;

export const intro = {
  label: 'Who we are',
  title: 'Your vision. Our expertise. One exceptional result.',
  body:
    'Mazhwetu General Works delivers professional construction, renovation, landscaping, outdoor living and maintenance solutions for residential, commercial, private estate and development projects. From the first idea to final execution, we focus on quality, functionality, durability and value.',
  image: photos.outdoor,
} as const;

export const difference = {
  label: 'The Mazhwetu difference',
  title: 'We don’t just complete projects. We create value.',
  body:
    'Every project has its own purpose, character and requirements. We take the time to understand what you want to achieve, then bring together planning, design, materials, workmanship and execution to deliver it.',
} as const;

export type Service = { name: string; body: string; image: Img };

export const services: Service[] = [
  { name: 'Construction', body: 'Professional construction solutions delivered with attention to quality, durability, specifications and timelines.', image: photos.site },
  { name: 'Landscapes & gardens', body: 'Beautiful, functional landscapes designed around your space, environment and vision.', image: renders.front },
  { name: 'Irrigation systems', body: 'Manual and automatic irrigation systems designed for efficient, reliable watering.', image: photos.garden },
  { name: 'Swimming pools, fish ponds & water features', body: 'From excavation and construction to finishing, drainage, pumps and tiling, we create standout water features built to last.', image: photos.pool },
  { name: 'Patios, pergolas, bomas & braai areas', body: 'Outdoor places and spaces designed for living, entertaining and enjoyment, brought to life with professional planning and execution.', image: photos.outdoor },
  { name: 'Remodelling & renovations', body: 'Transforming existing spaces with thoughtful planning, modernisation, quality workmanship and lasting finishes.', image: photos.interior },
  { name: 'Ceilings & bulkheads', body: 'Clean, durable ceiling and bulkhead solutions that enhance the look and functionality of your space.', image: renders.kitchen },
  { name: 'Concrete & paving', body: 'Strong, practical and visually appealing concrete and paving solutions, from preparation through to completion.', image: renders.paving },
  { name: 'Cabinetry', body: 'Custom cabinetry for kitchens, bedrooms, dressers, wardrobes, cupboards and bookshelves, designed around your style and budget.', image: renders.joinery },
  { name: 'Garden & groundskeeping', body: 'Professional ongoing care for homes, private estates, commercial properties and developments.', image: renders.lawn },
];

export const reasons = [
  { title: 'Experience', body: 'Practical experience across a range of construction, property improvement and outdoor projects.' },
  { title: 'Expertise', body: 'Professional workmanship backed by careful planning and attention to detail.' },
  { title: 'Cost-efficiency', body: 'Smart solutions that respect your budget without compromising quality.' },
  { title: 'Health & safety', body: 'Safety-conscious execution and adherence to applicable requirements.' },
  { title: 'Fast delivery', body: 'Efficient project execution without losing sight of quality.' },
  { title: 'Quality project delivery', body: 'Results that look good, perform well and stand the test of time.' },
] as const;

export const approach = {
  label: 'Our approach',
  title: 'Every place & space has a purpose.',
  body:
    'A successful project is more than construction or appearance. We combine functionality, aesthetic appeal, quality materials, professional workmanship and practical execution to create places and spaces that deliver real value.',
} as const;

export const process = [
  { title: 'Connect', body: 'Tell us what you have in mind.' },
  { title: 'Consult', body: 'We understand your needs, objectives and requirements.' },
  { title: 'Plan', body: 'We establish the practical approach to your project.' },
  { title: 'Design', body: 'Where required, we develop visual concepts, 3D/CAD drawings and project solutions.' },
  { title: 'Contract', body: 'Scope, requirements and expectations are confirmed.' },
  { title: 'Execution', body: 'Our team brings the project to life with professional workmanship and attention to detail.' },
  { title: 'Value created', body: 'You receive a finished result designed around your objectives.' },
] as const;

export const visualisation = {
  label: 'Design & visualisation',
  title: 'See it before we build it.',
  body:
    'Where applicable, our design and visualisation approach allows clients to explore ideas before execution. From 3D/CAD drawings to live simulations, we help turn concepts into something you can see, understand and refine.',
  line: 'Imagine it. Visualise it. Build it.',
  concept: renders.front,
} as const;

export const projectsIntro = {
  label: 'Featured projects',
  title: 'See what we create.',
  body: 'Great work speaks for itself. Explore a selection of Mazhwetu projects and discover the quality, detail and versatility behind our work.',
} as const;

export const quality = {
  statement: 'Quality isn’t an extra. It’s the standard.',
  title: 'We build for more than the moment.',
  body:
    'Quality is built into every stage of execution. We focus on appropriate materials, professional workmanship, attention to detail, durability and a finished result that meets the requirements of the project.',
} as const;

/** Add verified client testimonials here. Leave empty to show the placeholder. */
export const testimonials: { quote: string; name: string; project: string }[] = [];

export const values = [
  { title: 'Integrity', body: 'We do what is right.' },
  { title: 'Dedication', body: 'We are committed to the project and its outcome.' },
  { title: 'Respect', body: 'We value our clients, people, property and partnerships.' },
  { title: 'Accountability', body: 'We take ownership of our work and responsibilities.' },
  { title: 'Innovation', body: 'We look for better ways to create and deliver.' },
  { title: 'Uncompromising quality', body: 'We don’t cut corners on the things that matter.' },
] as const;

export const about = {
  label: 'About Mazhwetu',
  title: 'Built around people. Driven by excellence.',
  body: [
    'Established in 2015, Mazhwetu General Works is a customer-oriented company providing construction, general maintenance, landscaping, groundskeeping and allied services.',
    'We work with clients across residential, commercial, private estate and development environments, tailoring our approach to the unique requirements of each project.',
  ],
  focusIntro: 'Our focus is simple:',
  focus: ['Understand the objective.', 'Execute professionally.', 'Create lasting value.'],
  image: photos.site,
} as const;

export const afterSales = {
  title: 'Our relationship doesn’t end at handover.',
  body:
    'We believe in supporting our clients beyond project delivery. Where required, we remain available for consultation, guidance and ongoing support, helping ensure that the value created continues beyond completion.',
} as const;

export const finalCta = {
  title: 'Have a project in mind?',
  body:
    'Let’s turn the idea into something real. Whether you’re building, renovating, transforming an outdoor space or looking for ongoing property maintenance, talk to Mazhwetu General Works.',
} as const;

export const enquiry = {
  title: 'Project enquiry',
  body: 'Tell us what you’re planning and we’ll have the right context to start the conversation.',
  projectTypes: [
    'Construction',
    'Remodelling & renovations',
    'Landscapes & gardens',
    'Irrigation systems',
    'Swimming pools, fish ponds & water features',
    'Patios, pergolas, bomas & braai areas',
    'Ceilings & bulkheads',
    'Concrete & paving',
    'Cabinetry',
    'Garden & groundskeeping',
    'Something else',
  ],
} as const;
