import Image from 'next/image';
import Link from 'next/link';
import { nav, site } from '@/content/site';
import { Wordmark } from './Wordmark';

export function Footer() {
  return (
    <footer className="site-footer dark">
      <div className="wrap">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Image className="on-dark-bg" src="/images/logo-dark.png" alt={site.name} width={636} height={290} />
            <Image className="on-light-bg" src="/images/logo-light.png" alt={site.name} width={636} height={290} />
            <p>Construction, renovations, landscaping, outdoor spaces and maintenance.</p>
          </div>
          <nav aria-label="Footer" className="site-footer__col">
            <span className="label">Navigate</span>
            {nav.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="site-footer__col">
            <span className="label">Contact</span>
            <a href={site.phoneHref}>{site.phone}</a>
            <a href={site.emailHref}>{site.email}</a>
            <a href={site.adminEmailHref}>{site.adminEmail}</a>
            <span>{site.address}</span>
          </div>
          <div className="site-footer__col">
            <span className="label">Company</span>
            <span>{site.legalName}</span>
            <span>Reg. No. {site.registration}</span>
            <span>Established {site.established}</span>
          </div>
        </div>
        <Wordmark />
        <div className="site-footer__bottom">
          <span>
            © {site.established}–{new Date().getFullYear()} {site.legalName}
          </span>
          <span>{site.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
