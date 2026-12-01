# Spanforge — Style Guide

The canonical reference for how the Spanforge website looks and behaves. It documents what is implemented in
[styles/globals.css](styles/globals.css) and the components in [components/](components/). If the two ever disagree,
fix one of them in the same change.

Design direction comes from the *Website Excellence & Design System Specification v2.0*: a restrained, editorial
knowledge institution, not a software product. No gradients, glass effects, decorative animation or stock AI imagery.

---

## 1. Brand

| Element | Value |
|---|---|
| Name | **Spanforge** (one word, capital S only) |
| Tagline | **Understand. Govern. Assure.** |
| Descriptor | AI Governance, Risk & Compliance |
| Parent | An initiative of Sriram Advisory |
| Mark | Bridge/forge line mark (`Brand` in [app/layout.js](app/layout.js), [app/icon.svg](app/icon.svg)) |

- The tagline appears **once** in the header (under the wordmark, ≥1280px) and **once** in the footer. Don't repeat it
  in page content.
- Social image: [app/opengraph-image.js](app/opengraph-image.js). Touch icon: [app/apple-icon.js](app/apple-icon.js).

## 2. Naming

Each destination has exactly one name, used in page titles, breadcrumbs, sidebars and home-page cards. The primary
navigation uses the short pillar label.

| Nav label | Page / centre title | Route |
|---|---|---|
| Learn | Governance Academy | `/learn` |
| Knowledge | Knowledge Library | `/knowledge` |
| — | Regulatory Observatory | `/knowledge/regulations` |
| — | Framework Intelligence | `/knowledge/standards` |
| — | AI Risk Repository | `/knowledge/risks` |
| — | Industry Playbooks | `/knowledge/industries` |
| — | Topics & Sectors | `/knowledge/topics` |
| Research | Research Centre | `/research` |
| Resources | Practitioner Toolkit | `/resources` |
| Advisory | Advisory Centre | `/advisory` |

Titles live in `sections` in [lib/site.js](lib/site.js) and `categories` in [content/knowledge.js](content/knowledge.js).
Use title case for centre names and sentence case for everything else ("Request a correction", "Saved items").

## 3. Colour tokens

| Token | Value | Use |
|---|---|---|
| `--midnight` | `#101e30` | Header, footer, CTA band, headings |
| `--midnight-2` / `-3` | `#18293f` / `#24384f` | Hover surfaces on dark |
| `--teal` | `#176b68` | Links, primary buttons, accents, focus ring |
| `--teal-strong` | `#0d5350` | Hover / pressed |
| `--teal-soft` / `--teal-tint` | `#eaf4f2` / `#f3f8f7` | Selected and hover backgrounds |
| `--teal-light` | `#92d2c8` | Accent on dark (mark, active nav bar) |
| `--focus-glow` | teal at 20% | Focus halo around inputs |
| `--brass` | `#8a5d17` | Labels and highlights: eyebrows, card/type labels, step numbers (5.7:1 on white, 5.3:1 on ivory) |
| `--brass-soft` | `#f6eedf` | Background behind brass icons |
| `--brass-light` | `#d8b878` | Labels on midnight (8.9:1) |
| `--highlight` | `#fbe9a6` | Search-term highlighting |
| `--ivory` / `--ivory-2` | `#f7f6f2` / `#efede6` | Editorial bands, fact boxes, table headers |
| `--white` | `#fff` | Reading surface, cards |
| `--slate` / `--slate-2` | `#536273` / `#6b7886` | Secondary text / icons |
| `--border` / `--border-soft` / `--border-strong` | `#d4d8dc` / `#e6e8eb` / `#7d8a98` | Card edges / dividers / inputs |
| `--on-dark` / `--on-dark-muted` / `--on-dark-rule` | `#fff` / `#c3cdd8` / `#2f425a` | Text and rules on midnight |
| `--amber` / `--amber-soft` / `--amber-line` | | Editorial-preview and warning notices only |

**Colour roles.** Teal means *interactive*: links, buttons, focus, selected states. Brass means *label or highlight*
and is never used on something clickable. Midnight carries structure (header, footer, headings); ivory and white are
surfaces. Keep brass sparing — if a screen has more brass than teal, something is wrong.

**Never hard-code hex values in CSS or components.** Add a token first. (The OG/apple image generators are the only
exception, because they render outside the stylesheet.)

## 4. Typography

| Role | Font | Size |
|---|---|---|
| Headings | Source Serif 4 (`--serif`), weight 650 | H1 2.75rem (2rem mobile), H2 2rem, H3 1.375rem |
| Home H1 | Source Serif 4 | `clamp(2.25rem, 4.6vw, 3.5rem)` |
| Body / UI | Inter (`--sans`) | 1rem, line-height 1.65 |
| Article body | Inter | 1.125rem, line-height 1.7, max width `--measure` (760px) |
| Intro / standfirst | Inter | 1.1875rem, `--slate` |
| Metadata | Inter | `--text-sm` (0.875rem), `--slate` |
| Eyebrow / labels | Inter 700, uppercase, `.09em` tracking | 0.75–0.8125rem |

Fonts are self-hosted in [app/fonts/](app/fonts/) via `next/font/local`.

## 5. Spacing, shape, depth

- Spacing scale: `--s1`…`--s9` = 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 px. Use tokens; no ad-hoc values.
- Utilities: `.mt-3`, `.mt-5`, `.mt-7`.
- Radius: `--radius-sm` 4px (badges), `--radius` 6px (buttons, inputs), `--radius-lg` 8px (cards, panels).
  Chips are fully rounded.
- Shadows: `--shadow-sm` (resting search field), `--shadow` (card hover, role panel). Nothing heavier.
- Motion: 160ms colour/border/transform transitions only (`--ease`). Cards lift 2px on hover. All motion is disabled
  under `prefers-reduced-motion`.

## 6. Layout

| | Value |
|---|---|
| Shell | `--shell` 1440px, gutters 32 / 24 / 16px |
| Header | Sticky, one row, `--header-h` 4.25rem (3.75rem mobile) |
| Article grid | 224px section nav · reading column ≤760px · 224px "On this page" |
| Breakpoints | 1280 (left nav collapses), 1024 (primary nav → menu, grids → 2 col), 768 (single column, disclosures), 480 |

Pages must reflow at 320px with no horizontal scroll. Wide tables scroll inside a labelled `.table-scroll` region; the
hand-built tables add `.stack-table` and `data-label` on cells so they stack into cards below 768px.

## 7. Components

| Component | Where | Notes |
|---|---|---|
| Header search, saved link | [components/PrimaryNav.jsx](components/PrimaryNav.jsx) | `/` or Ctrl/⌘+K opens search |
| Mobile menu | [components/MobileNav.jsx](components/MobileNav.jsx) | Button with `aria-expanded`, focus trap, Escape closes, closes on navigation |
| Buttons | `.button`, `.secondary`, `.ghost`, `.small`, `.on-dark`, `.outline-dark` | Min height 2.75rem (2.25rem small) |
| Text link with arrow | `.text-link` + `<Icon name="arrow" />` | For "see more" links |
| Card | `Card` in [components/Editorial.jsx](components/Editorial.jsx) | Whole card is the link; label, title, summary, arrow footer |
| Centre card | `.centre-card` (home) | Shows a live item count |
| Chips | `.chip` (link/button), `.chip.static` | Topics, popular searches, filters |
| Badge | `.badge`, `.badge.neutral` | Content type in results |
| Empty state | `EmptyState` | Every list must render one when empty |
| Facts box | `Facts` | Labelled metadata (jurisdiction, status…) + topic chips |
| Article shell | `ArticleShell` | Breadcrumb, eyebrow, title, meta, toolbar, preview banner, related grid, correction note |
| On this page | [components/Toc.jsx](components/Toc.jsx) | Highlights the section in view |
| Progress / curriculum | [components/LocalTools.jsx](components/LocalTools.jsx) | Stored in the browser only |
| Downloads | `.download-list` | Show format and size in KB |
| Icons | [components/Icons.jsx](components/Icons.jsx) | 24px grid, 1.8 stroke, always `aria-hidden` |

Use `next/link` for every internal link so navigation stays client-side.

## 8. Links

- Underline links **inside prose** only. Navigation lists (sidebars, TOC, breadcrumbs, footer, cards) are not
  underlined; they show hover and active states through colour, weight or the left bar.
- Link colour is `--teal`; hover thickens the underline and darkens to `--teal-strong`.

## 9. Accessibility

- Visible focus ring on every control: 3px `--focus` (light) / `--focus-dark` (on midnight).
- Skip link first in `<body>`; `#main-content` is focusable.
- One `<h1>` per page; headings in order. The build ([scripts/check-output.mjs](scripts/check-output.mjs)) also fails
  on duplicate IDs and broken internal links.
- Disclosures use `<details>`; toggles use real `<button>`s with `aria-expanded` / `aria-pressed`.
- Contrast ≥ 4.5:1 for text. Don't convey state by colour alone.
- Browser tests run axe (WCAG 2.2 AA) on every template: `npm run test:browser`.

## 10. Content voice in the UI

- Plain, specific and honest. Never fabricate counts, reviewers, testimonials or dates.
- Empty sections say what's happening ("going through editorial review"), never "coming soon!".
- Educational material is not legal advice; link the disclaimer where guidance could be read as advice.
