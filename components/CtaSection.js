import { ctaBlock } from '../content/pages.js';
import { site } from '../content/site.js';
import { Btn, Txt } from './ui.js';

/** Closing CTA. Every page ends with this. */
export default function CtaSection({ heading, body, className = '' }) {
  return (
    <section className={`bg-night-900 py-14 text-white sm:py-16 lg:py-20 ${className}`}>
      <div className="wrap">
        <div className="grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="max-w-2xl">
            <h2 className="h2 text-white">
              <Txt>{heading || ctaBlock.heading}</Txt>
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-night-200">
              <Txt>{body || ctaBlock.body}</Txt>
            </p>
            <p className="mt-3 text-sm text-night-200">
              <Txt>
                {`${site.pricing.softwarePlanName} ${site.pricing.softwarePriceLabel}. Bookkeeping from ${site.pricing.bookkeepingFromLabel}.`}
              </Txt>
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Btn href={ctaBlock.primary.href} variant="primary" className="w-full" dataCta="footer-cta-signup">
              {ctaBlock.primary.label}
            </Btn>
            <Btn
              href={ctaBlock.secondary.href}
              variant="secondary"
              className="w-full border-transparent bg-white/10 text-white hover:bg-white/20 hover:border-transparent"
              dataCta="footer-cta-consultation"
            >
              {ctaBlock.secondary.label}
            </Btn>
          </div>
        </div>
      </div>
    </section>
  );
}
