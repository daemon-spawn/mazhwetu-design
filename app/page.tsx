import { Hero } from '@/components/sections/Hero';
import { Intro } from '@/components/sections/Intro';
import { Services } from '@/components/sections/Services';
import { FeaturedProjects } from '@/components/sections/FeaturedProjects';
import { WhyMazhwetu } from '@/components/sections/WhyMazhwetu';
import { Visualisation } from '@/components/sections/Visualisation';
import { Process } from '@/components/sections/Process';
import { Quality } from '@/components/sections/Quality';
import { Contact } from '@/components/sections/Contact';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <Services />
      <FeaturedProjects />
      <WhyMazhwetu />
      <Visualisation />
      <Process />
      <Quality />
      <Contact />
    </>
  );
}
