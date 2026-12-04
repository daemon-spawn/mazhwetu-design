import { finalCta, site } from '@/content/site';
import { SplitReveal, Reveal } from '@/components/motion/Reveal';
import { EnquiryForm } from './EnquiryForm';

export function Contact() {
  return (
    <section id="contact" className="section dark contact" aria-labelledby="contact-title">
      <div className="wrap contact__grid">
        <div className="contact__copy">
          <SplitReveal id="contact-title" className="h1">
            {finalCta.title}
          </SplitReveal>
          <Reveal as="p" className="lede lede--dark">
            {finalCta.body}
          </Reveal>
          <Reveal className="contact__direct">
            <p className="label">Prefer to speak directly?</p>
            <a className="contact__phone" href={site.phoneHref}>
              Call {site.phone}
            </a>
            <a href={site.emailHref}>{site.email}</a>
            <a href={site.adminEmailHref}>{site.adminEmail}</a>
            <span className="muted">{site.address}</span>
            <span className="muted">
              {site.legalName}, Reg. No. {site.registration}
            </span>
          </Reveal>
        </div>
        <Reveal className="contact__form" delay={0.1}>
          <EnquiryForm />
        </Reveal>
      </div>
    </section>
  );
}
