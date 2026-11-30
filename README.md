# Spanforge

Spanforge is an independent AI governance, risk, and compliance initiative from Sriram Advisory. Its mission is to make AI governance knowledge accessible to professionals and actionable for organisations.

This repository contains the website and its editorial content. The site is in development, and the content is undergoing editorial revision ahead of launch.

## What Spanforge covers

- **Learning** for leaders, governance practitioners, and engineers, with exercises and worked examples.
- **Knowledge** on AI regulation, standards, risk management, and assurance, with references to primary sources.
- **Research** including comparative analysis, regulatory summaries, and practitioner commentary.
- **Practitioner resources** such as registers, checklists, field guides, and completed examples.
- **Advisory** on executive education, governance readiness, and operating model design.

## Repository structure

| Location | Purpose |
| --- | --- |
| [`content/`](content/) | Guides, lessons, research, resource definitions, case studies, and site copy |
| [`app/`](app/) | Next.js pages, download routes, sitemap, and robots metadata |
| [`components/`](components/) and [`styles/`](styles/) | Shared interface, search, and visual design |
| [`lib/site.js`](lib/site.js) | Route registry, navigation, and metadata helpers |
| [`next.config.js`](next.config.js) | Redirects and HTTP headers |

The site uses the Next.js App Router and React. Pages and CSV downloads are generated from repository content. The GitHub Actions build installs the locked dependencies and runs `npm run build`.

## Editorial workflow

1. Develop drafts separately from the content modules that feed the site.
2. Verify substantive claims against primary sources. For regulatory guides, check jurisdiction, applicability, effective dates, and transition rules.
3. Label illustrative cases and state the scope and limitations of guidance and research. Confirm that templates and completed examples agree.
4. Review content and accessibility before adding approved material to the site. Check links, downloads, and any redirects affected by the change.
5. Update the review or revision date when making substantive changes. Record published corrections in the site’s corrections log.

See [LICENSE](LICENSE) for the repository licence.

See the [website handover](docs/website-v2.md) for the design system and template catalogue, and the [final improvements and verification matrix](docs/final-improvements.md) for the current publication workflow and release checks.
