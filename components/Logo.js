/* eslint-disable @next/next/no-img-element */
import { software } from '../content/site.js';

/*
 * The SookhanBooks brand assets.
 *
 * Supplied by the client on 10 December 2026 — these are the real marks, not
 * placeholders. Every file is generated from `public/brand/src/` by
 * `scripts/make-brand-assets.py`; regenerate rather than hand-editing the
 * output, so the header, the favicon, the Apple touch icon and the social
 * card can never fall out of step.
 *
 * Rendered as plain <img> rather than next/image: this site is a static
 * export with `images.unoptimized`, so the optimizer adds nothing here.
 *
 * ACCESSIBILITY — both components are `aria-hidden` with empty alt text on
 * purpose. Every call site wraps them in a link that already carries an
 * `aria-label` naming the brand, so giving the image its own alt would make
 * a screen reader announce the name twice.
 */

/** Mark only — the fanned banknotes. For tight spaces and square contexts. */
export default function Logo({ className = 'h-8 w-8' }) {
  return (
    <img
      src={software.mark.path}
      alt=""
      aria-hidden="true"
      width={software.mark.width}
      height={software.mark.height}
      className={`${className} object-contain`}
    />
  );
}

/**
 * Full lockup — mark plus the "Sookhanbooks" wordmark.
 *
 * `variant="light"` returns the reversed version, whose indigo wordmark is
 * knocked out to white. The standard lockup's indigo (#2E3192) is close to
 * invisible on the near-black footer, so the dark surfaces need this one.
 */
export function LogoLockup({ className = 'h-9', variant = 'default' }) {
  const src = variant === 'light' ? '/brand/sookhanbooks-logo-light.png' : software.logo.path;
  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      width={software.logo.width}
      height={software.logo.height}
      className={`${className} w-auto object-contain`}
    />
  );
}
