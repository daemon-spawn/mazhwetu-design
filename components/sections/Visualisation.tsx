import { visualisation, ctas } from '@/content/site';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Reveal, SplitReveal } from '@/components/motion/Reveal';
import { SitePlan } from './SitePlan';

export function Visualisation() {
  return (
    <section className="section ink" aria-labelledby="vis-title">
      <div className="wrap vis">
        <div className="vis__copy">
          <p className="label">{visualisation.label}</p>
          <SplitReveal id="vis-title" className="h2">
            {visualisation.title}
          </SplitReveal>
          <Reveal as="p" className="body body--dark">
            {visualisation.body}
          </Reveal>
          <Reveal as="p" className="vis__line" delay={0.1}>
            {visualisation.line}
          </Reveal>
          <Reveal delay={0.15}>
            <ButtonLink href={ctas.primary.href}>{ctas.primary.label}</ButtonLink>
          </Reveal>
        </div>
        <figure className="vis__figure">
          <SitePlan />
          <figcaption>Concept site plan</figcaption>
        </figure>
      </div>
    </section>
  );
}
