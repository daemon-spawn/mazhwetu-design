import { ButtonLink } from '@/components/ui/ButtonLink';

export default function NotFound() {
  return (
    <section className="page-hero" aria-labelledby="nf-title">
      <div className="wrap">
        <p className="label">Page not found</p>
        <h1 id="nf-title" className="h1">
          This page doesn’t exist.
        </h1>
        <p className="lede page-hero__lede">The link may be out of date. Head back to the home page or browse our projects.</p>
        <div className="row-actions">
          <ButtonLink href="/">Go to the home page</ButtonLink>
          <ButtonLink href="/projects" variant="ghost">
            View our projects
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
