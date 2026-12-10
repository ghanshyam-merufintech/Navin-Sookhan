import { Txt } from './ui.js';

/**
 * FAQ accordion built on <details>/<summary>: keyboard accessible and
 * screen-reader friendly with no JavaScript, so it works before hydration.
 */
export default function Faq({ items, className = '' }) {
  return (
    <div className={`mt-8 divide-y divide-line overflow-hidden rounded-xl border border-line bg-white ${className}`}>
      {items.map((item, i) => (
        <details key={item.key || i} className="group">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-5 py-4 text-left font-semibold text-ink hover:bg-brand-50 sm:px-6 sm:py-5">
            <span className="text-[1.0625rem] leading-snug">
              <Txt>{item.q}</Txt>
            </span>
            <svg
              viewBox="0 0 20 20"
              aria-hidden="true"
              className="mt-1 h-5 w-5 flex-none text-brand-500 transition-transform group-open:rotate-180"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M5.5 8l4.5 4.5L14.5 8" />
            </svg>
          </summary>
          <div className="px-5 pb-5 sm:px-6 sm:pb-6">
            <p className="body max-w-prose text-[0.9375rem]">
              <Txt>{item.a}</Txt>
            </p>
          </div>
        </details>
      ))}
    </div>
  );
}
