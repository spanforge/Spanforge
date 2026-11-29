# Spanforge

Spanforge is Sriram Advisory’s independent learning, research and advisory hub for AI governance, risk and compliance. The site uses the Next.js App Router and file-based content. Pages, templates, the sitemap and robots metadata are generated at build time.

## Run locally

```sh
npm ci
npm run dev -- --hostname localhost --port 3001
```

Open http://localhost:3001. For a production-mode preview, run `npm run build` followed by `npm start -- --hostname localhost --port 3001`.

## Maintain content

- `content/knowledge.js` holds guide copy, review dates, taxonomy and official references.
- `content/learning.js` holds learning paths, lessons, exercises and references.
- `content/research.js` holds publications and source notes.
- `content/resources.js` holds the HTML and CSV content for practitioner templates.
- `content/site-copy.js` holds service descriptions and policy copy.

Add only reviewed, published entries to these modules. Keep drafts outside the routing registry. Recheck official sources and applicability on material regulatory changes. Record published corrections on the About page and update the affected item’s review or revision date.

## Migration and rollback

Existing guide URLs with equivalent replacements redirect to the new Knowledge library. Retired product, order, documentation and book URLs return 404. Legacy PDFs were removed from the public directory pending source and applicability review.

The pre-migration source archive provides a local rollback. Extract it into an empty directory, then install its locked dependencies and run its build. Restore the project through the previous hosting revision if a production deployment ever needs rollback.
