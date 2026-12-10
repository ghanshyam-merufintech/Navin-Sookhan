import { Breadcrumbs, Btn, Txt } from './ui.js';
import { site } from '../content/site.js';

/**
 * Standard inner-page hero: breadcrumbs, H1, one-line promise, intro,
 * two CTAs and a visual. Every hero has a visual, per the design brief.
 */
export default function PageHero({
  eyebrow,
  h1,
  promise,
  intro,
  trail,
  Visual,
  primaryCta,
  secondaryCta = { label: 'Book a Consultation', href: '/contact/' },
  children,
}) {
  const primary = primaryCta || { label: 'Sign Up', href: site.links.signUp, dataCta: 'hero-signup' };
  return (
    <section className="border-b border-line bg-surface pb-12 pt-8 sm:pb-16 sm:pt-10 lg:pb-20">
      <div className="wrap">
        {trail ? <Breadcrumbs trail={trail} /> : null}
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          <div>
            {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
            <h1 className="h1 mt-3">
              <Txt>{h1}</Txt>
            </h1>
            {promise ? (
              <p className="mt-5 max-w-xl text-xl font-medium leading-snug text-brand-700 sm:text-[1.375rem]">
                <Txt>{promise}</Txt>
              </p>
            ) : null}
            {intro ? (
              <p className="body mt-5 max-w-xl text-[1.0625rem]">
                <Txt>{intro}</Txt>
              </p>
            ) : null}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Btn href={primary.href} variant="primary" dataCta={primary.dataCta || 'hero-primary'}>
                {primary.label}
              </Btn>
              {secondaryCta ? (
                <Btn href={secondaryCta.href} variant="secondary" dataCta="hero-secondary">
                  {secondaryCta.label}
                </Btn>
              ) : null}
            </div>
            {children}
          </div>
          {Visual ? (
            <div className="order-first lg:order-last">
              <Visual className="h-auto w-full rounded-xl" />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
