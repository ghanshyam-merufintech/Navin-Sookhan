# Sitemap — Navin Sookhan & Co.

18 pages. All static, all at trailing-slash URLs. The thank-you page is `noindex` and excluded from `sitemap.xml` and `robots.txt`.

```
/                                                  Home
/services/                                         Services (overview)
├── /services/bookkeeping/                         Bookkeeping
├── /services/accounting-and-management-reports/   Accounting and monthly management reports
├── /services/financial-advisory/                  Financial advisory
└── /services/investment-and-wealth-planning/      Investment and wealth planning
/accounting-software/                              Accounting Software (HelloBooks.ai)
/pricing/                                          Pricing
/about/                                            About Navin
/how-we-work/                                      How We Work
/faq/                                              FAQ
/contact/                                          Contact / Book a consultation
└── /contact/thank-you/                            Thank you (noindex)
/privacy-policy/                                   Privacy Policy
/terms-of-service/                                 Terms of Service
/disclaimer/                                       Disclaimer
/404                                               Not found (noindex)
/sitemap.xml                                       Generated
/robots.txt                                        Generated
```

## Navigation placement

| Page | Header | Services dropdown | Footer | Sticky mobile bar |
| --- | --- | --- | --- | --- |
| Home | logo | — | logo | — |
| Services | yes | "All services" | — | — |
| Bookkeeping | — | yes | Services | — |
| Accounting and management reports | — | yes | Services | — |
| Financial advisory | — | yes | Services | — |
| Investment and wealth planning | — | yes | Services | — |
| Accounting Software | yes | — | Services | — |
| Pricing | yes | — | Practice | — |
| About | yes | — | Practice | — |
| How We Work | mobile menu | — | Practice | — |
| FAQ | yes | — | Practice | — |
| Contact | button | — | Practice | "Book a Consultation" |
| Sign Up (external) | button | — | — | "Sign Up" |
| Privacy / Terms / Disclaimer | — | — | Legal | — |

## Internal linking

Each service page links to two sibling services plus the software page. The
software page links back to bookkeeping, management reports and How We Work.
Pricing links to the software page; the FAQ links to How We Work, Pricing,
Services and the software page. Every page ends with the same CTA section, and
the 404 page lists the full navigation.

## Crawl priorities (sitemap.xml)

| Priority | Pages |
| --- | --- |
| 1.0 | Home |
| 0.9 | Services overview, four service pages, Accounting Software, Pricing |
| 0.8 | Contact |
| 0.7 | About, How We Work, FAQ |
| 0.3 | Privacy Policy, Terms of Service, Disclaimer |
| excluded | Thank you, 404 |
