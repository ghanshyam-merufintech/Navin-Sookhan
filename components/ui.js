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
  // Light-mode only, by design. Depth comes from tint, border and shadow
  // rather than from inverting to a dark surface.
  const tones = {
    white: 'bg-white',
    surface: 'bg-surface',
    ink: 'bg-surface',
    // Product-feature surface: faint grid plus a warm wash.
    night: 'bg-surface grid-faint',
    // The AI sections. White base so the tiles read cleanly, with the
    // indigo wash behind them — indigo is the brand's AI colour, so the
    // surface itself says which parts the software drives.
    ai: 'bg-white wash-indigo',
    brand: 'bg-ember-50',
  };
  return (
    <section id={id} className={`section relative ${tones[tone] ?? tones.white} ${className}`}>
      <div className="wrap relative">{children}</div>
    </section>
  );
}

export function SectionHead({ eyebrow, heading, sub, align = 'left', as: As = 'h2' }) {
  return (
    <div className={`${align === 'center' ? 'mx-auto max-w-prose text-center' : 'max-w-prose'}`}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <As className={`h2 ${eyebrow ? 'mt-3' : ''}`}>
        <Txt>{heading}</Txt>
      </As>
      {sub ? (
        <p className="lede mt-4">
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
          <CheckIcon className="mt-0.5 text-leaf-700" />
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
            <CheckIcon className="mt-1 text-leaf-700" />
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
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-grad-ember text-sm font-semibold text-white shadow-[0_4px_14px_-6px_rgba(245,115,24,0.8)]">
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
    info: 'border-ember-200 bg-ember-50 text-ember-900',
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
              <Link href={item.href} className="hover:text-ember-700 hover:underline">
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
      className={`${ratio} ${className} flex flex-col items-center justify-center gap-2 overflow-hidden rounded-xl border-2 border-dashed border-ember-300 bg-ember-50 p-6 text-center`}
      role="img"
      aria-label={label}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-8 w-8 text-ember-400" fill="currentColor">
        <path d="M4 5h16a1 1 0 011 1v12a1 1 0 01-1 1H4a1 1 0 01-1-1V6a1 1 0 011-1zm1 2v8.2l3.3-3.1 3.5 3.3 3.2-3 4 3.6V7H5zm3.5 1.5a1.75 1.75 0 110 3.5 1.75 1.75 0 010-3.5z" />
      </svg>
      <figcaption className="text-sm font-semibold text-ink">{label}</figcaption>
      {note ? <p className="text-xs leading-relaxed text-ink">{note}</p> : null}
    </figure>
  );
}

/* ---------------------------------------------------------------------------
 * AI-product primitives
 *
 * These exist so the dark "this is the software" sections share one skin.
 * Every one of them is presentational: none invents copy, and anything they
 * render still passes through <Txt>, so a [PLACEHOLDER] stays visible.
 * ------------------------------------------------------------------------ */

/** Small capability pill. `ai` marks a surface the model actually drives. */
export function Chip({ children, tone = 'brand' }) {
  const cls = { brand: 'chip', ai: 'chip-ai', light: 'chip-light' }[tone] ?? 'chip';
  return (
    <span className={cls}>
      {tone === 'ai' ? <SparkIcon className="h-3 w-3" /> : null}
      <Txt>{children}</Txt>
    </span>
  );
}

export function SparkIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`flex-none ${className}`} fill="currentColor">
      <path d="M12 2l1.8 5.6L19.5 9l-5.7 1.4L12 16l-1.8-5.6L4.5 9l5.7-1.4L12 2zm6.5 11l.9 2.8 2.9.7-2.9.7-.9 2.8-.9-2.8-2.9-.7 2.9-.7.9-2.8z" />
    </svg>
  );
}

/**
 * One bento tile. `span` is a Tailwind grid-column class so callers control
 * the layout rhythm; `tone` picks the skin.
 */
export function Tile({ title, body, chip, chipTone = 'brand', span = '', tone = 'default', children }) {
  return (
    <div className={`${tone === 'accent' ? 'tile-accent' : 'tile'} ${span}`}>
      {chip ? (
        <div className="mb-4">
          <Chip tone={chipTone}>{chip}</Chip>
        </div>
      ) : null}
      {title ? (
        <h3 className="h3">
          <Txt>{title}</Txt>
        </h3>
      ) : null}
      {body ? (
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-muted">
          <Txt>{body}</Txt>
        </p>
      ) : null}
      {children}
    </div>
  );
}

/**
 * A capability group rendered as a bento grid. Takes the shape used in
 * content/software.js: { chip, title, body, points[] }.
 */
export function TileGrid({ items, className = '' }) {
  // First tile of each run spans two columns from `lg` up, so the grid has a
  // focal point rather than reading as a uniform table of equal claims.
  // The layout goes to four columns at 2xl because the page is full-bleed:
  // without it, tiles on a wide monitor stretch into unreadable bands.
  const spans = ['lg:col-span-2', '', '', '', 'lg:col-span-2', ''];
  return (
    <div className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 ${className}`}>
      {items.map((item, i) => (
        <Tile
          key={i}
          span={spans[i % spans.length]}
          tone={i % spans.length === 0 ? 'accent' : 'default'}
          chip={item.chip}
          chipTone={item.ai ? 'ai' : 'brand'}
          title={item.title}
          body={item.body}
        >
          {item.points?.length ? (
            <ul className="mt-4 space-y-2">
              {item.points.map((point, j) => (
                <li key={j} className="flex gap-2.5 text-sm leading-relaxed text-ink-muted">
                  <CheckIcon className="mt-0.5 h-4 w-4 text-leaf-700" />
                  <span>
                    <Txt>{point}</Txt>
                  </span>
                </li>
              ))}
            </ul>
          ) : null}
        </Tile>
      ))}
    </div>
  );
}

/**
 * A figure + label pair. Deliberately takes `value` as a string so an
 * unconfirmed number stays a visible [PLACEHOLDER] rather than becoming a
 * statistic the site cannot support.
 */
export function StatRow({ items }) {
  // Literal class names: Tailwind scans source text, so an interpolated
  // `grid-cols-${n}` would never be generated.
  const cols = { 1: '', 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-3', 4: 'sm:grid-cols-2 lg:grid-cols-4' };
  return (
    <dl className={`grid gap-6 ${cols[Math.min(items.length, 4)] ?? 'sm:grid-cols-3'}`}>
      {items.map((item, i) => (
        <div key={i}>
          <dt className="text-sm text-ink-soft">
            <Txt>{item.label}</Txt>
          </dt>
          <dd className="mt-1 text-2xl font-semibold text-ink">
            <Txt>{item.value}</Txt>
          </dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * Client logo slot for a testimonial.
 *
 * Deliberately a company logo rather than a headshot: on a finance site a
 * stock portrait next to an endorsement reads as invented, and a real client
 * photograph needs a separate permission from the one that covers the quote.
 * A logo is the thing a business can actually supply.
 *
 * With no logo confirmed it renders a neutral monogram built from the
 * business name, plus a visible "Logo" affordance, so the slot is obviously
 * unfilled rather than looking like a real brand mark.
 */
export function ClientLogo({ logo, business, className = '' }) {
  if (logo?.present && logo.path) {
    return (
      <img
        src={logo.path}
        alt={logo.alt ?? `${business} logo`}
        width={48}
        height={48}
        loading="lazy"
        decoding="async"
        className={`h-12 w-12 flex-none rounded-lg border border-line bg-white object-contain p-1.5 ${className}`}
      />
    );
  }

  // Monogram from the first two words of the business name, so each card
  // differs and the row does not read as three copies of one icon.
  const initials = (business ?? '')
    .replace(/[^A-Za-z ]/g, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

  return (
    <span
      role="img"
      aria-label={`Client logo placeholder for ${business || 'this client'} — not yet supplied`}
      title="Client logo — supply before launch"
      className={`flex h-12 w-12 flex-none flex-col items-center justify-center rounded-lg border-2 border-dashed border-ember-300 bg-ember-50 ${className}`}
    >
      <span aria-hidden="true" className="text-sm font-bold leading-none text-ember-700">
        {initials || '—'}
      </span>
      <span aria-hidden="true" className="mt-0.5 text-[0.5rem] font-semibold uppercase tracking-wide text-ember-600">
        Logo
      </span>
    </span>
  );
}
