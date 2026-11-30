# Content authoring and publication

Create a paired Markdown and JSON draft with `node scripts/new-content.mjs <template> <slug> "Title"`. For a lesson, add the parent course slug. The starter command covers knowledge centres, regulatory guides, standard guides, framework guides, comparisons, jurisdiction profiles, course landings, lessons, research papers, risk profiles, incident cases, industry playbooks, practitioner resources, advisory services and glossary articles. An additional topic-guide starter supports the existing Topics catalogue.

Keep the files in content/articles. To preview them on a loopback-only development server run `node scripts/preview.mjs dev 3002` and open the route stored in the sidecar. A private preview can display drafts and items under review. Its index and bookmarks are separate from a public release.

## Lifecycle

1. **Draft** means a working copy with no publication eligibility. Migration provenance in content/baseline.js is a separate record.
2. **Under review** means an editor is checking the sources, claims, accessibility and scope. Use status `under-review`.
3. **Approved** requires a real reviewer and a version-bound entry in [the editorial ledger](../content/editorial-decisions.json). Record the decision date and a traceable evidence reference. Use an internal record ID, without confidential details or credentials.
4. **Published** means the approved version is ready to appear in the public route, index and sitemap. Set the status explicitly. The build rejects missing approval, incomplete metadata and invalid references.
5. **Archived** means the item is retained for editorial history. Keep its approval record. The public site and editorial preview exclude it. Map a legacy URL only when the replacement is genuinely equivalent.

An approval record contains `id`, `contentId`, `version`, `reviewer`, `approvedAt` and `evidence`. The item holds `approvalId`, and its reviewer list must contain the named approver. Use a new version and approval for changes to substantive claims, dates, guidance or downloadable files. The initial production ledger is empty. The synthetic test records in tests/fixtures are for local development tests.

## Metadata and taxonomy

| Field | Requirement |
| --- | --- |
| id, slug, route, template | Unique stable ID, URL-safe slug, and canonical route matching the content type |
| title, summary, language, version | Required for a release. The version uses numeric dot-separated parts. |
| status, approvalId, authors, reviewers | Explicit lifecycle and attributable author, reviewer and decision |
| reviewedAt, publishedAt, updatedAt | Real ISO dates in chronological order. The approval falls between review and publication. |
| nextReviewAt | Optional real date on or after review |
| topics | One or more controlled values |
| jurisdictions, industries, frameworks, audiences, difficulty | Controlled facets where relevant. See [taxonomy.js](../lib/taxonomy.js). Document type is derived from the template. |
| keywords | Optional search terms. Use authentic synonyms and abbreviations. |
| relatedIds | Unique IDs of released assets. Empty is allowed for a new topic with no useful links. |
| sources | Unique ID, title, publisher, HTTPS URL, passage locator, access date and primary or secondary kind. At least one primary source is required. |
| changes | Chronological version history ending at the current version and updatedAt. |
| instrument, legalStatus, applicability, effectiveDates | Required for regulatory guides and jurisdiction profiles. Effective-date entries use date, scope and sourceId. |
| edition | Required for regulatory, standard and framework guides |
| lessonIds, courseId, prerequisites, outcome, duration | Course and lesson linkage and course details |
| industry, incident date, files | Use industries for industry playbooks, incidentDate for incidents, and a file list for practitioner resources. |

A build failure names the affected asset and the missing or invalid field. Retain stable heading wording on published articles unless a changed heading warrants updating its cross-references.

## Markdown, references and attachments

- Use the level-two headings produced by the starter. Heading IDs come from the syntax tree and work with formatted text, lists and reference-style links.
- Use `[Publisher · Article 26](#cite-source-id)` for an inline citation. Put its locator in the label and in the source record. Every source on a published Markdown article must be cited.
- Use standard Markdown tables, with a heading row. Use a preceding paragraph to describe the comparison. The renderer gives wide tables a keyboard-scrollable region.
- For a simple diagram, use a fenced code block with language `diagram`. The first line becomes its caption. Put the flow on subsequent lines in reading order.
- Use GFM footnotes, standard nested lists and blockquotes beginning with `[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, or `[!WARNING]` for callouts.
- Link related content with stable IDs or canonical paths. An explicit target on another article can use its heading anchor. Review redirected URLs when retiring topics.
- Store files in content/files and list each name and label in the sidecar. The build derives MIME type and size and serves approved CSV, PDF and XLSX as attachments.
- Before updating a regulatory guide, recheck its scope and legal status against the authoritative text. Update affected effective dates and passage locators, record an actual review and open a new version in the ledger.

## Preview and verification

Run `npm test`, `npm run test:public`, `npm run preview:build`, `npm run test:browser`, and `npm run test:search`. Install the Playwright browser before the first browser run with `npx playwright install chromium`. Keep port 3002 free for the local template and publishing fixtures, and ports 3003 and 3004 for the public build and access checks. With the preview running, `npm run qa:screenshots` refreshes the screenshots.

For a Vercel preview, use Deployment Protection and set a strong `SPANFORGE_PREVIEW_PASSWORD` as a preview-only environment variable. Set `SPANFORGE_EDITORIAL_PREVIEW=1` only for a protected editorial Preview build. The application blocks the hosted Preview when the password is absent and uses private, no-store responses for authenticated requests. Never use the editorial build flag in Production. Never set `SPANFORGE_LOCAL_PREVIEW` in a hosted environment.
