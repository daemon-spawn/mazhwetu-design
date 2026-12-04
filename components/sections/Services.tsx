import { ServicesIndex } from './ServicesIndex';
import { SplitReveal } from '@/components/motion/Reveal';

export function Services() {
  return (
    <section id="services" className="section dark" aria-labelledby="services-title">
      <div className="wrap">
        <p className="label">What we do</p>
        <SplitReveal id="services-title" className="h2">
          Built around your project.
        </SplitReveal>
        <ServicesIndex />
      </div>
    </section>
  );
}
