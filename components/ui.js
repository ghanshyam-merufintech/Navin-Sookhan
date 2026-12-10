import Link from 'next/link';

/**
 * Renders a string, visually highlighting any [BRACKETED PLACEHOLDER] so that
 * unconfirmed content cannot ship unnoticed. Use <Txt> for every string that
 * comes out of the content modules.
 */
export function Txt({ children }) {
  if (typeof children !== 'string') return children ?? null;
  const parts = children.split(/(\[[^\]]+\])/g);
  if (parts.length === 1) return children;
  return parts.map((part, i) =>
    part.startsWith('[') && part.endsWith(']') ? (
      <span key={i} className="ph" title="Unconfirmed placeholder — replace before launch">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

/** True when a value is still an unconfirmed [PLACEHOLDER]. */
export const isPlaceholder = (value) => typeof value === 'string' && value.includes('[');

export function Section({ children, className = '', tone = 'white', id }) {
  const tones = {
    white: 'bg-white',
    surface: 'bg-surface',
    ink: 'bg-brand-900 text-white',
    brand: 'bg-brand-50',
  };
  return (
    <section id={id} className={`section ${tones[tone]} ${className}`}>
      <div className="wrap">{children}</div>
    </section>
  );
}

export function SectionHead({ eyebrow, heading, sub, align = 'left', inverse = false, as: As = 'h2' }) {
  return (
    <div className={`${align === 'center' ? 'mx-auto max-w-prose text-center' : 'max-w-prose'}`}>
      {eyebrow ? <p className={`eyebrow ${inverse ? 'text-brand-200' : ''}`}>{eyebrow}</p> : null}
      <As className={`h2 ${eyebrow ? 'mt-3' : ''} ${inverse ? 'text-white' : ''}`}>
        <Txt>{heading}</Txt>
      </As>
      {sub ? (
        <p className={`mt-4 ${inverse ? 'text-lg leading-relaxed text-brand-100' : 'lede'}`}>
          <Txt>{sub}</Txt>
        </p>
      ) : null}
    </div>
  );
}

/**
 * A single button/link. External hrefs and unresolved [PLACEHOLDER] hrefs
 * render as <a>; internal routes use next/link for client-side navigation.
 */
export function Btn({ href = '#', children, variant = 'primary', className = '', dataCta, ...rest }) {
  const cls = `${variant === 'primary' ? 'btn-primary' : variant === 'secondary' ? 'btn-secondary' : 'btn-ghost'} ${className}`;
  const isPlaceholder = typeof href === 'string' && href.includes('[');
  const isExternal = typeof href === 'string' && /^(https?:|mailto:|tel:)/.test(href);

  if (isPlaceholder) {
    return (
      <a
        href="#"
        className={`${cls} cursor-help`}
        data-cta={dataCta}
        data-placeholder-href={href}
        title={`Destination not yet configured: ${href}`}
        aria-describedby="placeholder-note"
        onClick={undefined}
        {...rest}
      >
        {children}
      </a>
    );
  }
  if (isExternal) {
    return (
      <a href={href} className={cls} data-cta={dataCta} rel="noopener" {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} data-cta={dataCta} {...rest}>
      {children}
    </Link>
  );
}

export function CheckIcon({ className = '' }) {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className={`h-5 w-5 flex-none ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 10.5l4 4 8-9" />
    </svg>
  );
}

export function Checklist({ items, columns = 1, className = '' }) {
  return (
    <ul className={`grid gap-x-8 gap-y-3 ${columns === 2 ? 'sm:grid-cols-2' : ''} ${className}`}>
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <CheckIcon className="mt-0.5 text-brand-500" />
          <span className="body text-ink">
            <Txt>{item}</Txt>
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Rich "what is included" list: title + body per item. */
export function IncludedList({ items }) {
  return (
    <ul className="mt-8 grid gap-5 sm:grid-cols-2">
      {items.map((item, i) => (
        <li key={i} className="card">
          <div className="flex gap-3">
            <CheckIcon className="mt-1 text-brand-500" />
            <div>
              <h3 className="h3">
                <Txt>{item.title}</Txt>
              </h3>
              <p className="body mt-2 text-[0.9375rem]">
                <Txt>{item.body}</Txt>
              </p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Numbered steps. */
export function Steps({ items, columns = 3 }) {
  const grid = { 3: 'sm:grid-cols-3', 4: 'sm:grid-cols-2 lg:grid-cols-4' }[columns] || 'sm:grid-cols-3';
  return (
    <ol className={`mt-8 grid gap-6 ${grid}`}>
      {items.map((step, i) => (
        <li key={i} className="relative rounded-xl border border-line bg-white p-6 shadow-card">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-sm font-semibold text-white">
            {i + 1}
          </span>
          <h3 className="h3 mt-4">
            <Txt>{step.title}</Txt>
          </h3>
          <p className="body mt-2 text-[0.9375rem]">
            <Txt>{step.body}</Txt>
          </p>
        </li>
      ))}
    </ol>
  );
}

export function Note({ children, tone = 'info', heading }) {
  const tones = {
    info: 'border-brand-200 bg-brand-50 text-brand-900',
    warn: 'border-amber-300 bg-amber-50 text-amber-950',
  };
  return (
    <div className={`mt-8 rounded-xl border p-5 sm:p-6 ${tones[tone]}`}>
      {heading ? <p className="text-sm font-semibold uppercase tracking-wide">{heading}</p> : null}
      <p className={`text-[0.9375rem] leading-relaxed ${heading ? 'mt-2' : ''}`}>
        <Txt>{children}</Txt>
      </p>
    </div>
  );
}

export function Breadcrumbs({ trail }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ink-soft">
        {trail.map((item, i) => (
          <li key={item.href} className="flex items-center gap-2">
            {i > 0 ? <span aria-hidden="true">/</span> : null}
            {i === trail.length - 1 ? (
              <span aria-current="page" className="text-ink-muted">
                {item.label}
              </span>
            ) : (
              <Link href={item.href} className="hover:text-accent hover:underline">
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Image placeholder that states what belongs there and keeps alt text honest. */
export function ImagePlaceholder({ label, note, ratio = 'aspect-[4/3]', className = '' }) {
  return (
    <figure
      className={`${ratio} ${className} flex flex-col items-center justify-center gap-2 overflow-hidden rounded-xl border-2 border-dashed border-brand-300 bg-brand-50 p-6 text-center`}
      role="img"
      aria-label={label}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-8 w-8 text-brand-400" fill="currentColor">
        <path d="M4 5h16a1 1 0 011 1v12a1 1 0 01-1 1H4a1 1 0 01-1-1V6a1 1 0 011-1zm1 2v8.2l3.3-3.1 3.5 3.3 3.2-3 4 3.6V7H5zm3.5 1.5a1.75 1.75 0 110 3.5 1.75 1.75 0 010-3.5z" />
      </svg>
      <figcaption className="text-sm font-semibold text-brand-800">{label}</figcaption>
      {note ? <p className="text-xs leading-relaxed text-brand-700">{note}</p> : null}
    </figure>
  );
}
