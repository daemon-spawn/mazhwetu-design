import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/archivo/wdth.css';
import 'lenis/dist/lenis.css';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SmoothScroll } from '@/components/motion/SmoothScroll';
import { PageTransition } from '@/components/motion/PageTransition';
import { Pointer } from '@/components/motion/Pointer';
import { site } from '@/content/site';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.mazhwetu.com'),
  title: {
    default: 'Mazhwetu General Works | Construction, Renovation, Landscaping & Maintenance',
    template: '%s | Mazhwetu General Works',
  },
  description:
    'Construction, renovation, landscaping, outdoor spaces and maintenance for residential, commercial, private estate and development projects. Established 2015.',
  alternates: { canonical: '/' },
  openGraph: {
    title: site.name,
    description: 'We create places & spaces that work, inspire & last.',
    type: 'website',
    locale: 'en_ZA',
  },
};

export const viewport: Viewport = {
  themeColor: '#F3F1EA',
  viewportFit: 'cover',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-ZA" data-bg="white">
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SmoothScroll />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <PageTransition />
        <Pointer />
      </body>
    </html>
  );
}
