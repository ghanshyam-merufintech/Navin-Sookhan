# Assumptions and open questions

Read this first. The site is complete and builds clean, but it cannot launch
until the items in **Blockers** are answered. Every unconfirmed value renders
on the page highlighted in amber, so nothing unverified can ship by accident.

Grep for `[` in `content/` to find all of them, or run `npm run check` for a count.

---

## What the existing Canva site answered

Read from <https://nsookhanfinancialconsultant.my.canva.site/> on 10 December 2026
and treated as confirmed, because it is Navin's own published copy:

| Fact | Value | Where it is now used |
| --- | --- | --- |
| Name | **Navin Sookhan** (not "Naveen Sukhan") | Corrected across the whole build |
| Title | Financial Consultant and Educator | About H1, credentials strip, `Person.jobTitle` schema |
| Experience | Over 20 years in the financial industry | Trust strip, About bio, credentials |
| Email | nsookhan80@hotmail.com | Footer, contact page, FAQ, privacy policy, Organization schema |
| Phone | +1 868 326 9414 | Footer, contact page, Organization schema |
| Meetings | In person or online | `site.contact.meetings` |
| Mission statement | In his own words, on the About page | About bio, paragraph 2 |

Two things I would change about those details rather than just carrying them over:

1. **The email is a Hotmail address.** On a site asking businesses to hand over
   their books and bank access, a free webmail address is the single cheapest
   trust signal to lose. Move to an address on the practice domain before launch.
2. **The existing site leads with investment management, retirement planning and
   wealth building.** That is a much heavier regulatory posture than the brief's
   "planning support and referral" wording. See question 15 — it is now the most
   important open question on this list, not the fifteenth.

---

## Question 0 — which country is this practice in?

The brief, and your answer when I asked, set the market as the **United States**
with **USD** pricing and US English. The phone number on the existing site,
**+1 868**, is **Trinidad and Tobago**.

These cannot both be right, and the answer changes real things:

- **Currency.** The brief's own rule says non-US markets show local currency only, never USD, with a struck-through standard price and a link to a country pricing page. Right now the site shows $399 and $99 in USD throughout.
- **Spelling.** Trinidad and Tobago uses British spelling. I converted the copy to US forms, and `npm run check` now fails on British ones. One line in that script reverses it.
- **Sales tax.** The bookkeeping page says "sales tax". In Trinidad and Tobago it is VAT.
- **Legal pages.** The privacy policy is drafted around US state privacy laws (California, Colorado, Connecticut, Virginia). If the practice is in Trinidad and Tobago, it is the Data Protection Act that applies, and that section needs rewriting rather than editing.
- **Schema.** `ProfessionalService.areaServed` says United States.

Nothing is broken, and switching is a small job: `site.market`, `site.currency`,
`site.currencySymbol` and `site.links.countryPricing`, plus the privacy policy
section and the spelling rule. But it needs to happen before launch, not after.
I have left the US settings in place because that is what you chose, and marked
the address fields as unresolved rather than asserting a US office that may not
exist.

If the answer is "clients in the US, practice in Trinidad and Tobago", that is a
third case and the About page already has the sentence for it (question 14) —
it just needs the two locations filled in.

---

## What I decided for you (and why)

| Decision | What I chose | Why, and how to change it |
| --- | --- | --- |
| Brand name | **Navin Sookhan & Co.** | You picked it from the options. One string: `site.brand`. |
| Build | **Next.js 15 (App Router) + Tailwind CSS 3.4**, exported as a fully static site | `output: 'export'` writes plain HTML to `./out`. No Node server needed in production; it deploys to Netlify, Cloudflare Pages, S3, nginx or GitHub Pages. You get real per-page URLs for SEO without running infrastructure. |
| Market and currency | United States, USD, US English | As chosen. Because the market is the US, the country-pricing rule from the brief (local currency only, struck-through standard price, link to `/uk/pricing` and similar) does **not** apply, and no non-USD prices appear anywhere. `site.market`, `site.currency`, `site.links.countryPricing` are the switches if this changes. |
| Spelling | US English, enforced | `npm run check` fails if British forms appear. Note that the source copy was drafted with "categorise"; I converted it, so "categorized", "personalized", "authorized", "license", "aging". |
| Brand colour | Deep navy `#103C69` with a blue accent `#1B5FBF` | No brand colour was supplied. Both hold WCAG 2.1 AA contrast on white at every size used (accent on white is 6.1:1; navy is 11.4:1). Change the `brand` and `accent` scales in `tailwind.config.js` and everything follows. |
| Typography | System font stack, no web font | A web font costs 2–4 network round trips before text paints. The brief asked for under two seconds on a mid-range phone, so I spent that budget elsewhere. If you want a web font, Inter or Source Sans via `next/font` is the cheapest option. |
| Imagery | Abstract inline SVG, no photography | The brief ruled out stock clichés. Every hero has a visual; each is a few hundred bytes, needs no network request, and is sharp at any density. Real photography can replace any of them. |
| Logo | Placeholder abstract mark in `components/Logo.js` | No logo was supplied. It is deliberately simple so it does not get mistaken for the final mark. |
| Testimonials | Three **sample** quotes, each tagged "Sample", under a replace-before-launch banner | You asked for static content so the section renders at the right length. The quotes are written to a realistic 25–45 words, but they are not real clients and every card says so on its face. Replace with approved quotes and set `isSample: false` in `content/pages.js`, which removes the tags and the banner. Never ship them untagged. |
| Trust strip figures | 20+ years · 4 services · 1 ledger | Client and country counts were never supplied and I will not invent them on a finance site, so the strip uses three facts that are true today. Swap in real client figures when they exist. |
| Founder section | Added to the home page | Navin's welcome statement, quoted verbatim from his Canva site, with his headshot. The photo slot is marked until the file is saved to `public/brand/navin-sookhan.jpg`. |
| "Cancel anytime" | Removed | It was marked `[CONFIRM]` in the brief and is a commercial commitment, so it is not claimed anywhere. Put it back once the notice period is agreed (`site.pricing.cancelNote`). |
| Copy deck | Generated from code | `docs/copy.md` is produced by `npm run export:copy` from the content modules, so the copy you review and the copy that renders cannot drift. |

---

## Three tagline options

In use: **option 1**. Change `site.tagline` to switch; it appears on the home
hero eyebrow, the About standfirst, the Organization schema and the OG image alt.

1. **One partner for your books, your numbers and your growth.** — closest to your core message; works as a line under the logo.
2. **Your books, closed. Your numbers, explained.** — shorter, more concrete; leads with the monthly deliverable rather than the breadth.
3. **Finance, under one roof.** — four words, fits a letterhead; vaguest of the three, and the weakest on its own.

---

## Blockers — the site cannot launch without these

1. **`SIGN_UP_URL`.** The primary CTA on every page. It must be the **sign-up** link, not a free trial link. A build-time check already fails if a "Sign Up" CTA points at a URL containing "trial". Until it is set, those buttons render inert with a tooltip.
2. **`DEMO_URL`** — the "Book a Demo" secondary CTA on the software and pricing pages.
3. **`CALENDAR_URL`** — the booking embed on the contact page. Currently a marked slot.
4. **Street address, city, region, postal code, country and business hours.** Email and phone are now filled from the existing site. The address appears in the footer on every page, on the contact page, and inside the Organization and ProfessionalService schema, which will not validate as a local business until it is real. See also question 0 — the country is genuinely unresolved.
5. **Real domain** — `site.baseUrl` is `https://[DOMAIN].com`. Every canonical tag, `sitemap.xml` URL and JSON-LD `@id` derives from it.
6. **Form endpoint.** `FORM_ENDPOINT` in `components/ContactForm.js` is `null`. The form validates fully but refuses to submit and says so, rather than silently losing enquiries. Decide where submissions go (a form service, a serverless function, or straight into your CRM) and whether an auto-reply goes out.
7. **Legal entity name** and entity type, state of formation, registration number.
8. **Three legal pages need an attorney.** They are scaffolds, not legal documents. Flagged in detail below.
9. ~~**SookhanBooks logo**~~ — **RESOLVED 10 December 2026.** You supplied the mark and the full lockup. Both sources are committed under `public/brand/src/`, and `scripts/make-brand-assets.py` derives the header lockup, the favicon, the Apple touch icon, the social-card mark and a reversed lockup for dark backgrounds from them. Two things still need your confirmation: (a) the reversed lockup was derived mechanically by knocking the indigo out to white, so replace it if you hold an official reversed version; (b) the files are PNG, so an SVG would render more crisply at large sizes if you have one.
10. **Navin's headshot** at `public/brand/naveen-sukhan.jpg`, plus a confirmed biography (see below).
11. **Flip `site.indexable` to `true`.** The site is currently `noindex, nofollow` on every page, with robots.txt disallowing everything, so nothing here can reach a search index while it still contains placeholders and sample testimonials. This is the last thing to change, after the rest of this list is closed — not the first.
12. ~~**Open Graph image**~~ **Resolved 10 December 2026.** `/og/default.png` exists at 1200×630, generated by `scripts/make-og-image.py` from the brand palette. Drawn rather than AI-generated, because image models render text badly and this card is almost entirely typography. It carries the positioning line rather than a domain, because the domain is still `[DOMAIN]` — regenerate once that is confirmed.

---

## Questions I need answered

### Commercial

1. **Bookkeeping package names and limits.** `$399 per month` is the only confirmed price. I need three package names, their prices, monthly transaction limits, connected-account limits, and which of payables, receivables, payroll journals and sales tax sits in each. The comparison table is built and placeholder-filled; it is purely data entry once you decide.
2. ~~**Is $3.99 per month correct?**~~ **Resolved 10 December 2026: corrected to $399 per month.** The brief said $3.99, which was an order of magnitude below the market for human-delivered bookkeeping. It now reads `$399 per month` everywhere, including the meta descriptions and the schema `priceRange`. Still needed: the prices for packages 2 and 3, which remain placeholders.
3. **Historical clean-up pricing.** I have described it as quoted separately as a one-off. Confirm.
4. **Cancellation and notice.** The brief marked "cancel anytime" as `[CONFIRM]`. I need the notice period for services and the cancellation and refund terms for the software subscription, which bills separately.
5. **"No long-term contract"** appears in the "included in every plan" list, marked. True?
6. **Minimum engagement or onboarding fee?** Nothing on the site mentions one.

### SookhanBooks

7. ~~**The feature list is a placeholder.**~~ **Resolved 10 December 2026.** The invented six-item list is gone. `content/software.js` now carries ten real capability groups read from the platform's own feature registry, with provenance recorded in the file. India-specific surfaces (GST, TDS/TCS, AIS, Tally, Hinglish WhatsApp) were dropped because the site targets the US; the US-specific ones (sales tax and nexus, 1099/W-9) were kept. **What still needs you: see question 21 below** — three strong claims were deliberately held back.
8. **Is SookhanBooks Pro genuinely the only plan?** The page and the schema both state one plan with all Pro features and no "starting from". If there is a second tier anywhere, the page is wrong.
9. ~~**Supported migration sources**~~ **Resolved 10 December 2026:** QuickBooks, Xero, Zoho and Wave, with a dry-run preview and rollback. Now stated on the software page.
10. **What clients actually see when they log in.** The site now presents SookhanBooks as your own product and does not name the platform underneath. That only holds up if the product itself matches: your name and mark in the interface, and ideally your own subdomain. If clients log in to a screen branded as someone else's product, the site is making a promise the software does not keep. Confirm what is actually rebranded before launch.
11. **Service levels.** If the platform goes down, what do you commit to? The disclaimer currently says this is to be settled.

21. **Three claims I deliberately did not publish.** The platform's own
    marketing states **"95%+ auto-match accuracy"**, **"11,000+ US
    institutions"** and **SOC 2 Type II**. All three are strong, saleable
    claims and all three are exactly what your brief told me not to publish
    unverified: *"No unverified claims, statistics, client names or
    certifications."* They are therefore described qualitatively on the site
    ("automatic transaction matching", "US banks and credit cards") with the
    numbers removed. Get each confirmed **in writing for your deployment**,
    then restore them — a named accuracy figure and a SOC 2 badge are worth
    more than the sentences currently standing in for them. Note the SOC 2
    report belongs to the platform operator, not to you, so confirm what you
    are permitted to claim under your own brand.

22. **Is client financial data used to train the AI?** Rendered as
    `[DATA_TRAINING_POLICY]` on the software page. This is one of the first
    questions a careful buyer asks, the answer is the platform operator's to
    give, and guessing it would be worse than leaving it visibly open.

### About Navin

12. **The biography is now part-filled.** Title, 20+ years and the mission statement came from the existing site. Still needed: sectors served, prior roles, formal credentials (exact designation and awarding body), and whether you want the education and coaching side of the practice given equal weight here — the existing site leads with it, this one does not.
13. **Credentials strip** — memberships, licences, certifications, with registration numbers. "Financial Consultant and Educator, 20+ years" is in the first slot; the other two are empty, and nothing goes in until it can be evidenced.
14. **Where the team is based, and where clients are.** The brief asked to state this plainly if clients are foreign and the team is outside the market. I have written the sentence and marked both locations. This also determines what the privacy policy must say about international data transfers, so it is not only a positioning question.

### Investment and wealth planning

15. **Licensing status — now the most important question here.** The existing Canva site offers "Investment Management — grow and protect your wealth", "Retirement Planning" and "Wealth Building Strategies" as headline services. The page I built deliberately does none of that: it offers planning support, makes no personalised securities recommendations, promises no returns, and refers to a licensed adviser. If you are in fact licensed to manage investments, the page is leaving business on the table and should be rewritten around the licence. If you are not, then the existing site's wording is the problem, not this one. Either way the two sites must not contradict each other. This is the highest-risk page on the site. As written, it says you provide planning support only, make no personalised securities recommendations, promise no returns, and refer to a licensed adviser. If you *are* registered, say so with the registration and the page can be rewritten. If you are not, the current wording stands and should not be softened. A build-time check scans for return-promise phrasing across the whole site.
16. **Referral arrangements.** If you receive a fee, commission or anything else for referring clients to a licensed adviser, that has to be disclosed. The FAQ answer has a marked slot for it.

### Operations

17. **Response times.** Email, urgent, and the reporting date are all marked. Publishing a target you cannot hit is worse than publishing none, so these should come from whoever answers.
18. **Second communication channel** — Slack or WhatsApp? It appears on How We Work and the bookkeeping page.
19. **Onboarding duration** — typical time from signed engagement to first closed month.
20. **How quickly a written scope follows a consultation.** Used on the contact, thank-you and FAQ pages.
21. **Transaction volume range you serve.** The bookkeeping page says it fits best between a lower and upper bound, both marked.

### Data and security

22. **The security answer is deliberately thin.** It describes only what I could state without evidence. To say more I need: encryption in transit and at rest, whether multi-factor authentication is enforced, hosting region, backup schedule, whether you sign a data processing agreement, and any certifications (SOC 2, ISO 27001). Claiming any of these without evidence is a misrepresentation risk.
23. **Sub-processors** — every third party that touches client data, and the country each operates in. Needed for the privacy policy.
24. **Retention periods** — for enquiries that do not convert, and for client records after an engagement ends, with the obligation each period relies on.
25. **The two sites offer different things.** The existing Canva site lists ten services: financial planning and advisory, investment management, retirement planning, wealth building, budgeting and financial analysis, business consultancy, entrepreneurial development, customer service excellence, coaching and training, and financial education. This site has four, plus the software, per the brief. Bookkeeping and accounting — the commercial core of this build — do not appear on the existing site at all, and coaching, training and entrepreneurial development do not appear on this one. Decide which is the real offer. If both, the extra services need pages rather than a longer list, and if the Canva site is being retired, it needs a redirect to this one.
26. **Analytics.** Nothing is loaded. If you add any, wire it to the `consent === 'all'` branch of the cookie banner, not to page load.

---

## Flagged for a lawyer

The privacy policy, terms of service and disclaimer are **scaffolds**. They have
the right sections and prompt for the right facts, but they are not legal
documents and each page says so on its face. An attorney qualified in the US,
and in whichever state's law applies, must review all three. Specifically:

- **Limitation of liability** (terms) is left as `[CONFIRM — ATTORNEY TO DRAFT]`. I have not drafted it. Wording that is unenforceable in your state is worse than none, and it has to be consistent with whatever professional indemnity insurance you carry.
- **Governing law and venue** (terms) — state and court, unfilled.
- **State privacy rights** (privacy) — I have named California, Colorado, Connecticut and Virginia and described the usual rights, but the verification process, response times, appeal process and authorised-agent handling all need drafting, and which statutes apply depends on where your visitors and clients are.
- **International data transfers** (privacy) — if any part of delivery happens outside the US, the transfer mechanism and safeguards need stating properly. See question 14.
- **Relationship between your terms and the platform provider's** (terms, disclaimer) — you are supplying software that runs on someone else's platform, under your own name. Which terms govern what, and who carries which obligation, must be settled explicitly rather than left to inference. Presenting the product as yours on the front end raises this, it does not remove it: to the client, you are the provider.
- **Professional services scope and disclaimers** — what you are and are not engaged to do, and how that interacts with the client's own tax filing responsibility.
- **Investment disclaimer** (disclaimer) — the core wording is as supplied in the brief and should not be altered without legal input. The licensing sentence must be made factually correct. See question 15.
- **Cookie consent** — the banner defaults to essential-only and loads nothing without opt-in, which is the privacy-preserving choice. Whether a banner is legally required for your visitor mix, and whether it needs an opt-out link in the footer for state privacy laws, is a question for the attorney.

---

## Things I would push back on

1. **The trust strip has no client numbers in it.** It now reads 20+ years, 4 services, 1 ledger — all true, none of them social proof. A real client count or a named industry list would do more work there. If you give me either, it goes straight in.
2. **Bookkeeping package 2 and 3 prices are still placeholders.** The entry price is now $399 per month, but the comparison table shows [PRICE] for the other two tiers, which makes the "from" framing hard to read. Three real prices would make that page land.
3. **Four services plus a software product is a lot for one practice to claim.** The copy handles it by making the ledger the connecting thread, which is the strongest available argument. But the About page is where a reader decides whether to believe it, and that page currently has no facts in it. It is the highest-leverage thing on this list.
4. **One testimonial you can actually publish** would do more than all three sample cards. The samples are there so the layout can be signed off, not so the site can launch with them. They are tagged for exactly that reason, and the tags must not be quietly deleted without the quotes being replaced.

---

## The 10 December 2026 redesign — what changed and what it rests on

### Decisions you made

| Decision | Chosen | Consequence |
| --- | --- | --- |
| Market | **United States** | Keywords, spelling, currency and compliance content are all US-targeted. India-specific product surfaces dropped. |
| AI positioning | **Lead with the software** | SookhanBooks is now the headline product. The home H1 names it; services follow it rather than preceding it. |
| Investment content from Canva | **Leave it out** | "Investment Management — grow and protect your wealth" is not carried across. Planning *support* stays; investment *management* and all return language do not. |
| Theme | **Light mode only** | The dark hero and dark feature sections built earlier were converted to light. Depth now comes from tint, border and shadow. |
| Layout width | **Full width** | `.wrap` no longer caps at 75rem. Grids gain columns at `xl`/`2xl` so wide monitors show more columns rather than longer lines. |

### The phone number still contradicts the market

You chose the United States. The contact number on the site is **+1 868 326 9414**, which is Trinidad and Tobago. Pricing is USD and the spelling is US English, so everything except the phone number now points one way.

This is not cosmetic. A US small business that sees an unfamiliar country code on a finance site will read it as offshore, and "bookkeeping services near me" — one of the strongest intent clusters in the keyword data — cannot be competed for at all without a US presence. Either add a US number, or decide the practice is openly Caribbean-based serving US clients and say so plainly. **Still open.**

### What the keyword work is, and is not

Every phrase in `content/keywords.js` came from live Google and Bing autocomplete and "People also ask" for the US on 10 December 2026. Those are real queries.

**There are no search volume figures, because none were obtainable:**

- Ahrefs — Free plan, workspace unit limit `0`
- Semrush — every keyword report returned "no API units left"
- KeywordTool — guest access returns keyword text only

Volume numbers could have been invented and would have looked entirely plausible. They are absent on purpose. Treat the ordering in that file as an **intent map, not a traffic forecast**, and revalidate against Search Console once the site is indexed and has ninety days of data. If you want real numbers sooner, a single month of any one of those tools would settle it.

The keyword map is wired into `lib/seo.js`, so it is load-bearing rather than documentation: every page draws its keywords from the map by route, and the per-page keyword arrays that used to sit in `content/pages.js` and `content/services.js` have been deleted so the two cannot drift.

### Client logos, not headshots

Testimonial cards now show a **client logo** slot rather than a photograph. Two reasons: a stock portrait beside an endorsement on a finance site reads as invented, and a real client photograph needs a separate permission from the one covering the quote. A logo is the thing a business can actually hand over.

Until logos arrive the slot shows a monogram from the business name with a visible "Logo" label, so an unfilled slot cannot be mistaken for a real brand mark. **Needed: a logo file per testimonial, plus written permission to use each mark.** The sample quotes themselves still need replacing — that blocker is unchanged.

### What the Canva site contributed

Taken: the palette (`#0E1318` near-black, `#FF9040` orange, now a full ramp in `tailwind.config.js`), the headline voice, the ten-service framing and the "expertise, education, excellence" line.

Not taken: the layout. White text over busy stock photography, unstyled bullet lists and browser-default serif type were the three things most worth fixing, not reproducing. The orange was also too light for body text on white — `ember-700` (#A8450A, 5.9:1) carries text, and the original `#FF9040` is kept for accents where it passes.
