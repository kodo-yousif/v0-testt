# Agent workflows

Step-by-step procedures for the recurring content tasks. Do not search the codebase to learn structure — `docs/content-map.md` has every page, section, prop shape, and a real content example per section.

## Working from a design or screenshot — fidelity is the requirement

Applies whenever the user supplies a Figma link, a screenshot, a mockup, a PDF, or any image and asks for the page/section to be based on it. **The image is the spec, not a mood board.** Reproduce it — content and design — exactly. This overrides any instinct to improve, condense, or normalize.

### Content: transcribe it 1:1

Take the content **100% from the image**. Every headline, subheading, paragraph, list item, card, label, button text, caption, badge, footnote, price, disclaimer, and legal line that appears in the design goes into the content JSON, in the same order, with the same wording.

Do not, unless the user explicitly asks:

- **Do not trim or summarize.** Long paragraph in the design → the same long paragraph in the JSON. Ten cards in the design → ten objects in the array, not "a representative few".
- **Do not drop items** because a section component "looks better with 3" or because the design's list is repetitive. If the section can't hold them all, say so and ask — don't silently truncate.
- **Do not rewrite, reword, or improve.** No tightening the copy, no changing tone, no fixing grammar, no "more marketing-friendly" alternatives, no changing ALL-CAPS to Title Case (casing is design intent — reproduce it).
- **Do not fix typos, punctuation, spacing, or inconsistencies.** Ship the text as written.
- **Do not invent, pad, or extrapolate.** No placeholder copy for something the design doesn't show, no extra CTA because the section supports one, no lorem ipsum. If a value is genuinely unreadable in the image, ask — don't guess.
- **Do not translate silently beyond what's required.** The design's language is the source of truth for its own locale; the other locale file gets a real translation of exactly that text, same keys, nothing added or removed.

If you spot something that looks wrong — a typo, a broken sentence, a duplicated item, copy that will overflow the layout, a missing alt-text source — **flag it to the user in your reply and implement it as-is anyway.** Their call, not yours. The one thing that is not optional: `alt` texts still have to exist for every image (the design won't show them), so write real, localized ones and mention that you authored them.

### Design: match every visual property

Implement the design accurately **in every way** — not "close enough", not "the nearest thing in the design system".

- **Colors:** the exact values from the design, including gradients (stops, angle, and positions), opacity, overlays, borders, and text colors. Use a theme token only when it is genuinely the same color (e.g. the design's red really is `bg-primary`); otherwise use an arbitrary value — `bg-[#1E1E1E]`, `text-[#767676]`.
- **Shadows:** copy the full shadow spec — offset, blur, spread, color, alpha, and every layer of a multi-layer shadow: `shadow-[0_18px_40px_-12px_rgba(0,0,0,0.35)]`. Do not substitute `shadow-lg` or `card-shadow` for a shadow that isn't identical.
- **Sizes and spacing:** exact font sizes, line heights, letter spacing, paddings, gaps, widths, heights, and border radii. Don't round to the nearest Tailwind step when it visibly changes the design — arbitrary values (`text-[42px]`, `leading-[1.15]`, `tracking-[-0.02em]`, `gap-[18px]`, `rounded-[14px]`) are correct and expected here.
- **Font weights and families:** the design's weight per element (`font-light`, `font-semibold`, …) and the right brand font class (`toyota-book`, `toyota-text`, `toyota-display` — see `docs/styling.md`). Weight is one of the most commonly dropped details; check every text element.
- **Layout:** alignment, ordering, column counts, image crops and aspect ratios, and the responsive behavior for each artboard you were given. If you got only a desktop frame, build a sensible mobile layout and say that mobile was your interpretation; if you got both, match both exactly.
- **Reuse must not cost fidelity.** Reusing an existing section is still preferred — but only when it can be made to match the design exactly through its props and styling. A section that is merely similar is not a match: either adapt it precisely or build a new one (`src/components/sections/<category>/<semantic-name>.tsx`). Never report a near-miss as done.

Pull the real numbers instead of eyeballing them: with a Figma link, use the Figma MCP tools (`get_design_context`, `get_variable_defs`, `get_screenshot`) to read actual values; with a screenshot, zoom in and measure, and ask the user for the spec when a value can't be determined. Then compare your build against the image side by side at both mobile and desktop widths before calling it done.

The repo's standing rules still apply on top of this — content lives only in the JSONs, Tailwind utilities inline (no new global classes for a one-off design), aspect ratios on every media wrapper, and the SEO checklist in `docs/seo.md`.

## Before any content edit: resolve the tenant, then the locale

**All static content lives in per-page JSON files, and the same page slug exists on several sites in several languages. So the file path is the risky part of a content edit, not the copy.** Never open a content JSON until you can name both answers.

### The four sites

One codebase renders four sites. Which one you get is decided by the `TENANT` env var — **blank/unset = the main default TCA tenant**, otherwise the tenant id (`docs/tenants.md` → "Running the project"). A fifth route tree, `uzbekistan-promo`, is a temporary landing page, not one of the four.

| Site                | Tenant id      | Content JSONs live in                   | Source-of-truth locale | Run it with                                 |
| ------------------- | -------------- | --------------------------------------- | ---------------------- | ------------------------------------------- |
| Toyota Central Asia | — (default)    | `src/app/[locale]/<slug>/content/`      | `en`                   | `npm run dev` (with `TENANT` blank)         |
| Toyota Uzbekistan   | `uzbekistan`   | `src/app/uzbekistan/[locale]/<slug>/`   | `ru`                   | `$env:TENANT = 'uzbekistan'; npm run dev`   |
| Toyota Turkmenistan | `turkmenistan` | `src/app/turkmenistan/[locale]/<slug>/` | `ru`                   | `$env:TENANT = 'turkmenistan'; npm run dev` |
| Toyota Tajikistan   | `tajikistan`   | `src/app/tajikistan/[locale]/<slug>/`   | `ru`                   | `$env:TENANT = 'tajikistan'; npm run dev`   |

### 1. Resolve the tenant — before opening a file

- **Every content request targets exactly one site.** Decide which, and say so in your reply before you edit, so a wrong assumption is caught in the sentence rather than in the diff.
- **A text match is not proof you found the right file.** The three country tenants were seeded from one copy, so they share the same slugs — `about`, `dealers`, `financing`, `legal-information`, `models`, `promotions`, `service`, `support`, plus the homepage — with near-identical copy. Grepping a headline returns 3–4 hits in different tenant folders. **Read the path prefix on every hit** and edit only the one under the tenant you resolved.
- **Infer from context when the user doesn't name a site:** the tenant you were already working in this conversation, the subdomain in a pasted URL or screenshot, the market a dealer/price/phone number belongs to, the language the supplied copy is written in. With no signal at all, "the site" / "the homepage" means the **main default tenant**.
- **If two readings are plausible, ask before editing.** A content change applied to the wrong tenant is doubly invisible: it doesn't appear on the site the user is looking at, and it silently alters one they aren't.
- The same request may legitimately mean "all four" (a shared legal line, a phone-number format). That is four separate edits in four trees — never one edit to a shared component, and never assume it without the user saying so.

### 2. Resolve the locale — the copy's language decides the file

- Each page ships **one JSON per locale**, plus one `-meta.json` per locale. The site's default locale is the source of truth: `en` for the main site, `ru` for all three country tenants (`content/index.ts` types the others against it).
- **Check which language the user's copy is actually in.** Russian copy goes into `ru.json` verbatim — not into `en.json`, even on the main site where `en.json` is the source of truth. English copy for a country tenant goes into `en.json`, and the `ru.json` value still has to be updated to match.
- **Locale files change in pairs.** Editing one and not the other ships a page that says different things in different languages. tsc catches a _missing_ key, never an untranslated or stale one — that check is on you.
- Translate values properly; never copy the source language across as a placeholder, never let keys drift, and keep the **HTML markup parallel** between the pair (same tags in the same places, or one language renders unstyled).
- SEO copy follows the same pairing in `<locale>-meta.json` — never a `meta` key inside a content JSON.

### 3. Confirm the path, then edit

State the full path(s) you're about to change (`src/app/tajikistan/[locale]/promotions/content/ru.json`) before writing. If it doesn't start with the tenant tree you named in step 1, you resolved the wrong file.

### 4. Verify the scope after

- `npm run typecheck` — content JSONs are type-checked against section props.
- `git status --short` — **every changed path must sit under the tenant you resolved.** A main-site path in a tenant task (or the reverse) means the edit leaked; revert it.
- Preview pinned to that tenant. The site your browser shows is whatever `TENANT` currently says — a stale non-empty `TENANT` in `.env` hides the main site entirely (`docs/tenants.md` → "Gotcha").

## Edit page content

Use for any content-change request: "change the headline on X", "swap the image on Y", "update the description". **Run the tenant/locale pre-flight above first** — it decides which files this procedure applies to. If the new copy is supplied as an image or a design, transcribe it exactly — see "Working from a design or screenshot" above.

1. **Resolve the page.** Open `docs/content-map.md` → Pages table. Match the user's wording ("careers" → `vacancies`, "hybrid page" → `hev`) via slugs and titles. The page's sections and their content keys are listed under "Page compositions". The map covers all four sites — check you're reading the section for the tenant you resolved.
2. **Edit the content JSON**, in the tree that belongs to the resolved tenant. On the main site `src/app/[locale]/<slug>/content/en.json` is the source of truth (homepage: `src/app/[locale]/content/en.json`); on a country tenant it's `src/app/<tenant>/[locale]/<slug>/content/ru.json`. Every other locale file must mirror its keys exactly — translate the values properly, never leave English text in `ru.json` and never let keys drift.
3. **SEO changes** (title, description, keywords, og image) go in `content/<locale>-meta.json`, same directory — a separate file per locale, never a `meta` key inside `en.json`/`ru.json`. If you find metadata inlined in a content JSON, move it out as part of this change (`docs/seo.md` → "Page metadata lives in its own JSON file").
4. **SEO-check what you touched.** Edited a title? It must still sit at the right heading level. Swapped an image? It needs a real localized `alt` in the JSON and a reserved aspect ratio on its wrapper. Any SEO flaw you pass through in these files gets fixed in this same change — see `docs/seo.md` for the checklist and the short list of cases to flag instead of fixing.
5. **Verify:** `npm run typecheck` — content JSONs are type-checked against section props, so a wrong or missing key fails here.

Rules:

- Keys are camelCase. Each section object has a stable `id` (anchor links point at it) — never rename or remove an `id` unless asked.
- Content lives ONLY in the JSONs. If a text seems hardcoded in a `.tsx` component, that's a bug — flag it, don't extend it.
- `messages/` is only for shared chrome (nav, footer, common buttons, error pages) — root `messages/` for the main site, `messages/<tenant>/` for the `uzbekistan`/`turkmenistan`/`tajikistan` tenant sites, which have their own route trees under `src/app/<tenant>/[locale]/`.
- HTML is allowed inside many text values (`<p>`, `<span>`) — preserve the existing markup style of the value you're editing.
- Content HTML may carry classes: marker classes like `extra-title` are styled by the section's component, and plain Tailwind ones like `sm:hidden` also work. Keep them intact when editing text (see `docs/styling.md`, "Classes inside content JSON").

## Build a new page

Use for a new page from a Figma link, a screenshot, or a written brief.

1. **Scaffold:** `npm run new-page -- <slug>` (kebab-case). This creates `src/app/[locale]/<slug>/` (page.tsx + content barrel + en/ru content and meta JSONs) and registers the slug in the sitemap. Never hand-create the directory.
2. **Read the design.** If given a Figma link, use the Figma MCP tools to pull the selected frames (layout, text, assets, and the real token/style values). If the Figma MCP server is not connected, ask the user to run `/mcp` and authenticate Figma, or to paste screenshots instead. **Whatever form the design arrives in, "Working from a design or screenshot" above governs the build: content transcribed 1:1, every visual property matched.**
3. **Compose from the catalog.** Open `docs/content-map.md` → Sections catalog. Match each design block to an existing section (59 exist — heroes, sliders, galleries, grids, forms, maps...). Import sections directly and spread their content key: `<FloatingHero {...t.hero} />`. Prefer reusing an existing section with slightly different content over building a new one — but only where it reproduces the design exactly; a merely-similar section is not a match, and reuse never justifies dropping content or approximating the visuals.
4. **Fill content.** `content/en.json` first (source of truth), then a real translation in `ru.json` with identical keys. Every section object gets a stable kebab-case `id` (same value in all locales). All text, image paths, and alt texts go in the JSON — never hardcode strings in page.tsx or components. When the copy comes from a design, take all of it, verbatim — no trimming, rewording, or typo-fixing (flag issues instead).
5. **Fill metadata — separate files.** Real SEO title/description go in `en-meta.json` / `ru-meta.json` (replace the scaffolded TODOs). **Do not add a `meta` key to `en.json`/`ru.json`** — the content JSONs hold section props only, and `page.tsx` reads metadata through the barrel's `meta` export, never from `content`. The scaffolder already wires all of this; keep its shape instead of collapsing it. Full rule and rationale: `docs/seo.md` → "Page metadata lives in its own JSON file".
6. **Assets:** export images from the design, convert with `npm run compress <dir>` (AVIF only), then **upload them to blob** under `site-assets/main/<slug>/` and reference them as `/site-assets/main/<slug>/banner.avif` — the short path only, never a full URL; `resolveAssetUrl()` signs it at render time. Uploading needs a **write** SAS (the committed `CMS_SAS` is read-only) — ask the developer for one. Do not put new images in `public/`: it now holds only form JSONs, model data files, and the shared root files. Rules: `docs/tenants.md` → "Static assets".
7. **SEO pass over the assembled page** (`docs/seo.md`) — a single `<h1>` in the hero and clean `<h2>`/`<h3>` levels below it, a real `alt` on every image, `priority` on the LCP image only, an aspect ratio on every media wrapper, metadata in the meta JSONs with `generateMetadata` coming from the helper, slug present in `PAGES` in `src/app/sitemap.ts`. Composed pages are where heading outlines break even when each section is fine on its own.
8. **Verify:** `npm run gen:map` (adds the page to the map; warns if a new section lacks a description), `npm run typecheck`, `npm run lint`. Then view the page with `npm run dev` and check it at BOTH mobile and desktop widths.

Only if no existing section fits:

- Create it in `src/components/sections/<category>/<semantic-name>.tsx` (flat file; internal helpers in `<category>/components/`). Numbered/style names (`content-7`, `style-5`) are forbidden.
- Style with Tailwind utility classes and reuse the system in `docs/styling.md`: `standard-padding container mx-auto` layout, `main`-gap rhythm (no outer section margins), theme tokens (`bg-primary` is Toyota red), brand font classes, the glass kit. A co-located `.css` file only for keyframes.
- Export a named `Props` type (`<Component>Props`) extending `SectionBaseProps` from `src/types/section.ts`. `id` comes from the content JSON. Use `ActionButton` (`@/components/sections/components/action-button`) for CTAs.
- **Every section must be mobile friendly** — build and check both mobile and desktop layouts, like the existing sections do (many have separate `*-mobile`/`*-desktop` helper components).
- **Every section must account for SEO** — its title at the correct heading level (`SectionHeading` gives you the `<h2>`; `<h1>` only in heroes; `<h3>` for nested card titles), a real localized `alt` on every image, `<a>`/`<button>` rather than clickable `div`s, and a reserved aspect ratio on every media wrapper. Checklist: `docs/seo.md`.
- Add a one-line description for it in `scripts/content-map.notes.json`, then re-run `npm run gen:map`.

## Build a tenant page

Same as "Build a new page" — including the design/screenshot fidelity rules at the top of this doc — with these differences. **`npm run new-page` cannot scaffold a tenant page** (tenant paths are reserved in the script), so the directory is hand-created — which is exactly why the conventions below have to be applied deliberately rather than inherited from the scaffolder. Reference implementation: `src/app/tajikistan/[locale]/promotions/`.

1. **Read `docs/tenants.md` first** — locales, default locale, route tree, and the isolation rules for that tenant.
2. **Create the directory by hand**, mirroring the main-site shape exactly:
   ```
   src/app/<tenant>/[locale]/<page>/
     page.tsx
     content/
       index.ts            ← exports `content` AND `meta`
       <default>.json      ← the tenant's default locale is the source of truth (e.g. ru.json)
       <other>.json        ← typed against it
       <default>-meta.json ← SEO only
       <other>-meta.json
   ```
   A tenant's default locale is the source of truth, not `en` — `satisfies Record<string, typeof ru>` for a ru-default tenant.
3. **Metadata goes in `<locale>-meta.json`, never a `meta` key in the content JSON**, and `page.tsx` wires it with one line: `export const generateMetadata = createTenantPageMetadata('<tenant>', meta);`. Do not hand-write `generateMetadata`, and do not use `createPageMetadata` (it emits a main-domain canonical that is wrong for a tenant). See `docs/seo.md` → "Page metadata lives in its own JSON file".
4. **The tenant's meta title is the page part only** ("Promotions", "Dealers") — the tenant layout appends `| <Tenant name>` via its title template, so repeating the tenant name double-prints it.
5. **Do not add the page to `PAGES` in `src/app/sitemap.ts`** — that list is main-site-only and off-limits during tenant work.
6. **Sections come from `src/components/sections/`**, same catalog and same rules. Anything new and reusable goes there, never into the tenant's own `components/` folder ("Component creation rule" in `docs/tenants.md`).
7. **Assets go in that tenant's own blob folder** — upload to `site-assets/<tenant>/<page>/`, reference as `/site-assets/<tenant>/<page>/x.avif`. Never under another site's prefix, and never at the root of `public/` (shared surface, affects every site). A form structure JSON the page needs is still a `public/` file: `public/forms/<tenant>/<form>.json`. Full procedure: "Add or replace an image" below.
8. **Verify:** `npm run typecheck`, `npm run lint`, then `$env:TENANT = '<tenant>'; npm run dev` and check the page at mobile and desktop widths. Finish with `git status --short` — every changed file must be under that tenant's paths (`src/app/<tenant>/`, `messages/<tenant>/`), plus genuinely shared additions you have flagged. Its images live in blob under `site-assets/<tenant>/`, which is that tenant's blast radius too.

## Add or replace an image

Use whenever a task brings in a new image, swaps an existing one, or adds a 3D model. Work the steps in order — each one has a documented fallback, so a missing tool or token never blocks the task, it just changes where the file lands.

### 1. Give it a unique, descriptive name — before anything else

Names collide, and a collision is silent: uploading over an existing blob replaces the bytes at a URL that is already cached (1 day in browsers, 30 min at Front Door), so the old picture keeps appearing for some visitors and the new one for others. There is no error and nothing to see in review.

- Name it for **what it is and where it is used**, not for what the export was called: `hero-desktop.avif`, `card-brake-service.avif`, `icon-warranty-corrosion.avif`. Never `image1.avif`, `Screenshot 2026-08-08.avif`, `final_v2.avif`.
- **No spaces or uppercase.** A space has to be percent-encoded through every layer that touches the URL; one file (`lc300 card.avif`) already had to be renamed for exactly this.
- **Check the target folder first** — list what is already in `site-assets/<site>/<page>/` and pick a name nothing there uses.
- **Replacing an image with different artwork? Use a new name** rather than overwriting, so caches can't serve the old bytes. Overwrite only when it is genuinely the same asset re-exported.

### 2. Convert to AVIF

```bash
npm run compress <dir>     # writes .avif next to each jpg/png/webp source
```

Everything on the site ships as AVIF. **If the conversion fails or the tool cannot handle the source, that is fine** — carry on with the original format. A working PNG beats a blocked task; note in your reply that it was not converted so it can be redone later. Do not hand-roll a conversion with some other tool.

### 3. Upload to blob — the default home

Images and 3D models live in the `tca-website` container under `site-assets/`, mirroring the site/page structure:

```
site-assets/main/<page>/x.avif          ← main site   (src/app/[locale]/**)
site-assets/<tenant>/<page>/x.avif      ← one tenant  (src/app/<tenant>/**)
```

**The folder is decided by where the image is used**, not by where the file came from. An image on the Tajikistan service page goes in `site-assets/tajikistan/service/`, full stop. If it is used by two sites, it still gets one copy per site — cross-referencing another site's prefix breaks tenant isolation.

Uploading needs a **write** SAS (`sp=racwlf`). The `CMS_SAS` committed in `src/lib/configs.ts` is **read-only** (`sp=rl`) and will not work for upload — do not try to use it. **Ask the developer for a write token**; it is deliberately not kept in the repo. Upload with a plain REST `PUT` (`x-ms-blob-type: BlockBlob`, correct `Content-Type`) — there is no Azure SDK dependency here and no need to add one.

Then confirm it reads back before wiring anything up: request the blob with `CMS_SAS` and expect **200**. Remember the container is not anonymously readable, so an unsigned URL returns **409**, not 404.

### 4. No token? Fall back to `public/` — and say so

If the write token is not available, do not stall and do not skip the image. Put it in `public/` under the same site/page path and reference it directly:

```
public/<site>/<page>/x.avif   →   /<site>/<page>/x.avif
```

This works — Next serves `public/` at the site root — but it is a **staging state, not the destination**. `public/` is otherwise down to form JSONs, model data files, and the shared root files. So:

- **Flag it in your reply**: name the files and say they need uploading to blob when a token is available.
- **Never put a new image at the root of `public/`** — that is shared surface rendered by every site.

### 5. Wire the path into the content JSON

The path shape depends on where the file ended up:

| Where it lives     | What goes in the JSON                 |
| ------------------ | ------------------------------------- |
| Blob (normal case) | `"/site-assets/<site>/<page>/x.avif"` |
| `public/` fallback | `"/<site>/<page>/x.avif"`             |

**Write the short path only — never a full URL.** `resolveAssetUrl()` (`src/lib/asset-url.ts`) expands a `/site-assets/…` path to `<cdn>/tca-website<path><CMS_SAS>` at render time. A hand-written full URL duplicates the SAS, and one written without the SAS 409s in every environment while looking perfectly reasonable in review.

Also true of every image reference:

- **Update `en.json` and `ru.json` together.** Missing the second locale ships one language with a broken image.
- **Alt text is a plain string**, never rich text — HTML in an `alt` attribute prints literally. Localize it.
- **The wrapper needs an aspect ratio** (`aspect-[w/h]` from the real dimensions), because `next/image` optimization is off and an unsized box collapses to zero height and shifts the page. `docs/styling.md` → "Reserving image space".
- If the image renders through a component you are writing that takes a raw `src`, that component must call `resolveAssetUrl()` — the four existing ones (`CustomImage`, `SpecIcon`, `DynamicImage`, `Car360Viewer`) already do.

### 6. Verify the image actually loads

`npm run typecheck` proves the JSON key exists; it says nothing about whether the file does. Load the page and look at it, at mobile **and** desktop widths. A quick check that catches the common failure:

```bash
# every referenced blob path resolves (expect 200, not 409/404)
curl -s -o /dev/null -w "%{http_code}\n" "<cdn>/tca-website/site-assets/<site>/<page>/x.avif<CMS_SAS>"
```

## Render text content as HTML

**Every human-readable string a section receives is rich text and gets rendered with `dangerouslySetInnerHTML`.** Two sources, one rule:

- **Fetched at runtime** — anything from the fetchers in `src/lib/cms/` (`fetchCMSData`, `fetchIdentityData`, `getCarModels`, `getSocialMedias`), anything read off `src/contexts/cms-data-context.tsx`, any other API response. It's authored in a rich-text editor (Quill), so a field arrives carrying `<p>`, `<strong>`, `<em>`, `<a>`, `<ul>`/`<li>`, `<br>` and inline styles whether you expected it or not.
- **Static content JSON** — `content/en.json` / `ru.json` on every page, main site and tenants. Markup here is deliberate, not legacy: it is how the same section renders with different emphasis, line breaks and accent colors on different pages, instead of growing a new prop for every variation. ~45 content JSONs already rely on it.

Printing either as a plain JSX child escapes the markup and ships visible `<p>` tags to users.

### The pattern

1. **Use `dangerouslySetInnerHTML`, never a JSX child:**

   ```tsx
   // right
   <div
     className="paragraph"
     dangerouslySetInnerHTML={{ __html: interior?.description || '' }}
   />

   // wrong — renders the tags as literal text on the page
   <p className="paragraph">{interior?.description}</p>
   ```

   Precedent to copy: `models-interior.tsx:45`, `models-hero.tsx:75-87`, `models-price-cards.tsx:74`, `expanding-horizons.tsx:66`, `section-heading.tsx`.

2. **Build new sections this way from the start.** Titles, subtitles, descriptions, list items, card body text, button labels — assume markup. That is the whole point: a section is reusable across pages precisely because the per-page styling can live in the content.
3. **An element with `dangerouslySetInnerHTML` cannot also have JSX children.** Design the markup around it — icon and text become siblings, not parent and child.
4. **Always fall back to `''`** (`|| ''`) for fetched values. The fetchers return `false` on a failed request and fields can be absent per locale; `__html: undefined` throws at render. Content-JSON props are required by the `Props` type, so they need no fallback — never add a default string in the component either way.
5. **Guard the element itself when empty would break the layout** — `{description && <div … />}`, as the models sections do. An empty rich-text field is normal, an empty styled box with padding is not.
6. **The wrapper is a block container, not a text node.** `<div>`/`<section>` with the prose styling on it (`paragraph` is the site's justified body preset; `globals.css` already styles `ul`/`ol`, including Quill's `data-list` attributes). Never `<p dangerouslySetInnerHTML>` for a body field — the value's own `<p>` would nest invalidly inside it.

### Limits — where it does not apply

7. **These props stay plain strings and must never be piped into `__html`:**
   - **Attribute-bound text** — `alt`, `aria-label`, `title`, `placeholder`. An attribute cannot render HTML; the tags print literally in the accessibility tree and in tooltips.
   - **Everything in `<locale>-meta.json`** — search engines print the raw tags in results.
   - **URLs, ids, slugs, React keys, and any non-text value.**
     Name them so it's obvious (`imageAlt`, `ariaLabel`) and keep them tag-free in the JSON.
8. **Headings stay headings, and their markup stays inline.** The title goes into a real `<h1>`/`<h2>`/`<h3>` per `docs/seo.md`, never a styled `div` — and the value may contain only inline elements (`<span>`, `<strong>`, `<em>`, `<br>`). A `<p>`, `<div>` or `<ul>` inside a heading is invalid HTML and a genuine SEO cost. When you author heading content, write `"HYBRID <span class=\"text-hev-gradient\">WARRANTY</span>"`, not `"<p>HYBRID …</p>"`.
9. **Never hand-sanitize or flatten to plain text.** No regex tag-stripping, no `.replace(/<[^>]+>/g, '')` to force a rich value into an `alt`, a `title` attribute, or a meta description. If a page needs a plain-text variant, add a separate plain key for it.
10. **The section owns the base typography; the content owns the accents.** Classes written in a content JSON do reach the build — Tailwind 4 scans the JSONs, arbitrary values and variants included — but a section whose font sizes live in its content cannot be restyled or reused. Font size, weight, color and layout belong on the wrapper in the component; content HTML carries emphasis, `<br>`, links, and marker/accent spans. Style the markup from the section with arbitrary variants (`[&_a]:underline [&_strong]:font-semibold [&_li]:mb-2`) rather than editing the HTML. See `docs/styling.md` → "Classes inside content JSON".
11. **Keep the markup parallel across locales.** `en.json` and `ru.json` must carry the same tags in the same places, or one language ships without the styling. Same for a tenant's locales.

Content JSON is authored in-repo and the CMS is first-party, which is what makes `dangerouslySetInnerHTML` the accepted pattern here. It does not extend to anything a visitor supplies — form input, query params, `postMessage` payloads — which never reaches `__html`.

## Shared boundaries (all workflows)

- **Designs and screenshots:** whenever the source material is an image, "Working from a design or screenshot" at the top of this doc applies to every workflow here, tenant pages included — content taken 100% from the image with nothing trimmed, reworded, or typo-fixed, and every visual property (colors, shadows, sizes, spacing, radii, font weights) reproduced exactly rather than approximated. Flag problems in your reply; don't silently correct them.
- **Images:** everything ships as AVIF (`npm run compress <dir>` writes `.avif` next to each jpg/png/webp). Two hosting patterns: `public/` or the Azure blob container (`.../tca-website/Uploads/...` URLs). Uploading to blob needs a storage token — ask the developer for it; until then, prefer `public/`. Localizable `alt` texts live in the content JSON next to the image path.
- **Images and GLBs are blob-hosted (Aug 2026):** content JSON stores a short `/site-assets/<site>/<page>/x.avif` path and `resolveAssetUrl()` (`src/lib/asset-url.ts`) signs it at render time — the container 409s on unsigned URLs, so never hand-write a full URL. A new component taking a raw `src` must call the resolver. `public/` now holds only form JSONs, per-tenant `models/{en,ru}.json`, and the shared root files (footer logo, `toyota-icon.avif`) — that root is shared surface, so flag a change there rather than making it in place. Full rules: `docs/tenants.md` → "Static assets".
- **Text content:** every human-readable string is rich text and is rendered with `dangerouslySetInnerHTML`, not as a JSX child — content JSON and runtime CMS/API values alike, in new sections by default. Attribute text (`alt`, `aria-label`), `<locale>-meta.json`, and URLs/ids stay plain strings, and heading content stays inline-only. See "Render text content as HTML" above. **Every image/video/iframe wrapper needs an aspect ratio** (`aspect-[w/h]` from the asset's real dimensions, responsive variants when mobile and desktop crops differ, or `CustomImage`'s `aspectRatio` prop for content-driven ratios) — without it the element has no reserved height and the page shifts as images load. See "Reserving image space" in `docs/styling.md`.
- **Forms:** form sections only embed the form engine from the external ADP project (web components; structure JSONs under `public/`, scoped per tenant — `public/<tenant>/forms/<form>.json`, with the pre-migration ones still at `public/forms/`). Titles, descriptions and button labels around a form are normal content-JSON edits; the form fields/engine itself is read-only from this repo — if a request needs field changes, say it requires an ADP change instead of attempting it here.
- **Tenant and locale come first:** every content task starts by resolving which of the four sites and which locale files it targets — see "Before any content edit" at the top of this doc. Shared slugs and near-identical copy across the country tenants make a text match an unreliable way to find the right file.
- **Tenants:** the `uzbekistan`/`turkmenistan`/`tajikistan` sites are separate route trees under `src/app/<tenant>/[locale]/` — "Build a new page" and "Edit page content" default to the main site. For tenant work follow `docs/tenants.md`: run the server pinned via the `TENANT` env var, edit only that tenant's tree + `messages/<tenant>/`, and before finishing check `git status --short` — no main-site or shared file may appear in the diff. Any new reusable UI (not page content) belongs in `src/components/`, not in a tenant's own `components/` folder — see "Component creation rule" in `docs/tenants.md`.
- **Caching:** new pages must not use `revalidate`/ISR (deployment is cache-controlled by the CDN; see CLAUDE.md).
- **SEO:** a first-class acceptance criterion on both workflows, not a follow-up. Run the per-section and per-page checklists in `docs/seo.md` before reporting done, and fix any SEO flaw you encounter in the files you're already touching — heading levels, missing `alt`, clickable `div`s, missing aspect ratios, a page missing from the sitemap, TODO placeholders left in a meta JSON. The doc also lists the few cases to flag rather than change silently (`<h1>` copy, shared-section heading levels, slug changes, structured data).
