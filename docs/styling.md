# Styling guide

How to style anything in this repo. **Rule one: apply Tailwind utility classes inline, directly on the element, for as long as that's viable.** Do not extract a new named global class (a plain class or `@apply` block in `globals.css`) just because a utility combo repeats across a page or two sections — repeated `className` strings are fine and expected; that's how Tailwind is meant to be used. Never introduce styled-components, CSS modules, or inline style objects for things Tailwind can do.

Only reach past inline utilities when one of these is true:

1. **The class must be shared site-wide as a real design-system primitive** (a page-rhythm/layout primitive like `container`/`standard-padding`, or a token-driven brand preset like `banner-heading-style-1`) — and it already exists in the inventory below. Reuse it; don't add siblings to it for one-off cases.
2. **Tailwind genuinely cannot express it** (keyframes, pseudo-element/vendor/scrollbar selectors, `:has()`-style structural selectors) — then it goes in a co-located per-section `.css` file, not `globals.css`.

If neither applies, keep it inline. Do not add new entries to `globals.css` (`@theme`, `@utility`, or plain classes) to avoid repeating a utility string — that's a duplication concern Tailwind's compiler already handles for free, and every new global class is one more thing every future section has to know about instead of just reading the element's own `className`.

Stack: Tailwind CSS 4 — CSS-first config, no `tailwind.config`. Everything custom lives in `src/app/globals.css` (`@theme`, `@utility`, plain classes with `@apply`). `tw-animate-css` is available for animation utilities.

## Matching a design exactly (Figma, screenshot, mockup)

When you're building against a supplied design, **fidelity wins over convenience**. Reproduce every visual property rather than reaching for the nearest thing that already exists:

- **Arbitrary values are the right tool here.** `text-[42px]`, `leading-[1.15]`, `tracking-[-0.02em]`, `gap-[18px]`, `rounded-[14px]`, `bg-[#1E1E1E]` — do not round a design's numbers to the nearest Tailwind step when it visibly changes the result. (This is about matching a spec; it is not license to sprinkle arbitrary values where a plain scale step is genuinely what the design shows.)
- **Tokens and presets only on an exact match.** `bg-primary`, `card-shadow`, `banner-heading-style-1`, `paragraph` and friends are for when the design really is that value/preset. A near-miss gets written out explicitly instead — and it still doesn't earn a new global class (rule one above stands: keep it inline).
- **Shadows are copied in full** — every layer, with offset, blur, spread, color and alpha: `shadow-[0_18px_40px_-12px_rgba(0,0,0,0.35)]`. `shadow-lg` is not a stand-in for a designed shadow. Same for gradients: real stops, angle and positions.
- **Check font weight and font family on every text element** — `font-light`/`font-semibold`/… plus the correct brand class (`toyota-book`, `toyota-text`, `toyota-display`). Weight is the detail most often lost in translation from a design.
- Pull the numbers from the source (Figma MCP `get_design_context` / `get_variable_defs`) instead of eyeballing; ask the user when a value can't be read off a screenshot. Compare side by side with the design at mobile and desktop widths before calling it done.

The rhythm/layout system below is the one thing you don't override for a design: sections still take vertical space from `main`'s gap and still use `standard-padding container mx-auto`. Full procedure, including the content-side rules: `docs/agent-workflows.md` → "Working from a design or screenshot".

## Page rhythm and layout (the system, don't fight it)

- `main` (and `.virtual-main`) is `flex flex-col gap-14 md:gap-20` — **vertical space between sections comes from this gap.** Sections must NOT add their own outer top/bottom margins.
- First section under the transparent nav offsets itself with `initial-section-separated` (`mt-20 md:mt-36`) — heroes handle this themselves; check the section you're using before adding anything.
- A last-section form flush against the footer uses `remove-bottom-section-space` (that's what the `removeBottomSpace` prop on `InquiryForm` toggles).
- Horizontal layout pattern used everywhere: `standard-padding container mx-auto` — `.container` caps at `--container-width` (1520px) and `.standard-padding` is `px-6`, dropping to `0` at ≥1568px. `standard-padding-right` pads only the right (edge-bleed sliders). `packed-banner` is the full-width variant that becomes contained at ≥1568px.

## Banner overlays (scrims) — the page owns them, not the banner

White hero copy sits on a photo, so nearly every banner needs a dark scrim behind it. **That scrim is a property of the photo, not of the banner**, and banners are reused across pages and tenants — `NationalHero` alone serves four Tajikistan pages with four different shots. A gradient hardcoded inside the component is therefore tuned for exactly one of them, and every other page is stuck with it.

So banners take the scrim as a prop and render it, they never author it:

- Every banner's props include `overlays?: ReactNode` via `BannerOverlayProps` (`src/types/section.ts`), and the component renders `{overlays}` as the **first child of its text container** — the `<div className="absolute z-10 size-full">` inside `BannerTextsContainer`. That position is what puts the layers above the image but behind the copy.
- The page defines the layers as a module-level const and passes it: `<ServiceHero {...t.hero} overlays={HERO_OVERLAYS} />`. Keep it in `page.tsx` — it is presentation, not translatable copy, so it does **not** belong in the content JSONs where `en` and `ru` copies would drift apart.
- Each layer is `absolute` + `-z-10`, sized in **%** (not `px`) so it tracks the 16:9 frame at every width.
- Mobile and desktop get their own layers — `sm:hidden` and `hidden sm:block` — rather than one compromise. The mobile crop is portrait and its copy sits much lower in the frame, so the desktop values are almost never right for it.
- Typical shape: a top gradient carrying the nav and eyebrow, plus a left gradient carrying the title and CTAs on desktop; mobile usually needs only the top one. Use `from-N%`/`via-N%` stops to hold opacity across the text block before falling off, so the rest of the shot stays clear.

`overlays` is optional and renders nothing when omitted, which is right for pre-darkened photography — **but nothing warns you when a scrim is missing or too weak.** tsc and lint cannot see a contrast problem. Whenever you add a banner or swap a hero image, look at the result at both mobile and desktop widths before calling it done; check the whole copy block, including CTAs and any outline button, not just the title.

## Reserving image space — aspect ratios are a priority

`next/image` optimization is disabled and `CustomImage` renders its `<Image>` with `width={0} height={0}`, so **the browser knows nothing about an image's intrinsic size until it loads.** Without a reserved box, the image occupies zero height and everything below it jumps when it arrives — a layout shift on every page load.

So: **any element that holds an image, video, iframe, or map must declare its own aspect ratio.** Treat it as a required part of building the section, not a polish pass — it is the single highest-value styling detail on an image-heavy page, and this site is image-heavy everywhere.

- Put `aspect-[w/h]` on the wrapper (or on `CustomImage`'s `className`, which lands on the `<picture>`) using the asset's real pixel dimensions: `aspect-6188/4180`, not a rounded guess. Tailwind's shorthands (`aspect-video`, `aspect-square`) are fine when the crop genuinely is 16/9 or 1/1.
- Ratios that differ between breakpoints get responsive variants — that's the normal case when mobile and desktop use different crops: `aspect-[0.46/1] sm:aspect-video` (`banner-wrapper.tsx`), `aspect-440/800 md:aspect-1920/960` (`contact-footer.tsx`).
- When the ratio belongs to the content rather than the layout (a gallery whose images vary per page), pass it through the content JSON to `CustomImage`'s `aspectRatio` prop (`"6188/4180"` → inline `aspect-ratio`), so swapping the image swaps the reserved box with it.
- Absolutely-positioned or fixed-height images (`absolute inset-0`, `h-[480px]`) already have a reserved box — don't stack a redundant ratio on top. The rule targets images that size themselves from their content.
- Verify by throttling the network in devtools: the page skeleton must not move as images pop in, at both mobile and desktop widths.

## Design tokens (from `@theme` in globals.css)

- shadcn-style semantic colors — use them as utilities: `bg-primary` (**Toyota red**, `oklch(51.36% 0.204 28.46)`), `text-primary-foreground`, `bg-background`, `text-foreground`, `text-muted-foreground`, `border-border`, `bg-card`, `bg-accent`, `ring-ring`, `bg-destructive`.
- Radii: `rounded-sm/md/lg/xl` derive from `--radius` (0.65rem).
- A `.dark` variant exists but the site is effectively light-only — body background is near-white; don't build dark-mode variants unless asked.

## Fonts

Toyota brand fonts are loaded via `next/font` in `src/fonts/toyota.ts`. Default everywhere is **toyotaType**. Override with classes: `toyota-book` (+ `toyota-book-hover`), `toyota-text`, `toyota-display`. Weight styling uses normal Tailwind (`font-light`, `font-semibold`); most display text on the site is `font-light` + `uppercase`.

## Custom classes inventory (globals.css — reuse these, don't extend the list)

This is a closed inventory, not a pattern to keep following. Match an existing entry exactly, or style inline instead — don't add a new global class modeled after one of these.

| Class                                                                                                                            | What it does                                                                                             |
| -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `container`                                                                                                                      | `max-w-(--container-width) mx-auto` (1520px cap)                                                         |
| `standard-padding`, `standard-padding-right`                                                                                     | `px-6` / `pr-6`, both → `0` at ≥1568px                                                                   |
| `packed-banner`                                                                                                                  | Full-width `px-6`, becomes contained at ≥1568px                                                          |
| `initial-section-separated`                                                                                                      | First-section top offset `mt-20 md:mt-36`                                                                |
| `remove-bottom-section-space`                                                                                                    | Negative bottom margin canceling the `main` gap                                                          |
| `paragraph`                                                                                                                      | Prose preset: justified, `font-light`, `text-sm md:text-lg`, styles child `<p>` too                      |
| `banner-heading-style-1`                                                                                                         | Hero H1 preset: dark `#1e1e1e`, light, uppercase, centered, responsive sizes                             |
| `banner-description-style-1`                                                                                                     | Hero description preset paired with it                                                                   |
| `card-shadow`                                                                                                                    | Heavy card drop shadow                                                                                   |
| `glass-bg`, `glass-button`, `glass-item`, `glass-item-active`                                                                    | The frosted-glass kit (dark translucent bg, blur, white text) used on banners                            |
| `promo-glass`                                                                                                                    | Darker glass variant for the promo sections: `bg-black/70`, 2px blur, white-fade `::before` overlay      |
| `bg-card-gradient`, `bg-card-gradient-important`                                                                                 | Dark gray card gradient (`#4B4B4B → #2F2F2F`)                                                            |
| `bg-hev-gradient`, `text-hev-gradient`                                                                                           | HEV blue gradient bg / gradient-clipped text (registered via `@utility`, so variants like `hover:` work) |
| `toyota-book`, `toyota-book-hover`, `toyota-text`, `toyota-display`                                                              | Brand font overrides                                                                                     |
| `mac-scroll`                                                                                                                     | Thin styled scrollbar                                                                                    |
| `no-scrollbar`                                                                                                                   | Scrollable with hidden scrollbar                                                                         |
| `circle-glow`, `circle-glow-horizontal`, `circle-glow-vertical`                                                                  | White glow box-shadows for map hotspots                                                                  |
| `circle-hover-background-top`, `circle-hover-background-right`, `circle-hover-background-bottom`, `circle-hover-background-left` | Edge-runner hover animation targets inside a `group/circle` parent (hover ≥768px, `:active` on touch)    |
| `line-content` (with child `.before`)                                                                                            | Decorative connector line that appears ≥1600px, width tied to `--container-width`                        |
| `desktop-social-media-container`                                                                                                 | Social icons rail positioning at ≥1520px                                                                 |
| `virtual-main`                                                                                                                   | `main`'s flex/gap behavior for non-`<main>` wrappers                                                     |
| `grecaptcha-badge`                                                                                                               | Hidden on purpose (plus a pointer-events fix for reCAPTCHA inside Radix dialogs) — leave both alone      |

Base layer facts to respect: `body` is `w-screen overflow-x-hidden` (no horizontal scroll, ever); `html` scrolls smoothly (anchor `#id` links animate); `ul`/`ol` get list styling globally, including Quill `data-list` attributes in rich-text content.

## Classes inside content JSON (marker pattern)

Text content is rich text everywhere — sections render it with `dangerouslySetInnerHTML` (`docs/agent-workflows.md` → "Render text content as HTML"), so content values carry markup and classes: `"<p>Contact <span class='sm:hidden'>Toyota</span></p><p><span class='extra-title'>TOYOTA</span></p>"`. That is what lets one section look different on two pages without a new prop.

**Division of labour: the section owns the base typography, the content owns the accents.** Font size, weight, color, line height and layout go on the wrapper in the component. Content HTML carries emphasis, `<br>`, links, and accent spans. A section whose sizing lives in its content can't be restyled or reused — that's the failure mode this rule exists to prevent.

- **Marker classes** like `extra-title` have no global CSS — the _section_ styles them with arbitrary variants (`[&_.extra-title]:text-[50px] [&_.extra-title]:font-bold ...` in `cta-hero.tsx` / `hero-banner.tsx`). This is the preferred way to let content drive a per-page variation: the content names the intent, the component decides what it looks like. When editing content, keep the markers; when building a section that accepts rich text, style its markers in the component the same way.
- **Global accent utilities** defined in `globals.css` (`text-hev-gradient` and friends) are safe to use directly in content — they're stable, named by meaning, and shared across pages.
- **Raw Tailwind utilities in content** (`sm:hidden`, `text-[32px]`) do work — Tailwind 4's scanner reads these JSONs, arbitrary values and variants included, so nothing gets purged. Use them sparingly and for one-off emphasis only; anything that amounts to typography belongs in the component. Verify visually after adding one.
- **Keep the classes identical across locales** — `en.json` and `ru.json` must carry the same markup in the same places, or one language renders unstyled.
- **CMS/API content carries markup you don't control.** Values fetched at runtime are rich text authored in Quill. Style what the editor emits from the section with arbitrary variants on the wrapper — `[&_a]:underline`, `[&_strong]:font-semibold`, `[&_li]:mb-2` — plus the `paragraph` preset for body prose; `globals.css` already handles `ul`/`ol` including Quill's `data-list` attributes. Never rewrite the fetched HTML to make it style-able, and don't add a global class for it.

## Per-section CSS files (the escape hatch)

Co-located next to the component and imported by it (`import './floating-hero.css'`) — only for keyframes and selectors utilities can't express. Precedent: `floating-hero.css` (float keyframes, animation disabled under 768px — disable expensive animation on mobile), `montage-hero-desktop.css`. Kebab-case class names scoped by uniqueness, not modules.

## Out of scope of this doc

- Tenant sites (`uzbekistan`, `turkmenistan`, `tajikistan`) import this same `src/app/globals.css` — there is no per-tenant stylesheet. Each tenant's handful of unique tokens/overrides lives in a dedicated section near the bottom of the file, scoped with `html[data-tenant='<id>']` so it can't leak onto other tenants sharing the file (see `docs/tenants.md`).
- Embedded ADP form theming lives in `public/forms/form-themes.css` / `promo-form-theme.css` — the form _engine_ is external (see CLAUDE.md), but its look is themed from here. Those files are pre-migration: new form assets (structures and themes) are tenant-scoped under `public/<tenant>/forms/` — `docs/tenants.md` → "Static assets".
