# Website v2 handover

The [final improvements handover](final-improvements.md) records the current approval gate, protected preview and validation workflow. This v2 handover describes the preceding baseline.

## Design system

The palette uses midnight #101E30 for navigation and headings, teal #176B68 for links and actions, ivory #F7F6F2 for editorial bands, white #FFFFFF for reading, slate #536273 for secondary text, and border #D4D8DC for rules. Focus is teal on light surfaces and pale teal on midnight. The tokens live in [globals.css](../styles/globals.css). Locally hosted Latin variable WOFF2 subsets of Inter and Source Serif 4 use font-display swap. Their OFL licences are in [public/fonts](../public/fonts/).

Desktop, tablet, and mobile gutters are 32, 24, and 16 px. Article side navigation collapses below 1200 px and contents becomes a disclosure below 768 px. Print mode keeps the article, tables, and references. The masthead and footer use the text wordmark.

## Template and component catalogue

| Template | Implementation or example |
| --- | --- |
| Knowledge centre | /knowledge, with registry facets, ranked results, and empty states |
| Regulatory guide | /knowledge/regulations/eu-ai-act, with applicability, dates, obligations, citations, and sources |
| Standard guide | /knowledge/standards/iso-42001, with edition and licensed-source boundaries |
| Framework guide | /knowledge/standards/nist-ai-rmf, with purpose, functions, application, and limitations |
| Comparison | /research/governance-evidence-across-frameworks, with compared editions and limitations |
| Jurisdiction profile | Markdown contract and development fixture at /template-preview/jurisdiction-profile |
| Course landing | /learn/ai-governance-practitioner, with outcomes, curriculum, and optional progress |
| Lesson | /learn/ai-governance-practitioner/inventory, with objective, reading, exercise, model answer, and navigation |
| Research paper | Article shell and Markdown contract for abstract, question, method, findings, and limitations |
| Risk profile | Markdown contract and development fixture at /template-preview/risk-profile |
| Incident case | Markdown contract and development fixture at /template-preview/incident-case |
| Industry playbook | Markdown contract and development fixture at /template-preview/industry-playbook |
| Practitioner resource | /resources/ai-inventory, with a field guide, example, and file metadata |
| Advisory service | Service entries and sample deliverable at /advisory |
| Glossary | /knowledge/glossary, with linked definitions and sources |

[Editorial.jsx](../components/Editorial.jsx) supplies breadcrumbs, metadata, the article shell, contents and source links. [KnowledgeIndex.jsx](../components/KnowledgeIndex.jsx) handles discovery and pagination. [LocalTools.jsx](../components/LocalTools.jsx) handles reading mode, bookmarks and completion. [MarkdownArticle.jsx](../components/MarkdownArticle.jsx) renders trusted Markdown. [templates.js](../lib/templates.js) declares the required article headings. Fixtures are available only in development.

## Routes and migration

- Seven primary destinations remain. Search and Saved items are utility pages. The footer links to Editorial Standards and Corrections.
- The six populated centres use /knowledge/regulations, /learn, /knowledge/standards, /research, /resources, and /advisory. /knowledge/frameworks redirects to the existing standards catalogue. /knowledge/topics and /knowledge/glossary remain available.
- Risk and industry centres appear when the registry contains published articles in their respective categories. Fixtures and unpopulated centres are absent from the production output, sitemap and search.
- /resources/guides redirects to /knowledge. Its six migrated guide slugs are eu-ai-act, gdpr, hipaa, iso-42001, nist-ai-rmf, and soc-2. /standards redirects to /knowledge/standards. /blog/six-questions redirects to the revised article. Retired product, SDK, ordering, and obsolete download paths return 404.
- Existing lessons, guides, research, resources, and policy content remain in the JS modules. The existing content URLs and 15 CSV files are retained. [The baseline inventory](../content/baseline.js) identifies the carried-forward entries. The preview labels their material introductory. See the separate [content remediation backlog](content-remediation.md).
- The Git index already contains lib/site.js. The ignore rule explicitly allows that file while retaining the Prisma-generated ignore path.

## Authoring and publication

Place a Markdown file and a JSON sidecar with the same stem in `content/articles/`. Use the exact required level-two headings in [templates.js](../lib/templates.js) and the existing route structure, for example /knowledge/regulations/guide-slug. The renderer skips embedded HTML.

| Fields | Purpose |
| --- | --- |
| id, slug, route, template | Stable identity, canonical path, and a supported template |
| title, summary, language, version | Display and index metadata |
| status | draft, reviewed, published, or archived |
| authors, reviewers, reviewEvidence | Attributable author, real reviewers when applicable, and the review record |
| publishedAt, reviewedAt, updatedAt, nextReviewAt | ISO dates. Use actual editorial dates. |
| jurisdictions, industries, topics, frameworks, audiences, difficulty | Optional search facets |
| relatedIds | Stable IDs of published material |
| sources | Records with id, title, publisher, and HTTPS url. Optional edition, locator, and accessedAt. |
| changes | Records with date, version, and summary |
| instrument, legalStatus, applicability, effectiveDates, edition | Regulatory metadata. Standards and frameworks also use edition. |
| files | Resource attachment records with name and label. Store approved CSV, PDF, and XLSX files in content/files. File sizes and MIME types are derived. |

Link inline citations to `#cite-<source-id>` and include the passage locator in its label. References link back to the citation. Use unique headings and reserve the anchors references, related, and version-history for the shared panels.

For future lessons, edit [content/learning.js](../content/learning.js). The optional sixth tuple element holds publication metadata. A lesson enters its curriculum and search after both it and its course are published. Draft and reviewed entries stay outside the public registry. Keep archived records in source and redirect only when there is an equivalent replacement.

Verify sources, applicability, accessibility and attribution, record the review, then set the status to published after approval. The build validates the registry and rendered output. Update the substantive revision and correction history as needed.

## Preview, deployment and rollback

1. Use Node.js 20.9 or newer. Install the locked dependencies with `npm ci` and run `npm run build`.
2. Run `npm start -- --hostname localhost --port 3001` for a production-mode local preview. Use the existing Next.js Vercel configuration for a hosted preview. Noindex controls search indexing and does not restrict access.
3. Complete content review and acceptance on an owner-approved Vercel preview. Set `SPANFORGE_PUBLISH_APPROVED=1` in the approved production environment to enable indexing there.
4. Roll back a hosted release by restoring the previous approved deployment. For local source recovery, extract the pre-v2 archive into a separate directory and build with its lockfile.

See the [route inventory](website-v2-routes.md), [QA results](website-v2-qa.md), and [screenshots](website-v2/screenshots/).
