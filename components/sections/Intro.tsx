import Image from 'next/image';
import { difference, intro } from '@/content/site';
import { Reveal, SplitReveal } from '@/components/motion/Reveal';

export function Intro() {
  return (
    <section className="section intro" aria-labelledby="intro-title">
      <div className="wrap">
        <div className="split">
          <p className="label split__label">{intro.label}</p>
          <div className="split__main">
            <SplitReveal id="intro-title" className="h2">
              {intro.title}
            </SplitReveal>
            <Reveal as="p" className="lede">
              {intro.body}
            </Reveal>
          </div>
        </div>
        <div className="intro__media-row">
          <Reveal className="intro__image media">
            <Image src={intro.image.src} alt={intro.image.alt} fill sizes="(max-width: 900px) 100vw, 62vw" />
          </Reveal>
          <Reveal className="intro__difference" delay={0.1}>
            <h3 className="label">{difference.label}</h3>
            <p className="intro__claim">{difference.title}</p>
            <p className="body">{difference.body}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
