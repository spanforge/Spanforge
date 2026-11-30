# Website v2 verification

**Date:** 29 November 2026  
**Build:** Next.js 16.4.6 production build with Node.js 24.16.0 on Windows  
**Preview:** http://localhost:3001  
**Scope:** Local preview and development fixtures. No hosted deployment was made.

## Build, content, and downloads

- The production build and [postbuild gate](../scripts/check-output.mjs) passed. The gate checked 50 rendered HTML pages, unique page IDs, internal links and anchors, redirect destinations, and 15 nonempty download artifacts.
- HTTP verification covered 68 static routes, including byte-for-byte comparison of all 15 CSV responses with the build artifacts. It also checked MIME types, attachment headers, redirects, representative retired 404s, and the preview noindex header.
- Temporary draft and reviewed-but-unpublished entries were absent from the prerender manifest and generated HTML and downloads. Four development-only templates rendered on the development server. Their paths returned 404 in the production build.
- [Route and redirect inventory](website-v2-routes.md)

## Browser and accessibility

- Chrome 158.0.8127.37 with Playwright 1.64 and axe-core 4.13.0 passed automated WCAG-tagged scans on ten representative routes.
- Chrome checks covered 320, 375, 768, 1024 and 1440 px reflow, a long title at 320 px, a 200% CSS zoom sample, reduced-motion mode, keyboard focus and the skip link, mobile menu dismissal, contents navigation, and citation backlinks.
- Functional checks covered ranked and shareable search, combined facets, empty states, mobile filters, disabled storage, bookmark and progress persistence, course reset, print visibility and reading without JavaScript.
- Edge 158.0.4370.45, Firefox 157.0 and Playwright WebKit 27.2 passed a five-route mobile smoke check. Firefox needed to run outside the command sandbox because its tab subprocess could not start inside it. WebKit on Windows is a compatibility check. Native Safari and a manual screen-reader session still need acceptance testing.
- Testing exposed and corrected horizontal spill from long citation links, exact-title search ranking ties, and font-related mobile layout shift.
- [Desktop, tablet, and mobile screenshots](website-v2/screenshots/)

## Lighthouse mobile lab results

Lighthouse 13.6.0 used Chrome on Windows with the 412 × 823 mobile emulation, simulated 150 ms RTT and 1,638 kbps throughput, and 4× CPU slowdown. These are local lab results.

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| / | 99 | 100 | 100 | 66 | 0.81 s | 0.000 | 93 ms |
| /knowledge/regulations/eu-ai-act | 98 | 100 | 100 | 66 | 0.79 s | 0.000 | 153 ms |
| /learn/ai-governance-practitioner | 99 | 100 | 100 | 66 | 0.77 s | 0.000 | 107 ms |
| /search?q=oversight | 97 | 100 | 100 | 66 | 0.93 s | 0.091 | 117 ms |

The preview deliberately returns noindex, which fails Lighthouse’s crawlability check. Verify indexable SEO on the approved production configuration. Total Blocking Time is a laboratory proxy. Field INP, LCP and CLS at the 75th percentile are unmeasured. Automated scores do not establish WCAG conformance.

## Dependency and security review

The baseline used unsupported Next.js 14.2.35. The baseline npm production audit reported one critical and three high affected packages. The lockfile was upgraded to Next.js 16.4.6 and React 19.3.1. The post-upgrade production audit reported zero advisories. See the [Next.js support policy](https://nextjs.org/support-policy). The build uses repository Markdown with raw HTML disabled, local fonts and browser storage. Pages have preview noindex, CSP, referrer, frame and permissions controls. No application secrets or analytics are required.

## Rollback and outstanding acceptance

- The local rollback archive is `%TEMP%/spanforge-v2-baseline-1dbb8415-d177-40f3-8175-30f0b417fbbc.tar.gz`. Sample extraction recovered the prior homepage, registry and lockfile. SHA-256 is `3CDDC8CCBC94A116B8441B90B535C989E09D00AA434411EF33AD3711B59B549E`.
- The Git index confirmed that lib/site.js was tracked. A dedicated branch was unavailable because Git was absent from the command environment and Git metadata was read-only.
- Before launch, complete the separate [content remediation and approval](content-remediation.md), Vercel preview checks, native Safari and screen-reader testing, and production SEO verification. Collect field performance data when available.
