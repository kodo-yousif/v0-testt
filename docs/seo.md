# SEO guide

**SEO is an acceptance criterion, not a follow-up ticket.** This is a marketing site — organic search is the point of it. Treat crawlability, semantics, and page-experience signals as part of "done" for every section and every page, at the same priority as the visual result.

Two standing rules:

1. **Account for SEO in every section.** Before you call a section finished — new or edited — walk the per-section checklist below. A section that looks right and reads wrong to a crawler is not finished.
2. **When you find a flaw, fix it.** If you're working in a file (or reading right past one) and spot something on the flaw list, correct it in the same change. Don't open a ticket, don't leave a `TODO`, don't just mention it in your summary. The only exceptions are the "flag, don't silently rewrite" cases at the bottom.

## Per-section checklist

- **Headings are a hierarchy, not a font size.** Exactly one `<h1>` per page and it belongs to the hero section; every other section title is `<h2>`; titles nested inside that section's cards/items are `<h3>`. Never skip a level, never pick a level because of how big it renders (sizing is Tailwind's job), and never style a `<div>`/`<p>`/`<span>` to look like a heading. `SectionHeading` (`@/components/general/section-heading`) already emits `<h2>` — using it is the default correct answer for a body section.
- **Section titles carry the page's keywords.** They must be real text from the content JSON — never text baked into an image, never an icon standing in for a title.
- **Every image has a meaningful, localized `alt`** sourced from the content JSON (the `imageAlt` / `item.imageAlt` key convention). Decorative images take an explicit `alt=""` — an empty alt is a decision, a missing `alt` is a bug. Never emit a filename, a dimension string, or a keyword list as alt text.
- **One LCP image per page gets `priority` (and `fetchPriority="high"`)** — the hero's. Everything below the fold must not: competing high-priority preloads actively slow the LCP they were meant to help. If you add `priority` to a gallery or card image, that's a flaw, remove it.
- **Reserve space for every image/video/iframe** with an aspect ratio — layout shift is a page-experience signal, and the images here have no intrinsic size. See "Reserving image space" in `docs/styling.md`.
- **Use the element that means what you're doing.** `<a>` (or next-intl's `Link`) for navigation, `<button>` for actions — a `div` with an `onClick` that navigates is invisible to a crawler. Lists of things are `<ul>`/`<li>`. Link text describes the destination ("Explore the HEV lineup", not "Click here", not a bare arrow); icon-only links need an `aria-label`.
- **Content inside tabs, accordions, carousels, and modals still has to be in the DOM.** Collapsed-but-rendered is fine and indexable; mounted only after a click is not. Don't gate a section's text behind a client-only flag or an effect.
- **All text content comes through `dangerouslySetInnerHTML`** — content JSON and fetched CMS/API values alike (`docs/agent-workflows.md` → "Render text content as HTML"). Two SEO consequences you own:
  - **The heading element is still a real heading tag**, and what goes inside it must be **inline-only** — `<span>`, `<strong>`, `<em>`, `<br>`. A `<p>`, `<div>`, `<ul>` or nested heading inside `<h1>`/`<h2>`/`<h3>` is invalid markup and degrades how the title is parsed. Author heading content as `"HYBRID <span class=\"text-hev-gradient\">WARRANTY</span>"`, never `"<p>HYBRID …</p>"`. Wrapping a title in `<p>` is a flaw — fix it in the JSON you're touching.
  - **`alt`, `aria-label`, `title` attributes and everything in `<locale>-meta.json` stay plain text.** They can't render HTML, so tags leak into the accessibility tree and into search results. And never build one by stripping tags off a rich value — author a separate plain key.

## Page metadata lives in its own JSON file — always

**A page's SEO metadata is never a key inside `en.json` / `ru.json`.** It lives in sibling files, one per locale, and reaches `page.tsx` through the content barrel. This holds for every page on every site — main and tenant, scaffolded or hand-made, first commit or later edit. There is no "small page" exception and no "I'll inline it for now".

```
src/app/…/<page>/content/
  en.json          ← section props only. No `meta` key. Ever.
  ru.json          ← same keys as en.json, real translations
  en-meta.json     ← { title, description, keywords?, ogImage? } — the PageMeta type
  ru-meta.json
  index.ts         ← exports BOTH `content` and `meta`
```

The barrel is what keeps the two apart and type-checked:

```ts
import type { PageMeta } from '@/types/page-meta';
import en from './en.json';
import ru from './ru.json';
import enMeta from './en-meta.json';
import ruMeta from './ru-meta.json';

export const content = { en, ru } satisfies Record<string, typeof en>;

// SEO only, never mixed into the content JSONs above.
export const meta = { en: enMeta, ru: ruMeta } satisfies Record<
  string,
  PageMeta
>;
```

Then `page.tsx` is a single line — never a hand-rolled `generateMetadata`, because the helpers carry the parts that are easy to forget (canonical, hreflang, OG, Twitter card):

| Page                              | One-liner                                                                     |
| --------------------------------- | ----------------------------------------------------------------------------- |
| Main site, `/${locale}/<slug>`    | `export const generateMetadata = createPageMetadata('<slug>', meta);`         |
| Tenant page, `src/app/<tenant>/…` | `export const generateMetadata = createTenantPageMetadata('<tenant>', meta);` |

`createPageMetadata` (`src/lib/create-page-metadata.ts`) also emits the per-page `canonical` and hreflang alternates — mandatory on the main site, because the locale layout sets `canonical: /${locale}` and that cascades into any page that doesn't override it, making the page read as a duplicate of the homepage.

`createTenantPageMetadata` (`src/lib/create-tenant-page-metadata.ts`) is the tenant counterpart: same meta JSONs, same `PageMeta` type, plus OG/Twitter from the tenant's registry name. It deliberately emits **no** canonical or hreflang — a tenant's origin is pinned at request time by the `TENANT` env var, so a build-time absolute URL would be a guess. It also keeps `title` a plain string so the tenant layout's `%s | <Tenant name>` template applies, which means a tenant meta title holds the page part only ("Promotions") and never repeats the tenant name.

Both index routes (`/${locale}` and a tenant's `/`) still use the same meta JSONs — see `src/app/[locale]/page.tsx` for the one documented exception, where the canonical omits the slug.

Why this is a rule and not a preference: `meta` inside `en.json` type-checks fine, so nothing fails — the page just silently ships without OG tags, without a Twitter card, and (on the main site) with the homepage's canonical. It also puts SEO copy in the file a content edit rewrites, so a translation pass quietly overwrites metadata.

## Per-page checklist

- Metadata wired through the right helper and the meta JSONs, per the section above — **never a static `metadata` export, never a `meta` key in the content JSON, never a hand-written `generateMetadata`.**
- Real, page-specific `title` and `description` in **both** `en-meta.json` and `ru-meta.json` — scaffolded TODO placeholders left in a shipped page are a flaw. Keep the title around 60 characters and the description around 155, and make both unique across pages.
- `ru.json` and `ru-meta.json` must hold actual Russian, not copied English. Duplicated cross-locale content wastes both pages.
- Add the slug to `PAGES` in `src/app/sitemap.ts` (the scaffolder does it — verify it landed). Tenant pages are not in that list.
- Set `ogImage` in the meta JSON for any page likely to be shared.
- Headings across the finished page must form one clean outline: a single `<h1>`, then `<h2>`s, then `<h3>`s. Composed pages are where levels go wrong even when every section is individually correct — check the assembled page, not just the components.

## Flaw-fixing protocol

**Fix these in place, in the same change, without asking:**

- a heading level that skips, repeats an `<h1>`, or is a styled `<div>`
- a missing `alt`, a placeholder `alt`, or a filename as `alt`
- a clickable `div` that should be an `<a>` or `<button>`; link text like "click here"
- a missing aspect ratio on an image/video/iframe wrapper
- `priority` on a below-the-fold image, or a hero LCP image without it
- a page using a static `metadata` export, or a hand-written `generateMetadata`, instead of `createPageMetadata` / `createTenantPageMetadata`
- **a `meta` key inside a content JSON** — move it to `<locale>-meta.json`, add the `meta` export to `content/index.ts`, and switch `page.tsx` to the helper one-liner
- a page with no page-level metadata at all, inheriting only the layout's default title/description
- a page missing from `PAGES` in `src/app/sitemap.ts`
- TODO placeholders or untranslated copy left in a meta JSON

**Flag it and propose the fix instead of doing it silently:**

- changing a page's visible `<h1>` copy (that's a marketing decision)
- restructuring heading levels in a shared section — check `docs/content-map.md` for how many pages use it first; a fix for one page can break another's outline
- anything that changes a URL or slug (needs a redirect, which is deployment-side)
- removing a page from the sitemap or adding `noindex`
- adding JSON-LD / structured data: the site currently ships none anywhere, so a one-off block in a single section is an architecture decision, not a fix

**Never "optimize" this way:** keyword stuffing in alt text or headings, hidden or off-screen text for crawlers, duplicated pages targeting near-identical queries, or structured data that describes something the page doesn't actually show.

**This protocol covers markup and metadata, never the copy itself.** Everything above fixes _how_ text is marked up — heading level, element type, `alt`, metadata wiring. It is not a license to rewrite, shorten, or "SEO-improve" visible copy. When the copy came from a design or screenshot it is reproduced verbatim, typos included (`docs/agent-workflows.md` → "Working from a design or screenshot"); raise concerns in your reply instead. The exceptions are text the design doesn't supply and you therefore author: `alt` texts, and the title/description in the meta JSONs — write those properly and say that you wrote them.

## Auditing

`npm run typecheck` catches content-key problems, not semantics — the SEO pass is a read of the markup you touched. Two quick sweeps (Bash tool):

```bash
# sections whose title is neither a heading tag nor SectionHeading
for f in $(find src/components/sections -mindepth 2 -maxdepth 2 -name '*.tsx'); do
  grep -qE '<h[1-6]|SectionHeading' "$f" || echo "$f"
done

# files that render CustomImage but never pass an alt
for f in $(grep -rl '<CustomImage' src/components/sections --include=*.tsx); do
  grep -q 'alt=' "$f" || echo "$f"
done

# content JSONs with SEO metadata inlined instead of a sibling -meta.json
grep -rl '"meta"' src/app --include=en.json --include=ru.json --include=tk.json

# content barrels that never export `meta` — the page has no page-level metadata
for f in $(find src/app -name index.ts -path '*/content/*'); do
  grep -q 'export const meta' "$f" || echo "$f"
done
```

Both sweeps return real gaps today — a number of sections render their title as plain markup, and a larger number render images with no `alt` at all (`CustomImage` defaults to `alt=""`, so these pass silently). That's the standing backlog, and it's exactly what rule 2 is for: when a task takes you into one of those files, fix it on the way through rather than adding to it.
