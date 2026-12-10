# Navin Sookhan & Co. — marketing website

Next.js 15 (App Router) + Tailwind CSS 3.4, exported as a fully static site.
18 pages, no server required in production.

**Start here:** [docs/assumptions-and-open-questions.md](docs/assumptions-and-open-questions.md)
— the site builds clean but cannot launch until the blockers in that file are answered.

> **Not indexable.** `site.indexable` in [content/site.js](content/site.js) is `false`,
> so every page sends `noindex, nofollow` and robots.txt disallows the whole site.
> Set it to `true` at launch — that one flag is the only change needed.

## Working on this repo

Every change goes through a branch and a pull request. Pushing to `main`
deploys the site live on Vercel, so a direct commit ships with no review and no
preview; a PR gets its own Vercel preview URL to look at first.

```bash
git checkout -b short-descriptive-branch-name
# ...make the change...
npm run build && npm run check   # both must pass before you open the PR
git push -u origin short-descriptive-branch-name
gh pr create --fill
```

`.github/CODEOWNERS` assigns the review. It does not by itself refuse a direct
push: that needs a branch protection rule on `main`. **This rule is applied**
(10 December 2026). To re-apply or change it, an admin runs:

```bash
gh api -X PUT repos/ghanshyam-merufintech/Navin-Sookhan/branches/main/protection \
  -H "Accept: application/vnd.github+json" --input - <<'JSON'
{
  "required_status_checks": null,
  "enforce_admins": true,
  "required_pull_request_reviews": {
    "required_approving_review_count": 0,
    "require_code_owner_reviews": false,
    "dismiss_stale_reviews": false
  },
  "restrictions": null
}
JSON
```

The payload has to go in as JSON. `-f` sends every value as a string and the
API rejects `required_approving_review_count` unless it is a real integer.

What it does: a PR is required for every change to `main`, you can merge your
own without a second approver, and force-pushes and branch deletion are
refused.

`enforce_admins` is `true`, so the rule applies to repository admins as well.
There is no bypass: a direct `git push origin main` is refused even for the
owner account, with `Changes must be made through a pull request.` That is
deliberate. `main` deploys straight to production, so every change to the live
site goes through a PR and gets a Vercel preview build first.

The practical consequence: there is no such thing as a quick hotfix straight to
`main` any more. A fix is branch, push, `gh pr create --fill`, merge. If you
ever need to bypass it in a genuine emergency, an admin can turn
`enforce_admins` off, push, and turn it back on:

```bash
gh api -X DELETE repos/ghanshyam-merufintech/Navin-Sookhan/branches/main/protection/enforce_admins
# ... push ...
gh api -X POST repos/ghanshyam-merufintech/Navin-Sookhan/branches/main/protection/enforce_admins
```

Prefer the PR. The preview build is the only thing standing between a typo and
the live site.

Note that this repository is **public**. The site itself is held out of search
until launch, but anything committed here is readable by anyone.

## Commands

```
npm install
npm run dev            # http://localhost:3000
npm run build          # static export to ./out
npm run check          # quality checks from section 12 of the brief
npm run export:copy    # regenerate docs/copy.md from the content modules
```

`npm run build` followed by `npm run check` is the gate. The build itself fails
if any page title reaches 60 characters or any meta description reaches 155.

## Deliverables

| Deliverable | Where |
| --- | --- |
| Sitemap | [docs/sitemap.md](docs/sitemap.md) |
| Full copy, every page | [docs/copy.md](docs/copy.md) — generated, do not edit by hand |
| Responsive build | this repo; `./out` after a build |
| SEO meta and JSON-LD | [docs/seo-and-schema.md](docs/seo-and-schema.md), implemented in [lib/seo.js](lib/seo.js) |
| Assumptions and open questions | [docs/assumptions-and-open-questions.md](docs/assumptions-and-open-questions.md) |

## How the content is organised

All copy and every commercial fact lives in three modules. Pages import from
them; no page hard-codes a price, a URL or a contact detail.

```
content/site.js      brand, contact details, links, prices, nav, disclaimer
content/services.js  the four service pages
content/pages.js     every other page, including the legal scaffolds
```

`docs/copy.md` is generated from these, so the copy deck and the rendered site
cannot drift apart.

### Placeholders

Anything unconfirmed is written as `[LIKE THIS]` and renders **highlighted in
amber on the page**, with a tooltip. Buttons whose destination is still a
placeholder render inert rather than linking somewhere wrong. This is
deliberate: nothing unverified can ship unnoticed.

Find them all:

```
npm run check
```

## Structure

```
app/                      routes (one folder per URL)
  layout.js               header, footer, sticky CTA, cookie banner, site-wide JSON-LD
  globals.css             Tailwind layers + component classes (.btn, .card, .section…)
  services/[slug]/        the four service pages, from content/services.js
  sitemap.js, robots.js   generate sitemap.xml and robots.txt at build time
components/               Header, Footer, PageHero, Faq, ContactForm, Visuals, ui.js…
lib/seo.js                pageMeta() + every JSON-LD builder
scripts/                  quality-check.mjs, export-copy.mjs
docs/                     the four written deliverables
public/brand/             logo and headshot assets go here (both missing)
```

## Design and accessibility

- Mobile-first. Breakpoints at 640 / 1024px. Sticky CTA bar below 640px; full nav above 1024px.
- Target sizes are at least 44×46px. Visible focus ring on every interactive element.
- Navy `#103C69` and accent `#1B5FBF` both clear WCAG 2.1 AA on white (11.4:1 and 6.1:1).
- FAQ accordions are native `<details>`/`<summary>`: keyboard accessible and working before hydration.
- `prefers-reduced-motion` respected. Skip link to `#main`. One `<h1>` per page, verified.
- No web fonts, no photography, no analytics: ~109 kB first-load JS, and all imagery is inline SVG.

## Deploying

```
npm run build        # writes ./out
```

Upload `./out` to any static host. Set the real domain in `site.baseUrl` first,
or every canonical URL and JSON-LD `@id` will point at `[DOMAIN].com`.

Trailing slashes are on (`/pricing/`), so the export is a directory tree of
`index.html` files and needs no host-side rewrite rules.
