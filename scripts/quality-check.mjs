/**
 * Quality checks from section 12 of the brief, run against the content modules
 * and the built output in ./out. Exits non-zero on any failure.
 *
 *   npm run build && npm run check
 */
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const load = (p) => import(pathToFileURL(join(root, p)).href);

const { site } = await load('content/site.js');
const { services } = await load('content/services.js');
const pages = await load('content/pages.js');

const pass = [];
const fail = [];
const warn = [];
const check = (ok, label, detail = '') => (ok ? pass : fail).push(`${label}${detail ? ` — ${detail}` : ''}`);

// --- 1. SEO limits -------------------------------------------------------
const allSeo = [
  ['Home', pages.home.seo],
  ['Services', pages.servicesOverview.seo],
  ...services.map((s) => [s.navLabel, s.seo]),
  ['Accounting software', pages.softwarePage.seo],
  ['Pricing', pages.pricingPage.seo],
  ['About', pages.aboutPage.seo],
  ['How we work', pages.howWeWork.seo],
  ['FAQ', pages.faqPage.seo],
  ['Contact', pages.contactPage.seo],
  ['Thank you', pages.thankYouPage.seo],
  ['Privacy policy', pages.legalPages.privacy.seo],
  ['Terms of service', pages.legalPages.terms.seo],
  ['Disclaimer', pages.legalPages.disclaimer.seo],
];

for (const [name, seo] of allSeo) {
  check(seo.title.length < 60, `Title under 60 chars: ${name}`, `${seo.title.length} chars`);
  check(seo.description.length < 155, `Description under 155 chars: ${name}`, `${seo.description.length} chars`);
}
const titles = allSeo.map(([, s]) => s.title);
check(new Set(titles).size === titles.length, 'All page titles are unique');
const descs = allSeo.map(([, s]) => s.description);
check(new Set(descs).size === descs.length, 'All meta descriptions are unique');

// --- 2. Pricing rules ----------------------------------------------------
check(site.pricing.bookkeepingFromLabel === '$3.99 per month', 'Bookkeeping reads "$3.99 per month"');
check(site.pricing.softwarePriceLabel === '$99 per month', 'Pro reads "$99 per month"');
check(site.currency === 'USD' && site.market === 'United States', 'Market and currency are consistent (United States / USD)');

// --- 3. Built output checks ---------------------------------------------
const outDir = join(root, 'out');
if (!existsSync(outDir)) {
  warn.push('./out not found — run `npm run build` first to check the rendered HTML.');
} else {
  const htmlFiles = [];
  const walk = (dir) => {
    for (const entry of readdirSync(dir)) {
      const full = join(dir, entry);
      if (statSync(full).isDirectory()) walk(full);
      else if (entry.endsWith('.html')) htmlFiles.push(full);
    }
  };
  walk(outDir);
  check(htmlFiles.length >= 16, 'All pages exported', `${htmlFiles.length} HTML files`);

  let h1Problems = [];
  let startingFromPro = [];
  let trialLinks = [];
  let returnPromises = [];
  let imgNoAlt = [];
  const bannedReturnPhrases = [
    /guaranteed return/i,
    /guarantee(?:s|d)? (?:a |an )?(?:return|profit|yield)/i,
    /expected return of/i,
    /risk[- ]free return/i,
  ];

  for (const file of htmlFiles) {
    const html = readFileSync(file, 'utf8');
    const rel = relative(outDir, file);

    const h1s = html.match(/<h1\b/g) || [];
    if (h1s.length !== 1) h1Problems.push(`${rel} has ${h1s.length} H1s`);

    // "starting from" must never appear next to the Pro plan.
    if (/starting from/i.test(html) && /HelloBooks\.ai Pro/.test(html)) startingFromPro.push(rel);

    // No Sign Up CTA may point at a free trial.
    for (const m of html.matchAll(/<a[^>]*href="([^"]*)"[^>]*>([^<]*)<\/a>/g)) {
      const [, href, text] = m;
      if (/sign ?up/i.test(text) && /trial/i.test(href)) trialLinks.push(`${rel}: ${href}`);
    }

    for (const re of bannedReturnPhrases) if (re.test(html)) returnPromises.push(`${rel}: ${re}`);

    for (const m of html.matchAll(/<img\b[^>]*>/g)) if (!/\balt=/.test(m[0])) imgNoAlt.push(rel);
  }

  check(h1Problems.length === 0, 'Exactly one H1 per page', h1Problems.join('; '));
  check(startingFromPro.length === 0, 'No "starting from" on the Pro plan', startingFromPro.join(', '));
  check(trialLinks.length === 0, 'No "Sign Up" CTA points at a trial link', trialLinks.join(', '));
  check(returnPromises.length === 0, 'No investment-return promises', returnPromises.join(', '));
  check(imgNoAlt.length === 0, 'Every <img> has alt text', imgNoAlt.join(', '));

  check(existsSync(join(outDir, 'sitemap.xml')), 'sitemap.xml generated');
  check(existsSync(join(outDir, 'robots.txt')), 'robots.txt generated');

  const robots = existsSync(join(outDir, 'robots.txt')) ? readFileSync(join(outDir, 'robots.txt'), 'utf8') : '';

  if (site.indexable) {
    check(/Disallow: \/contact\/thank-you\//.test(robots), 'robots.txt excludes the thank-you page');
    const missingNoindex = htmlFiles.filter((f) => {
      const rel = relative(outDir, f);
      const isPrivate = rel.includes('thank-you') || rel.startsWith('404');
      return isPrivate && !/name="robots"[^>]*noindex/.test(readFileSync(f, 'utf8'));
    });
    check(missingNoindex.length === 0, 'Thank-you and 404 pages are noindex', missingNoindex.join(', '));
  } else {
    // Pre-launch: the whole site must be held out of search.
    check(/User-Agent: \*/i.test(robots) && /Disallow: \/\s*$/m.test(robots), 'robots.txt disallows the whole site');
    check(!/Sitemap:/i.test(robots), 'robots.txt advertises no sitemap while unindexed');
    const indexable = htmlFiles.filter((f) => !/name="robots"[^>]*noindex/.test(readFileSync(f, 'utf8')));
    check(indexable.length === 0, 'Every page sends noindex', indexable.map((f) => relative(outDir, f)).join(', '));
    warn.push('site.indexable is false: the site is held out of search entirely. Flip it in content/site.js at launch.');
  }

  // Count unresolved placeholders in the rendered output.
  let placeholders = new Set();
  for (const file of htmlFiles) {
    for (const m of readFileSync(file, 'utf8').matchAll(/\[(?:[A-Z0-9][A-Z0-9 _/,.'’&-]{2,}|CONFIRM[^\]]*)\]/g)) {
      placeholders.add(m[0]);
    }
  }
  warn.push(`${placeholders.size} distinct unconfirmed placeholders render on the site (by design — see docs/assumptions-and-open-questions.md).`);
}

// --- 4. Spelling consistency -------------------------------------------
// The brief asked for consistent spelling. US English was chosen, but the
// service copy uses -ise forms in several places; flag rather than silently
// rewrite, because the client may prefer them.
const corpus = JSON.stringify([services, pages]);
const ukForms =
  /\b(?:categoris\w*|organis\w*|recognis\w*|personalis\w*|authoris\w*|prioritis\w*|utilis\w*|analys(?:e|ed|ing)|licence|licences|ageing|cheque|whilst|programme|labour|favour|centre|behaviour|enrol\b|fulfil\b)/gi;
const found = [...new Set([...corpus.matchAll(ukForms)].map((m) => m[0]))];
check(found.length === 0, 'US spelling used consistently', found.join(', '));

// --- Report -------------------------------------------------------------
console.log('\nQUALITY CHECK\n' + '='.repeat(60));
for (const p of pass) console.log(`  PASS  ${p}`);
for (const w of warn) console.log(`  NOTE  ${w}`);
for (const f of fail) console.log(`  FAIL  ${f}`);
console.log('='.repeat(60));
console.log(`${pass.length} passed, ${fail.length} failed, ${warn.length} notes\n`);
process.exit(fail.length ? 1 : 0);
