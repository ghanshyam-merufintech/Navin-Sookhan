import { Breadcrumbs, Txt } from './ui.js';
import { lastReviewed } from '../content/site.js';
import CtaSection from './CtaSection.js';

/** Shared layout for the three legal pages. */
export default function LegalPage({ page, trail }) {
  return (
    <>
      <section className="border-b border-line bg-surface pb-10 pt-8 sm:pb-12 sm:pt-10">
        <div className="wrap">
          <Breadcrumbs trail={trail} />
          <p className="eyebrow">Legal</p>
          <h1 className="h1 mt-3">{page.h1}</h1>
          <p className="mt-4 max-w-prose text-[1.0625rem] font-medium text-brand-700">
            <Txt>{page.promise}</Txt>
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap">
          {page.lawyerFlag ? (
            <div className="max-w-prose rounded-xl border-2 border-amber-300 bg-amber-50 p-5 sm:p-6">
              <p className="text-sm font-semibold uppercase tracking-wide text-amber-950">Needs a lawyer</p>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-amber-950">{page.lawyerFlag}</p>
            </div>
          ) : null}

          <div className="mt-10 max-w-prose">
            {page.sections.map((s) => (
              <section key={s.h} className="mb-8">
                <h2 className="h3">{s.h}</h2>
                <p className="body mt-2.5 text-[0.9375rem]">
                  <Txt>{s.body}</Txt>
                </p>
              </section>
            ))}
            <p className="border-t border-line pt-6 text-sm text-ink-soft">
              This page was last reviewed on {lastReviewed}. It has not yet been reviewed by an attorney.
            </p>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
