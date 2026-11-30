# Final improvements QA

**Date:** 29 November 2026  
**Environment:** Windows, Node.js 24.16.0, Next.js 16.4.6, protected editorial production-mode build at http://localhost:3001.

## Functional, template and accessibility evidence

- Playwright 1.64 with axe-core 4.13 ran **57 checks with zero failures, skips or flakes**. All 15 template routes were checked at 1440, 768 and 320 CSS pixels. Checks also covered search, combined facets and shareable URLs, keyboard navigation, reading and print, bookmarks, lesson progress and reset, file downloads, an unauthorised host, and retired routes.
- The synthetic Markdown incident passed classification into the Risk Repository, citation and backlink navigation using a reference-style link, and a cross-reference to a second article. The synthetic content exists only in the local development test context.
- Six unit tests passed. Cases included missing and mismatched approvals, lifecycle visibility, duplicate identities and routes, controlled vocabularies, source and date errors, unresolved citations, ranking and all seven facets.
- The editorial build checked 50 HTML pages, all emitted anchors and 15 CSV files. The public-mode build checked 13 HTML pages and zero knowledge downloads while the approval ledger is empty. HTTP checks confirmed withheld sample pages, files and synthetic routes, search and sitemap exclusion, metadata and CSP. The hosted-preview access configuration was exercised on loopback with an ephemeral password.
- The [six screenshots](final-qa/screenshots/) include the homepage and a guide at desktop, tablet and 320 px mobile. Capture ran with reduced motion. The pages reflowed at 640 and 320 CSS px, the widths used to approximate 200% and 400% zoom from a 1280 px starting viewport.
- Manual screen-reader and native Safari verification remain open. The automated and keyboard checks provide accessibility evidence without establishing full WCAG 2.2 AA conformance.

Run `npm test`, `npm run test:public`, `npm run preview:build`, `npm run test:browser`, and `npm run qa:screenshots` with the editorial preview running for screenshot capture. Full Playwright reports are generated at `test-results/browser.json` and `playwright-report/index.html`. The test runner uses ports 3001 and 3002. The public and hosted-access checks use 3003 and 3004.

## Lighthouse and transfer estimates

Lighthouse 13.6.0 used Chrome on Windows, 412 × 823 mobile emulation, simulated 150 ms RTT and 1,638 kbps throughput, and a 4× CPU slowdown.

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Homepage | 100 | 100 | 100 | 66 | 0.77 s | 0 | 91 ms |
| EU AI Act guide | 100 | 100 | 100 | 66 | 0.77 s | 0 | 77 ms |
| Practitioner course | 100 | 100 | 100 | 66 | 0.77 s | 0 | 86 ms |
| Search for oversight | 98 | 100 | 100 | 66 | 0.92 s | 0.091 | 89 ms |

The protected preview uses noindex, which fails the crawlability audit. The indexable SEO target is pending approval. LCP, CLS and TBT are lab measurements. Field INP and real-user percentile targets remain unmeasured. Hosted Vercel cache and performance are also unverified.

The editorial homepage HTML was approximately 4.6 KB gzipped and search HTML approximately 18 KB gzipped, including serialized discovery data. Referenced startup JS was approximately 179–182 KB gzipped across home, search and the guide. These are on-disk gzip estimates before any browser cache, excluding fonts and optional route prefetches. The existing local variable fonts remain preloaded.

To reproduce a page audit, run `npx --yes lighthouse@13.6.0 http://localhost:3001/ --config-path=lighthouse.config.cjs --chrome-flags="--headless=new" --output=json --output-path=test-results/lighthouse-home.json`. Repeat for the other three URLs in this table.

## Synthetic search scalability

The benchmark uses the same search engine as the browser. Node 24 measured JSON parse plus preparation, retained heap after GC, and query timing with combined filters over 180 runs per size. The small table records one run. It excludes HTTP transfer and browser hydration.

| Synthetic documents | Index JSON | Gzip | Parse and prepare | Retained heap increase | Median query | P95 query |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 100 | 253 KB | 44 KB | 2.19 ms | 0.27 MB | 0.29 ms | 0.59 ms |
| 500 | 1,339 KB | 221 KB | 9.29 ms | 1.34 MB | 2.68 ms | 4.15 ms |
| 1,000 | 2,696 KB | 442 KB | 27.59 ms | 2.70 MB | 3.82 ms | 9.05 ms |

Search normalises the corpus once per index. Query latency is within a reasonable local budget in this benchmark. Delivery size is the likely bottleneck for a larger real corpus. Reassess transfer on the hosted preview when the content grows. Reproduce with `npm run test:search`.

## Security and outstanding release gates

The full npm audit reported **zero known vulnerabilities** on 29 November 2026. The build excludes unapproved assets and synthetic content from public routes, search and sitemap. The localhost preview binds to loopback and tests rejected an arbitrary Host header. Hosted preview mode rejected anonymous requests in the local simulation and set no-store for authorised requests.

A protected Vercel preview was unavailable because Vercel project access was not connected. Production deployment, owner approval, physical Safari and assistive-technology acceptance, indexable SEO and field performance remain pending.
