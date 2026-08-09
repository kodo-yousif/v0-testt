<!-- GENERATED FILE — do not edit by hand. Regenerate with: npm run gen:map -->

# Content map

Agent-facing map of every static page and every section component. How content works:

- Page content lives in `src/app/[locale]/<slug>/content/<locale>.json` (`en.json` is the source of truth; every other locale must mirror its keys). SEO lives next to it in `<locale>-meta.json`.
- Pages render sections by spreading a content key into a component: `<FloatingHero {...t.hero} />` reads the `hero` key of the JSON.
- Each section object in the JSON also carries the `id` anchor key. Keys are camelCase.
- After editing content or pages, verify with `npm run typecheck` — content JSONs are type-checked against section props.
- Scaffold a new page with `npm run new-page -- <slug>`; regenerate this file with `npm run gen:map`.
- Step-by-step procedures (edit content, build a page) are in `docs/agent-workflows.md`.
- Styling is Tailwind utility classes only — the rhythm system, design tokens, and custom classes are in `docs/styling.md`.
- Running the site, switching tenants (`TENANT` env), and the per-tenant file-isolation rules: `docs/tenants.md`.
- This map covers the main site (`src/app/[locale]/`). Tenant sites (`tur`, `uz`, `uzbekistan`) have their own route trees under `src/app/<tenant>/[locale]/` with translations in `messages/<tenant>/`; shared chrome (nav, footer) uses root `messages/`.
- Images are AVIF. Convert with `npm run compress <dir>` (writes `.avif` next to sources), then either serve from `public/` or upload to the Azure blob container — uploading needs a storage token from the team; ask for it.
- Images and GLBs are blob-hosted: content JSON stores a short `/site-assets/<site>/<page>/x.avif` path and `resolveAssetUrl()` (`src/lib/asset-url.ts`) signs it at render time — the container 409s on unsigned URLs, so never write a full URL by hand. `public/` now holds only form JSONs, per-tenant `models/{en,ru}.json`, and the shared root files. See `docs/tenants.md`.
- Form sections embed the form engine from the external ADP project (web components + structure JSONs under `public/`, scoped per tenant as `public/<tenant>/forms/<form>.json`). Treat form internals as read-only from this repo.
- Content fetched at runtime from the CMS or an API (`src/lib/cms/`, `cms-data-context`) is rich text — render it with `dangerouslySetInnerHTML={{ __html: value || '' }}`, never as a plain JSX child. See `docs/agent-workflows.md`.
- Every section must be mobile friendly — check both mobile and desktop layouts when composing or building sections.

## Pages

| Slug | URL | Title (en) | Content dir |
| --- | --- | --- | --- |
| (home) | `/{locale}` | Home | `src/app/[locale]/content` |
| contacts | `/{locale}/contacts` | Contacts | `src/app/[locale]/contacts/content` |
| dealers | `/{locale}/dealers` | Dealers | `src/app/[locale]/dealers/content` |
| hev | `/{locale}/hev` | HEV \| Toyota Central Asia | `src/app/[locale]/hev/content` |
| history | `/{locale}/history` | History | `src/app/[locale]/history/content` |
| legal-information | `/{locale}/legal-information` | Legal Information | `src/app/[locale]/legal-information/content` |
| local | `/{locale}/local` | Local Initiatives | `src/app/[locale]/local/content` |
| models | `/{locale}/models` | Models | `src/app/[locale]/models/content` |
| our-life | `/{locale}/our-life` | Our life | `src/app/[locale]/our-life/content` |
| sarii | `/{locale}/sarii` | SARII | `src/app/[locale]/sarii/content` |
| vacancies | `/{locale}/vacancies` | Vacancies | `src/app/[locale]/vacancies/content` |

### Page compositions (sections in render order)

- **home**: HeroCarousel(· +id,+title,+description,+cta,+slides,+overlays) → CountryCards(countries) → AdvantageCards(advantages) → NewsFeed(news)
- **contacts**: CtaHero(hero +overlays) → ContactDetails(details) → ContactCards(cards) → DetailedInquiryForm(form)
- **dealers**: HeroBanner(hero +overlays) → CountryMap(countryMap) → DealersMap(findMap) → DealersList(list)
- **hev**: GlossyBanner(banner +overlays) → TabbedComparison(comparison) → NumberedContents(warranty) → MosaicGallery(gallery +images) → ImageLinedShowcase(technology) → ImageBasedContent(history) → InquiryForm(contactForm +removeBottomSpace)
- **history**: HeroBanner(hero +overlays) → AlternatingImageText(story) → HistoryCarousel(timeline +locale) → MarqueeGallery(pride +locale) → ExpandingHorizons(expandingHorizons) → QuoteBlock(director) → ImageBannerCta(forward)
- **legal-information**: ArticleHeading(heading) → ArticleSection(· +key)
- **local**: FloatingHero(hero) → AutoScrollCards(initiatives +items) → PhotoGrid(gallery +images,+mobileImages) → QuoteCards(quotes) → ResultCards(results) → ImageShowcaseCta(showcase)
- **models**: ModelsHero(hero +overlays) → ModelsList(list) → ModelsDetailPrice(detail) → ModelsInterior(·) → ModelsContactForm(contactForm)
- **our-life**: MontageHero(hero) → IconListImage(values) → TabbedCards(managers +tabs) → CurvedImageRow(milestones) → ScatteredGallery(gallery +videoImages,+squareImages,+mobileImages) → SimpleCards(benefits) → ProfileSlider(profiles) → ImageShowcaseCta(showcase)
- **sarii**: SscLookup(section)
- **vacancies**: ImageHeadingCta(hero) → ImageOverlayText(showcase) → SideImageText(kaizen) → IconTitleCards(workCards) → ApplicationForm(form) → RectangularGrid(grid +videoImages,+squareImages,+mobileImages) → ImageBannerLinks(viewVacancies)

## Sections catalog

Import as `import X from '<import path>';` and render `<X {...t.<key>} />`. The example JSON under each section is real content from a page that uses it (long strings and arrays trimmed). Sections marked `used by: tenant:<id>` are rendered by tenant sites — changing them affects those tenants too (see `docs/tenants.md`).

### banners

#### CtaHero

Full-bleed background-image hero with subtitle, large uppercase title and a prominent CTA button.
Import: `@/components/sections/banners/cta-hero` · used by: contacts (`hero`)

```ts
type CtaHeroProps = {
  id?: string;
  overlays?: ReactNode;
  title: string;
  subtitle: string;
  image: string;
  mobileImage: string;
  cta: {
    action: string;
    text?: string;
    url?: string;
    modalTitle?: string;
    modalButtonText?: string;
    extraPayload?: Record<string, unknown>;
    structureUrl?: string; // Structure JSON to open the modal's form with, overriding the tenant's own
    branchCompanyId?: string; // Identity company id — narrows the modal's dealer dropdown to that company.
  };
}
```

<details><summary>Example content (from contacts, key `hero`)</summary>

```json
{
  "title": "<p>Contact <span class='sm:hidden'>Toyota</span></p><p><span class='extra-title'>TOYOTA</span></p>",
  "subtitle": "<p>Official distributor in Central Asia</p>",
  "image": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/12345678qwertyuiasdfghj222 (c3e28c40-…",
  "mobileImage": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/banner-mobile (8e869bac-3b4b-4113-8a8…",
  "cta": {
    "action": "contactUs",
    "text": "Get Consultation",
    "modalTitle": "Contact Us",
    "modalButtonText": "Submit"
  }
}
```

</details>

#### DealerHero

Dealer-page hero: eyebrow line on a full-bleed rule, the dealer name in oversized light type, one CTA and the social rail, over top (+ left on desktop) dark gradients.
Import: `@/components/sections/banners/dealer-hero` · used by: tenant:uzbekistan (`hero`), tenant:turkmenistan (`hero`), tenant:tajikistan (`hero`)

```ts
type DealerHeroProps = {
  id?: string;
  overlays?: ReactNode;
  title: string; // Dealer name — the page's h1, set oversized and light on one line.
  subtitle: string; // Eyebrow line riding the full-bleed rule above the title.
  image: string;
  mobileImage: string;
  imageAlt: string;
  cta: {
    action: string;
    text?: string;
    url?: string;
    modalTitle?: string;
    modalButtonText?: string;
    extraPayload?: Record<string, unknown>;
    structureUrl?: string; // Structure JSON to open the modal's form with, overriding the tenant's own
    branchCompanyId?: string; // Identity company id — narrows the modal's dealer dropdown to that company.
  };
}
```

<details><summary>Example content (from tenant:uzbekistan, key `hero`)</summary>

```json
{
  "id": "hero",
  "subtitle": "<p>The official Toyota dealer in Uzbekistan — we grow together with you.</p>",
  "image": "/site-assets/uzbekistan/dealers/hero-desktop.avif",
  "mobileImage": "/site-assets/uzbekistan/dealers/hero-mobile.avif",
  "imageAlt": "Toyota {company} dealership with vehicles parked in front of the showroom",
  "cta": {
    "action": "consultation",
    "text": "Request a call",
    "modalTitle": "Get Consultation",
    "modalButtonText": "Submit request"
  }
}
```

</details>

#### DualCtaHero

Full-bleed photo hero with an arrowed eyebrow rule and a two-weight uppercase title (bold accent on its own oversized line on desktop, inline on mobile) over a primary + outline CTA pair, plus a bottom-right social icon row; mobile uses the shared StandardMobileStyle layout.
Import: `@/components/sections/banners/dual-cta-hero` · used by: tenant:uzbekistan (`hero`), tenant:turkmenistan (`hero`), tenant:tajikistan (`hero`)

```ts
type DualCtaHeroProps = {
  id?: string;
  overlays?: ReactNode;
  title: string; // Lighter first part of the heading.
  titleAccent: string; // Bold tail of the heading — inline with the title on mobile, its own oversized line on desktop.
  subtitle: string; // Eyebrow line — above the title on desktop, below it on mobile.
  image: string;
  mobileImage: string;
  imageAlt: string;
  primaryCta: {
    action: string;
    text?: string;
    url?: string;
    modalTitle?: string;
    modalButtonText?: string;
    extraPayload?: Record<string, unknown>;
    structureUrl?: string; // Structure JSON to open the modal's form with, overriding the tenant's own
    branchCompanyId?: string; // Identity company id — narrows the modal's dealer dropdown to that company.
  };
  secondaryCta: {
    action: string;
    text?: string;
    url?: string;
    modalTitle?: string;
    modalButtonText?: string;
    extraPayload?: Record<string, unknown>;
    structureUrl?: string; // Structure JSON to open the modal's form with, overriding the tenant's own
    branchCompanyId?: string; // Identity company id — narrows the modal's dealer dropdown to that company.
  };
}
```

<details><summary>Example content (from tenant:uzbekistan, key `hero`)</summary>

```json
{
  "id": "hero",
  "title": "Customer support service",
  "titleAccent": "TOYOTA",
  "subtitle": "The official distributor in Central Asia",
  "image": "/site-assets/uzbekistan/support/hero-desktop.avif",
  "mobileImage": "/site-assets/uzbekistan/support/hero-mobile.avif",
  "imageAlt": "Customer waiting in a Toyota dealership lounge while a technician works on a vehicle",
  "primaryCta": {
    "action": "contactUs",
    "text": "Contact us",
    "modalTitle": "Contact us",
    "modalButtonText": "Submit"
  },
  "secondaryCta": {
    "action": "url",
    "text": "Book a service",
    "url": "/service#booking"
  }
}
```

</details>

#### FloatingHero

Hero with a large product image floating center, headline and centered description overlaid, plus a CTA button.
Import: `@/components/sections/banners/floating-hero` · used by: local (`hero`)

```ts
type FloatingHeroProps = {
  id?: string;
  title: string;
  description: string;
  image: string;
  mobileImage: string;
  cta: {
    text: string;
    url: string;
  };
}
```

<details><summary>Example content (from local, key `hero`)</summary>

```json
{
  "title": "<p>Together towards a sustainable future</p>",
  "description": "<p>People at Toyota care not only about reliable vehicles, but also about people, nature, and the fu…",
  "image": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/people (5907e55d-71f5-452d-94b5-863b3…",
  "mobileImage": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/banner-mobile (a851d0f9-f9dd-45d7-b92…",
  "cta": {
    "text": "Submit Application",
    "url": "/vacancies?#resume-form"
  }
}
```

</details>

#### GlossyBanner

Full-bleed image hero with title, description and a row of frosted-glass pill link buttons.
Import: `@/components/sections/banners/glossy-banner` · accepts `children` · used by: hev (`banner`)

```ts
type GlossyBannerProps = {
  id?: string;
  overlays?: ReactNode;
  image: string;
  mobileImage: string;
  imageAlt: string;
  title: string;
  description: string;
  pillButtons: Array<{
    label: string;
    iconSrc?: string;
    anchor: string;
  }>;
  socialMedia?: boolean;
  children?: ReactNode;
}
```

<details><summary>Example content (from hev, key `banner`)</summary>

```json
{
  "id": "hev-banner",
  "image": "/site-assets/main/hev/banner.avif",
  "mobileImage": "/site-assets/main/hev/mb-banner.avif",
  "imageAlt": "HEV showcase background",
  "title": "HYBRID TECHNOLOGY",
  "description": "Hybrid technology is the future of the automotive industry.",
  "pillButtons": [
    {
      "label": "Fuel Efficiency",
      "iconSrc": "/site-assets/main/hev/hev-efficiency-icon.avif",
      "anchor": "#compare"
    },
    {
      "label": "Power",
      "iconSrc": "/site-assets/main/hev/hev-power-icon.avif",
      "anchor": "#compare"
    },
    "… 2 more items"
  ]
}
```

</details>

#### HeroBanner

Full-bleed image hero with subtitle, uppercase title and optional CTA over a dark gradient overlay.
Import: `@/components/sections/banners/hero-banner` · used by: dealers (`hero`), history (`hero`)

```ts
type HeroBannerProps = {
  id?: string;
  overlays?: ReactNode;
  title: string;
  subtitle: string;
  image: string;
  mobileImage: string;
  cta?: {
    action: string;
    text?: string;
    url?: string;
    modalTitle?: string;
    modalButtonText?: string;
    extraPayload?: Record<string, unknown>;
    structureUrl?: string; // Structure JSON to open the modal's form with, overriding the tenant's own
    branchCompanyId?: string; // Identity company id — narrows the modal's dealer dropdown to that company.
  };
}
```

<details><summary>Example content (from dealers, key `hero`)</summary>

```json
{
  "title": "<p>TOYOTA dealers<br/>in Central Asia</p>",
  "subtitle": "<p>A network of official Toyota dealers in Uzbekistan, Tajikistan, and Turkmenistan.</p>",
  "image": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/banner (293d03c4-48e0-4843-bb5e-055c8…",
  "mobileImage": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/dealer-mobile (1dee6e9f-6281-4cdd-afa…",
  "cta": {
    "action": "consultation",
    "text": "Select a Dealer",
    "modalTitle": "Get Consultation",
    "modalButtonText": "Request a Call"
  }
}
```

</details>

#### HeroCarousel

Full-bleed looping image carousel with title, description and CTA over a dark gradient, plus story progress bar.
Import: `@/components/sections/banners/hero-carousel` · used by: home

```ts
type HeroCarouselProps = {
  id?: string;
  overlays?: ReactNode;
  title: string;
  description: string;
  cta: {
    action: string;
    text?: string;
    url?: string;
    modalTitle?: string;
    modalButtonText?: string;
    extraPayload?: Record<string, unknown>;
    structureUrl?: string; // Structure JSON to open the modal's form with, overriding the tenant's own
    branchCompanyId?: string; // Identity company id — narrows the modal's dealer dropdown to that company.
  };
  slides: Array<{
    image: string;
    mobileImage: string;
    imageAlt?: string;
  }>;
}
```

#### ImageHeadingCta

Wide top banner image followed by a centered heading, description and CTA button below.
Import: `@/components/sections/banners/image-heading-cta` · used by: vacancies (`hero`)

```ts
type ImageHeadingCtaProps = {
  id?: string;
  title: string;
  description: string;
  image: string;
  mobileImage: string;
  cta: {
    action: string;
    text?: string;
    url?: string;
    modalTitle?: string;
    modalButtonText?: string;
    extraPayload?: Record<string, unknown>;
    structureUrl?: string; // Structure JSON to open the modal's form with, overriding the tenant's own
    branchCompanyId?: string; // Identity company id — narrows the modal's dealer dropdown to that company.
  };
}
```

<details><summary>Example content (from vacancies, key `hero`)</summary>

```json
{
  "title": "<p>Striving for excellence together</p>",
  "description": "<p>At Toyota Central Asia, we value people, ideas, and growth. Every day is an opportunity to become…",
  "image": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/banner (5ce2a135-51bd-4b6b-999a-6ed66…",
  "mobileImage": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/banner-mobile (51f19b2a-35a0-4cee-8f4…",
  "cta": {
    "action": "url",
    "url": "#philosophy",
    "text": "Read more"
  }
}
```

</details>

#### ModelHeroCarousel

Hero slideshow with one car model per slide — the photo cross-fades while the title and description swap with it, and the single CTA re-points at the model on screen; story progress bar drives the auto-advance.
Import: `@/components/sections/banners/model-hero-carousel` · used by: tenant:uzbekistan, tenant:turkmenistan, tenant:tajikistan

```ts
type ModelHeroCarouselProps = {
  id?: string;
  overlays?: ReactNode;
  ctaText: string;
  slides: Array<{
    image: string;
    mobileImage: string;
    imageAlt: string;
    slug: string;
    modelName: string;
    title: string;
    description: string;
    href: string;
  }>;
}
```

#### ModelsHero

Full-bleed car-model hero (vehicles-API-driven) with model name, description and CTA, bottom-aligned text.
Import: `@/components/sections/banners/models-hero` · used by: models (`hero`)

```ts
type ModelsHeroProps = {
  id?: string;
  overlays?: ReactNode;
  cta: {
    action: string;
    text?: string;
    url?: string;
    modalTitle?: string;
    modalButtonText?: string;
    extraPayload?: Record<string, unknown>;
    structureUrl?: string; // Structure JSON to open the modal's form with, overriding the tenant's own
    branchCompanyId?: string; // Identity company id — narrows the modal's dealer dropdown to that company.
  };
}
```

<details><summary>Example content (from models, key `hero`)</summary>

```json
{
  "cta": {
    "action": "url",
    "text": "Read more",
    "url": "#models-list"
  }
}
```

</details>

#### MontageHero

Hero built from a montage/collage of several images with overlaid title and subtitle, mobile/desktop variants.
Import: `@/components/sections/banners/montage-hero` · used by: our-life (`hero`)

```ts
type MontageHeroProps = {
  id?: string;
  title: string;
  subtitle: string;
  images: string[];
}
```

<details><summary>Example content (from our-life, key `hero`)</summary>

```json
{
  "title": "<p>People of <span class='text-primary'>Toyota</span>. </br>Our <span class='text-primary'>energy</s…",
  "subtitle": "<p>Everything we create is the result of teamwork, </br>genuine passion, and belief in shared values…",
  "images": [
    "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/TK (afee93d0-afe5-40e5-a21b-844bb1f71…",
    "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/T-S 22 vert (10660d87-41ae-4190-b135-…",
    "… 11 more items"
  ]
}
```

</details>

#### NationalHero

Full-bleed photo hero with left-aligned uppercase title, divider, description and CTA, dark left/right/top gradients and a bottom-right social icon row.
Import: `@/components/sections/banners/national-hero` · used by: tenant:uzbekistan (`hero`), tenant:uzbekistan (`hero`), tenant:uzbekistan (`hero`), tenant:turkmenistan (`hero`), tenant:turkmenistan (`hero`), tenant:turkmenistan (`hero`), tenant:tajikistan (`hero`), tenant:tajikistan (`hero`), tenant:tajikistan (`hero`)

```ts
type NationalHeroProps = {
  id?: string;
  overlays?: ReactNode;
  title: string;
  subtitle?: string; // Optional light eyebrow word sitting directly above the title — always on mobile, on desktop only in the `centered` variant.
  description: string;
  image: string;
  mobileImage: string;
  imageAlt: string;
  cta: {
    action: string;
    text?: string;
    url?: string;
    modalTitle?: string;
    modalButtonText?: string;
    extraPayload?: Record<string, unknown>;
    structureUrl?: string; // Structure JSON to open the modal's form with, overriding the tenant's own
    branchCompanyId?: string; // Identity company id — narrows the modal's dealer dropdown to that company.
  };
  variant?: "centered" | "line-led"; // Desktop treatment. `centered` is the default title-first block. `line-led`
}
```

<details><summary>Example content (from tenant:uzbekistan, key `hero`)</summary>

```json
{
  "id": "hero",
  "title": "Value-added<br />services",
  "description": "<p>From first steps to regional automotive market leader — we grow together with you.</p>",
  "image": "/site-assets/uzbekistan/financing/hero-desktop.avif",
  "mobileImage": "/site-assets/uzbekistan/financing/hero-mobile.avif",
  "imageAlt": "Dark grey Toyota Land Cruiser 300 driving along a tree-lined city street",
  "cta": {
    "action": "url",
    "text": "Installment and auto loan",
    "url": "#calculator"
  }
}
```

</details>

#### PromoHero

Full-screen promo hero image, logo, centered title/description, offer-dialog button and scroll-down cue.
Import: `@/components/sections/banners/promo-hero` · used by: tenant:uzbekistan-promo (`hero`)

```ts
type PromoHeroProps = {
  id?: string;
  title: string;
  description: string;
  image: string;
  mobileImage: string;
  dialogButtonText: string;
  scrollTo: string; // Section the scroll arrow jumps to.
  dialog: {
    title?: string;
    image?: string;
    body?: string;
    blocks?: unknown[];
  };
  offerScrollTo?: string; // Section the offer button jumps to instead of opening `dialog` — kept
}
```

<details><summary>Example content (from tenant:uzbekistan-promo, key `hero`)</summary>

```json
{
  "title": "TOYOTA UZBEKISTAN",
  "description": "Toyota Uzbekistan — это гарантия подлинного качества и доверия мирового уровня. Мы объединяем 3 офиц…",
  "image": "/general-use/promo/r-1.avif",
  "mobileImage": "/general-use/promo/rm-1.avif",
  "dialogButtonText": "Рассрочка и Кредит",
  "scrollTo": "calculator",
  "offerScrollTo": "calculator"
}
```

</details>

#### ServiceHero

Service-page hero: eyebrow description on a full-bleed rule, oversized light title, a row of bulleted in-page links and a primary + outline CTA pair, with the Toyota Service Care seal above the social rail (pre-darkened photo, no gradient overlays).
Import: `@/components/sections/banners/service-hero` · used by: tenant:uzbekistan (`hero`), tenant:turkmenistan (`hero`), tenant:tajikistan (`hero`)

```ts
type ServiceHeroProps = {
  id?: string;
  overlays?: ReactNode;
  title: string;
  description: string;
  image: string;
  mobileImage: string;
  imageAlt: string;
  highlights: Array<{
    label: string;
    anchor: string;
  }>;
  primaryCta: {
    action: string;
    text?: string;
    url?: string;
    modalTitle?: string;
    modalButtonText?: string;
    extraPayload?: Record<string, unknown>;
    structureUrl?: string; // Structure JSON to open the modal's form with, overriding the tenant's own
    branchCompanyId?: string; // Identity company id — narrows the modal's dealer dropdown to that company.
  };
  secondaryCta: {
    action: string;
    text?: string;
    url?: string;
    modalTitle?: string;
    modalButtonText?: string;
    extraPayload?: Record<string, unknown>;
    structureUrl?: string; // Structure JSON to open the modal's form with, overriding the tenant's own
    branchCompanyId?: string; // Identity company id — narrows the modal's dealer dropdown to that company.
  };
  badgeImage: string; // Toyota Service Care seal — bottom-right, above the social rail, desktop only.
  badgeAlt: string;
}
```

<details><summary>Example content (from tenant:uzbekistan, key `hero`)</summary>

```json
{
  "id": "hero",
  "image": "/site-assets/uzbekistan/service/hero-desktop.avif",
  "mobileImage": "/site-assets/uzbekistan/service/hero-mobile.avif",
  "imageAlt": "Toyota vehicles on lifts inside an official service centre workshop",
  "title": "Service and technical inspection",
  "description": "Keep your Toyota performing at its best with certified service and genuine parts.",
  "highlights": [
    {
      "label": "3-years package",
      "anchor": "#services"
    },
    {
      "label": "Warranty",
      "anchor": "#warranty"
    },
    "… 1 more items"
  ],
  "primaryCta": {
    "action": "url",
    "text": "Learn more",
    "url": "#services"
  },
  "secondaryCta": {
    "action": "url",
    "text": "VIN Check",
    "url": "#lookup"
  },
  "badgeImage": "/site-assets/uzbekistan/service/service-care-badge.avif",
  "badgeAlt": "Toyota Service Care seal"
}
```

</details>

### contents

#### AdvantageCards

Heading above advantage cards (image, icon, title) with distinct mobile and desktop layouts.
Import: `@/components/sections/contents/advantage-cards` · used by: home (`advantages`)

```ts
type AdvantageCardsProps = {
  id?: string;
  title: string;
  description: string;
  cards: Array<{
    title: string;
    subtitle: string;
    image: string;
    icon: string;
  }>;
}
```

<details><summary>Example content (from home, key `advantages`)</summary>

```json
{
  "id": "advantages",
  "title": "<p>Our <span class='text-primary'>Advantages</span> and <span class='text-primary'>Priorities</span>…",
  "description": "<p>Toyota is a combination of reliability, durability, and innovation. We offer a wide range of vehi…",
  "cards": [
    {
      "title": "<p>Reliability</p>",
      "subtitle": "<p>The world's No.1 brand for trust and vehicle durability.</p>",
      "image": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/service-1 (dc72ddc1-c216-447a-baa2-34…",
      "icon": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/icon-1 (b278fe29-f07e-469b-b8b6-f7958…"
    },
    {
      "title": "<p>Official Service</p>",
      "subtitle": "<p>Certified Dealers and maintenance according to international standards.</p>",
      "image": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/service-2 (3bd3532b-546e-437a-a32d-38…",
      "icon": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/icon-2 (74f5165b-ab51-49eb-878d-4755f…"
    },
    "… 4 more items"
  ]
}
```

</details>

#### AlternatingImageText

Heading above a two-column grid of alternating text-and-image blocks.
Import: `@/components/sections/contents/alternating-image-text` · used by: history (`story`)

```ts
type AlternatingImageTextProps = {
  id?: string;
  title: string;
  items: Array<{
    description: string;
    image: string;
    mobileImage: string;
  }>;
}
```

<details><summary>Example content (from history, key `story`)</summary>

```json
{
  "title": "<p>Toyota is <span class='text-primary'>more</span> than a car</p>",
  "items": [
    {
      "description": "<p><strong>Toyota Central Asia</strong> is the official regional distributor of Toyota vehicles, gen…",
      "image": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/12345wrefwa4 (cb3fca71-6fca-45bc-aecd…",
      "mobileImage": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/12345wrefwa4 (e07da966-44b2-477e-a49c…"
    },
    {
      "description": "<p><strong>Toyota Central Asia</strong> is committed to strengthening the region’s automotive indust…",
      "image": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/12345678qwertyuiasdfghj222_1 (bb98390…",
      "mobileImage": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/12345678qwertyuiasdfghj222_1 (7045de6…"
    }
  ]
}
```

</details>

#### ArticleHeading

Left-aligned large page title with a light description paragraph, no imagery.
Import: `@/components/sections/contents/article-heading` · used by: legal-information (`heading`), tenant:uzbekistan (`heading`), tenant:turkmenistan (`heading`), tenant:tajikistan (`heading`)

```ts
type ArticleHeadingProps = {
  id?: string;
  title: string;
  description: string;
}
```

<details><summary>Example content (from legal-information, key `heading`)</summary>

```json
{
  "title": "<p>LEGAL INFORMATION</p>",
  "description": "<p>Before using the information posted on this website (hereinafter referred to as the \"Site\"), plea…"
}
```

</details>

#### ArticleSection

Simple section heading above rich long-form prose (justified HTML article body).
Import: `@/components/sections/contents/article-section` · used by: legal-information, tenant:uzbekistan, tenant:turkmenistan, tenant:tajikistan

```ts
type ArticleSectionProps = {
  id?: string;
  title: string;
  description: string;
}
```

#### BrochureDownload

Product/book image beside a white card with a red top accent, heading, material-type chips, a file download button and social links.
Import: `@/components/sections/contents/brochure-download` · used by: tenant:uzbekistan (`brochure`), tenant:turkmenistan (`brochure`), tenant:tajikistan (`brochure`)

```ts
type BrochureDownloadProps = {
  id?: string;
  title: string; // HTML allowed — `<br />` carries the designed line break. Rendered uppercase.
  description: string;
  image: string;
  imageAlt: string;
  imageAspectRatio: string; // `w/h` of the image asset — reserves its box before it loads.
  tags: Array<{
    label: string;
    url: string;
  }>;
  cta: {
    action: string;
    text?: string;
    url?: string;
    modalTitle?: string;
    modalButtonText?: string;
    extraPayload?: Record<string, unknown>;
    structureUrl?: string; // Structure JSON to open the modal's form with, overriding the tenant's own
    branchCompanyId?: string; // Identity company id — narrows the modal's dealer dropdown to that company.
  };
  socials: Array<{
    platform: string; // One of the `SOCIAL_ICONS` keys: facebook | linkedin | telegram | instagram | whatsapp.
    label: string; // Network name — also the link's accessible name.
    url: string;
  }>;
}
```

<details><summary>Example content (from tenant:uzbekistan, key `brochure`)</summary>

```json
{
  "id": "brochure",
  "title": "Download brochure<br />and other materials",
  "description": "Access all essential vehicle information and helpful materials in one convenient place. Download det…",
  "image": "/site-assets/uzbekistan/support/brochure-book.avif",
  "imageAlt": "Closed Toyota brand book with a red cover printed with repeating Toyota logos",
  "imageAspectRatio": "2230/2123",
  "tags": [
    {
      "label": "Catalogs",
      "url": "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
    },
    {
      "label": "Price Lists",
      "url": "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
    },
    "… 1 more items"
  ],
  "cta": {
    "action": "url",
    "text": "Download",
    "url": "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
  },
  "socials": [
    {
      "platform": "linkedin",
      "label": "LinkedIn",
      "url": "https://www.linkedin.com/company/toyota-central-asia/"
    },
    {
      "platform": "telegram",
      "label": "Telegram",
      "url": "https://t.me/tca_CAC"
    },
    "… 2 more items"
  ]
}
```

</details>

#### ColorPosition360

Colour picker for one model: a divided thumbnail strip of every finish over a stage that flips between the studio still and an on-demand interactive 360 model (model-viewer, swatch-driven repaint), beside a red-capped white panel with trim tabs, a spread swatch grid, prev/next arrows and the selected colour name, blurb and CTA.
Import: `@/components/sections/contents/color-position-360` · used by: tenant:uzbekistan (`colors`), tenant:turkmenistan (`colors`), tenant:tajikistan (`colors`)

```ts
type ColorPosition360Props = {
  id?: string;
  title: string;
  trims: Array<{
    name: string;
    colors: Array<{
      name: string;
      swatch: string; // Fill of the swatch chip.
      paintColor: string; // Body colour applied to the 3D model — any CSS colour.
      image: string; // Studio still of the car in this colour: the stage until 360 is opened,
      imageAlt: string;
      description: string;
    }>; // Colours offered on this trim — trims don't all share a palette.
  }>;
  cta: {
    action: string;
    text?: string;
    url?: string;
    modalTitle?: string;
    modalButtonText?: string;
    extraPayload?: Record<string, unknown>;
    structureUrl?: string; // Structure JSON to open the modal's form with, overriding the tenant's own
    branchCompanyId?: string; // Identity company id — narrows the modal's dealer dropdown to that company.
  };
  prevLabel: string;
  nextLabel: string;
  scrollColorsLabel: string;
  badge: {
    image: string;
    imageAlt: string;
    openLabel: string;
    closeLabel: string;
  };
  viewer: {
    modelSrc: string; // .glb path under public/.
    modelAlt: string;
    paintMaterials: string[]; // Model materials whose name starts with one of these get the paint colour.
    loadingLabel: string;
    unavailableLabel: string; // Shown in place of the badge when 3D can't run (no WebGL, failed fetch).
  };
}
```

#### ContactCards

Heading above a three-column grid of contact cards.
Import: `@/components/sections/contents/contact-cards` · used by: contacts (`cards`)

```ts
type ContactCardsProps = {
  id?: string;
  title: string;
  description: string;
  items: Array<{
    image: string;
    title: string;
    icons: string[];
    description: string;
    cta: {
      action: string;
      text?: string;
      url?: string;
      modalTitle?: string;
      modalButtonText?: string;
      extraPayload?: Record<string, unknown>;
      structureUrl?: string; // Structure JSON to open the modal's form with, overriding the tenant's own
      branchCompanyId?: string; // Identity company id — narrows the modal's dealer dropdown to that company.
    };
  }>;
}
```

<details><summary>Example content (from contacts, key `cards`)</summary>

```json
{
  "title": "<p>Partnership and media contacts <span class='text-primary'>Toyota</span></p>",
  "description": "<p>Toyota Central Asia ensures transparent and open communication with the media, corporate clients,…",
  "items": [
    {
      "image": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/12123513 3 copy (b68d3064-8e74-42b2-a…",
      "title": "<p>Media inquiries</p>",
      "icons": [
        "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/i-1-1 (effde707-6fc3-4f90-9a6b-07d5e5…",
        "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/i-1-2 (eda2b9ea-8e71-4aeb-8f52-310310…",
        "… 1 more items"
      ],
      "description": "<p>Official statements, press releases, interviews, and verified information about Toyota’s activiti…",
      "cta": {
        "action": "contactUs",
        "text": "Submit Request",
        "modalTitle": "Get Consultation",
        "modalButtonText": "Request"
      }
    },
    {
      "image": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/12123513 11 copy (b8441f92-e18c-419b-…",
      "title": "<p>B2B and partnerships</p>",
      "icons": [
        "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/i-2-1 (6390e4d4-6254-4406-93db-9ac908…",
        "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/i-2-2 (484cae37-e83e-4cfa-87aa-cefd24…",
        "… 1 more items"
      ],
      "description": "<p>Proposals for corporate procurement, dealer network development, and joint projects.</p>",
      "cta": {
        "action": "contactUs",
        "text": "Submit Request",
        "modalTitle": "Get Consultation",
        "modalButtonText": "Request"
      }
    },
    "… 1 more items"
  ]
}
```

</details>

#### ContactDetails

Heading with an image beside a branch info card (address, phone, hours) and a get-in-touch button.
Import: `@/components/sections/contents/contact-details` · used by: contacts (`details`)

```ts
type ContactDetailsProps = {
  id?: string;
  title: string;
  description: string;
  image: string;
}
```

<details><summary>Example content (from contacts, key `details`)</summary>

```json
{
  "title": "<p>Toyota <span class='text-primary'>Academy</span> Central Asia</p>",
  "description": "<p>Toyota Academy Central Asia is a modern training center in Tashkent, established to develop profe…",
  "image": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/12345678qwertyuiasdfghj222 (c3e28c40-…"
}
```

</details>

#### CountryCards

Heading with image banner, then a row of country info cards split by vertical dividers.
Import: `@/components/sections/contents/country-cards` · used by: home (`countries`)

```ts
type CountryCardsProps = {
  id?: string;
  title: string;
  description: string;
  image: string;
  mobileImage: string;
  items: Array<{
    title: string;
    description: string;
    banner: string;
    image: string;
    mobileImage: string;
    cta: {
      action: string;
      text?: string;
      url?: string;
      modalTitle?: string;
      modalButtonText?: string;
      extraPayload?: Record<string, unknown>;
      structureUrl?: string; // Structure JSON to open the modal's form with, overriding the tenant's own
      branchCompanyId?: string; // Identity company id — narrows the modal's dealer dropdown to that company.
    };
    information: string | number[][];
  }>;
}
```

<details><summary>Example content (from home, key `countries`)</summary>

```json
{
  "id": "countries",
  "title": "<p>Three countries - one <span class='text-primary'>TOYOTA</span></p>",
  "description": "<p><strong>Toyota </strong>is actively expanding its network in Central Asia, opening official branc…",
  "image": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/flags (cb47c969-09b5-469c-a8b2-9206b7…",
  "mobileImage": "",
  "items": [
    {
      "title": "<p>Turkmenistan</p>",
      "description": "<p>Toyota continues to grow confidently in Turkmenistan, delivering dependable vehicles, competitive…",
      "banner": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/frame (e2438bcc-9354-4dcf-8814-ba9d5c…",
      "image": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/camry222221212_1_1x copy12345е (64c35…",
      "mobileImage": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/camry_turk123_7892ca50_476e_4a96_b900…",
      "cta": {
        "action": "url",
        "text": "Turkmenistan",
        "url": "/soon"
      },
      "information": [
        [
          "Models",
          6
        ],
        [
          "Dealers",
          2
        ],
        "… 1 more items"
      ]
    },
    {
      "title": "<p>Uzbekistan</p>",
      "description": "<p>In Uzbekistan, Toyota offers a diverse model lineup, compelling deals, and expert service through…",
      "banner": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/frame_1216019408_1x (24024f86-13df-4e…",
      "image": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/lc_uzb1232 (cd7668bd-b046-4f3b-bbf3-c…",
      "mobileImage": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/lc_uzb1232MMM (c3a6742e-704a-4fd6-b47…",
      "cta": {
        "action": "url",
        "text": "Uzbekistan",
        "url": "https://uzbekistan.toyota-centralasia.com/ru"
      },
      "information": [
        [
          "Models",
          4
        ],
        [
          "Dealers",
          4
        ],
        "… 1 more items"
      ]
    },
    "… 1 more items"
  ]
}
```

</details>

#### CountryMap

Heading and text above an interactive country map with flags and CTA buttons, mobile/desktop variants.
Import: `@/components/sections/contents/country-map` · used by: dealers (`countryMap`)

```ts
type CountryMapProps = {
  id?: string;
  title: string;
  description: string;
  ctas: Array<{
    action: string;
    text?: string;
    url?: string;
    modalTitle?: string;
    modalButtonText?: string;
    extraPayload?: Record<string, unknown>;
    structureUrl?: string; // Structure JSON to open the modal's form with, overriding the tenant's own
    branchCompanyId?: string; // Identity company id — narrows the modal's dealer dropdown to that company.
  }>;
}
```

<details><summary>Example content (from dealers, key `countryMap`)</summary>

```json
{
  "title": "<p>Global <span class='text-primary'>quality.</span> Local <span class='text-primary'>presence.</spa…",
  "description": "<p>Toyota combines global quality standards with local trust, offering customers in Uzbekistan, Taji…",
  "ctas": [
    {
      "action": "url",
      "text": "Visit The Website",
      "url": "https://uzbekistan.toyota-centralasia.com/ru"
    },
    {
      "action": "url",
      "text": "Visit The Website",
      "url": "/soon"
    },
    "… 1 more items"
  ]
}
```

</details>

#### CurvedImageRow

Centered heading above a row of images arranged in a curved arc, each with icon and title.
Import: `@/components/sections/contents/curved-image-row` · used by: our-life (`milestones`)

```ts
type CurvedImageRowProps = {
  id?: string;
  title: string;
  description: string;
  items: Array<{
    image: string;
    icon: string;
    title: string;
  }>;
}
```

<details><summary>Example content (from our-life, key `milestones`)</summary>

```json
{
  "title": "<p>how we work <span class='text-primary'>every day</span></p>",
  "description": "<p>Meetings, negotiations, presentations, test drives, logistics — every day is filled with momentum…",
  "items": [
    {
      "image": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/card-c-1 (31d8caf1-746b-47e3-862b-047…",
      "icon": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/card-i-1 (90ac6d22-f313-4214-a14c-c3e…",
      "title": "<p>Meetings</p>"
    },
    {
      "image": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/124151351 (0ea30fbe-275c-4300-9976-3a…",
      "icon": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/153326262 (49acee2f-56ee-432a-afc0-e7…",
      "title": "<p>Negotiations</p>"
    },
    "… 3 more items"
  ]
}
```

</details>

#### DealerCards

Left-aligned heading above dealer cards (photo, right-aligned red accent bar, name, pinned address, outlined external-link button): desktop 3-up grid, mobile one-card carousel with dots.
Import: `@/components/sections/contents/dealer-cards` · used by: tenant:uzbekistan, tenant:turkmenistan, tenant:tajikistan

```ts
type DealerCardsProps = {
  id?: string;
  title: string;
  items: Array<{
    title: string;
    address: string;
    image: string;
    mobileImage?: string;
    imageAlt: string;
    cta: {
      action: string;
      text?: string;
      url?: string;
      modalTitle?: string;
      modalButtonText?: string;
      extraPayload?: Record<string, unknown>;
      structureUrl?: string; // Structure JSON to open the modal's form with, overriding the tenant's own
      branchCompanyId?: string; // Identity company id — narrows the modal's dealer dropdown to that company.
    };
  }>;
}
```

#### DesignHighlights

Exterior/interior showcase: a red-capped letterbox hero photo with a caption over its bottom-left corner, a row of four captioned feature photos that dim every sibling when one is hovered (and raise a red half-width belt on the hovered one), a justified intro paragraph, then a cross-fading photo slider with overlaid arrows whose prev/next also swap the red-capped white panel beside it, each slide carrying its own title, icon, blurb and red-ticked feature list.
Import: `@/components/sections/contents/design-highlights` · used by: tenant:uzbekistan (`design`), tenant:turkmenistan (`design`), tenant:tajikistan (`design`)

```ts
type DesignHighlightsProps = {
  id?: string;
  title: string;
  hero: {
    image: string;
    imageAlt: string;
    title: string; // Caption laid over the bottom-left of the wide hero photo.
  };
  cards: Array<{
    image: string;
    imageAlt: string;
    title: string;
  }>;
  description: string;
  slides: Array<{
    image: string;
    imageAlt: string;
    icon: string; // Red glyph tile in the panel's top-right corner.
    iconAlt: string;
    title: string;
    description: string;
    items: string[]; // Red-ticked bullet list — plain strings, one line each.
  }>; // Each slide carries its photo *and* the panel copy shown beside it.
  prevLabel: string;
  nextLabel: string;
}
```

#### IconListImage

Title, description and a row of icon boxes beside a large feature image (two-column).
Import: `@/components/sections/contents/icon-list-image` · used by: our-life (`values`)

```ts
type IconListImageProps = {
  id?: string;
  title: string;
  description: string;
  image: string;
  items: Array<{
    icon: string;
    title: string;
  }>;
}
```

<details><summary>Example content (from our-life, key `values`)</summary>

```json
{
  "title": "<p>At <strong>Toyota Central Asia</strong>, we believe that a company’s success begins with people.<…",
  "description": "<p>Every day we bring together effort, knowledge, and enthusiasm not just to sell cars, but to creat…",
  "image": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/toyota-people (b6841d0e-12e9-43b0-bd2…",
  "items": [
    {
      "icon": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/card-1 (bdec57a7-6576-429e-9b3a-93f3d…",
      "title": "<p>Knowledge</p>"
    },
    {
      "icon": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/card-2 (638e7f1b-a507-41a6-8b3b-cfe25…",
      "title": "<p>Effort</p>"
    },
    "… 1 more items"
  ]
}
```

</details>

#### IconTitleCards

Heading above a wrapped row of boxed cards, each with a shadowed icon and title.
Import: `@/components/sections/contents/icon-title-cards` · used by: vacancies (`workCards`)

```ts
type IconTitleCardsProps = {
  id?: string;
  title: string;
  description: string;
  items: Array<{
    icon: string;
    title: string;
  }>;
}
```

<details><summary>Example content (from vacancies, key `workCards`)</summary>

```json
{
  "id": "working-at-toyota",
  "title": "<p>Working at <span class='text-primary'>Toyota Central Asia</span></p>",
  "description": "<p>Working at Toyota Central Asia is an opportunity to become part of an international brand with st…",
  "items": [
    {
      "icon": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/i-1 (10b28150-4b39-4f9c-ab3e-b12b387c…",
      "title": "<p>Training and professional development programs</p>"
    },
    {
      "icon": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/i-2 (e519ce9d-2a18-47ab-bb17-d351904d…",
      "title": "<p>A transparent career growth system</p>"
    },
    "… 3 more items"
  ]
}
```

</details>

#### ImageBannerCta

Full-bleed image footer banner, white centered title/description, CTA button row, Toyota badge on top edge.
Import: `@/components/sections/contents/image-banner-cta` · used by: history (`forward`)

```ts
type ImageBannerCtaProps = {
  id?: string;
  title: string;
  description: string;
  image: string;
  mobileImage: string;
  ctas: Array<{
    text: string;
    url: string;
  }>;
}
```

<details><summary>Example content (from history, key `forward`)</summary>

```json
{
  "title": "<p>Moving <span class='text-primary'>forward</span> together</p>",
  "description": "<p>Toyota Central Asia continues to build a future where every resident of the region has access to …",
  "image": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/last_block_34e1407c_855d_4a68_a79e_4b…",
  "mobileImage": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/last_mob_d12613f1_7989_4678_b650_1710…",
  "ctas": [
    {
      "text": "Find a dealer",
      "url": "/dealers"
    },
    {
      "text": "Explore models",
      "url": "/models"
    },
    "… 1 more items"
  ]
}
```

</details>

#### ImageBannerLinks

Full-bleed image footer banner with centered title/description and LinkedIn + HeadHunter link buttons.
Import: `@/components/sections/contents/image-banner-links` · used by: vacancies (`viewVacancies`)

```ts
type ImageBannerLinksProps = {
  id?: string;
  title: string;
  description: string;
  image: string;
  mobileImage: string;
  linkedIn: {
    url: string;
    text: string;
  };
  hh: {
    url: string;
    text: string;
  };
}
```

<details><summary>Example content (from vacancies, key `viewVacancies`)</summary>

```json
{
  "title": "<p><strong>start your journey with Toyota</strong></p>",
  "description": "<p>At Toyota Central Asia, we are not just looking for employees — we are looking for like-minded pe…",
  "image": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/e-s (90c6eeea-cad7-41b0-bb7a-05103dd9…",
  "mobileImage": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/e-s-mobile (f8a70000-6507-4626-9a93-8…",
  "linkedIn": {
    "url": "https://www.linkedin.com/company/toyota-central-asia/?originalSubdomain=uz",
    "text": "View vacancies"
  },
  "hh": {
    "url": "https://hh.uz/employer/4073276",
    "text": "View vacancies"
  }
}
```

</details>

#### ImageBasedContent

Heading and paragraph with optional stat cards above a large full-width image.
Import: `@/components/sections/contents/image-based-content` · used by: hev (`history`)

```ts
type ImageBasedContentProps = {
  id?: string;
  title: string;
  description: string;
  image: string;
  imageAspect?: string;
  mobileImage?: string; // Separate image for small screens; omit to show `image` everywhere.
  mobileImageAspect?: string;
  imageAlt: string;
  cards?: Array<{
    value: string; // May contain inline HTML (e.g. gradient spans).
    description: string;
  }>;
}
```

<details><summary>Example content (from hev, key `history`)</summary>

```json
{
  "id": "hev-history",
  "title": "<span class=\"text-hev-gradient\">HISTORY</span> OF HYBRIDS",
  "description": "Toyota was the pioneer of hybrid technology. In 1997, with the launch of the Toyota Prius, it seemed…",
  "cards": [
    {
      "value": "20<span class=\"text-hev-gradient\">M+</span>",
      "description": "Number of hybrids sold worldwide"
    },
    {
      "value": "50<span class=\"text-hev-gradient\">%</span>",
      "description": "Less CO₂ vs gasoline vehicles"
    },
    "… 2 more items"
  ],
  "image": "/site-assets/main/hev/en-map.avif",
  "imageAspect": "6188/4180",
  "mobileImage": "/site-assets/main/hev/en-mobile-map.avif",
  "mobileImageAspect": "1568/6115",
  "imageAlt": "Timeline of Toyota hybrid models"
}
```

</details>

#### ImageLinedShowcase

Diagram with interactive line-connected hotspots plus a parts accordion (mobile) and cards grid (desktop).
Import: `@/components/sections/contents/image-lined-showcase` · used by: hev (`technology`)

```ts
type ImageLinedShowcaseProps = {
  id?: string;
  topBanner: string;
  topBannerAlt: string;
  title: string;
  description: string;
  desktopDiagram: string;
  desktopDiagramAspect?: string;
  mobileDiagram: string;
  mobileDiagramAspect?: string;
  diagramAlt: string;
  hotspots: Array<{
    key: string;
    icon: string;
    label: string; // May contain inline HTML (e.g. `<br/>`).
    isLeft?: boolean;
    isTopLined?: boolean;
    openedCoords: Partial<Record<"top" | "left" | "bottom" | "right", number>>;
    closedCoords: Partial<Record<"top" | "left" | "bottom" | "right", number>>;
    line: {
      x1: string;
      y1: string;
      x2: string;
      y2: string;
    };
  }>;
  parts: Array<{
    key: string;
    label: string;
    title: string;
    description: string;
    image: string;
  }>;
}
```

<details><summary>Example content (from hev, key `technology`)</summary>

```json
{
  "id": "hev-technology",
  "topBanner": "/site-assets/main/hev/l-t.avif",
  "topBannerAlt": "HEV — Hybrid Electric Vehicle",
  "title": "WHAT IS <span class=\"text-hev-gradient\">TOYOTA HYBRID</span> TECHNOLOGY?",
  "description": "<b>Toyota Hybrid Technology</b> is an intelligent system that combines a gasoline engine and an elec…",
  "desktopDiagram": "/site-assets/main/hev/en-hev-desktop-parts.avif",
  "desktopDiagramAspect": "6025/2592",
  "mobileDiagram": "/site-assets/main/hev/hev-mobile-parts.avif",
  "mobileDiagramAspect": "440/249",
  "diagramAlt": "HEV car cutaway",
  "hotspots": [
    {
      "key": "engine",
      "icon": "/site-assets/main/hev/hev-engine.avif",
      "label": "Engine",
      "isLeft": false,
      "isTopLined": false,
      "openedCoords": {
        "top": 15,
        "left": 10
      },
      "closedCoords": {
        "top": 15,
        "left": 8
      },
      "line": {
        "x1": "18%",
        "y1": "20%",
        "x2": "23%",
        "y2": "45%"
      }
    },
    {
      "key": "tire",
      "icon": "/site-assets/main/hev/hev-tire.avif",
      "label": "Power Split<br/>Device",
      "isLeft": false,
      "isTopLined": true,
      "openedCoords": {
        "left": 6,
        "bottom": 7
      },
      "closedCoords": {
        "left": 10,
        "bottom": 7
      },
      "line": {
        "x1": "15%",
        "y1": "82%",
        "x2": "28%",
        "y2": "68%"
      }
    },
    "… 3 more items"
  ],
  "parts": [
    {
      "key": "engine",
      "label": "Engine",
      "title": "Gasoline engine",
      "description": "the main source of power",
      "image": "/site-assets/main/hev/l-1.avif"
    },
    {
      "key": "motor",
      "label": "Motor",
      "title": "Electric motor",
      "description": "improves fuel efficiency",
      "image": "/site-assets/main/hev/l-2.avif"
    },
    "… 3 more items"
  ]
}
```

</details>

#### ImageLinkCards

Heading above image cards with a red accent bar and a bordered link button, mobile column / desktop 3-up grid.
Import: `@/components/sections/contents/image-link-cards` · used by: tenant:uzbekistan, tenant:turkmenistan, tenant:tajikistan

```ts
type ImageLinkCardsProps = {
  id?: string;
  title: string;
  items: Array<{
    title: string;
    image: string;
    mobileImage?: string;
    imageAlt: string;
    cta: {
      action: string;
      text?: string;
      url?: string;
      modalTitle?: string;
      modalButtonText?: string;
      extraPayload?: Record<string, unknown>;
      structureUrl?: string; // Structure JSON to open the modal's form with, overriding the tenant's own
      branchCompanyId?: string; // Identity company id — narrows the modal's dealer dropdown to that company.
    };
  }>;
}
```

#### ImageOverlayText

Centered heading above a wide image with uppercase subtitle and description overlaid on it.
Import: `@/components/sections/contents/image-overlay-text` · used by: vacancies (`showcase`)

```ts
type ImageOverlayTextProps = {
  id?: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  mobileImage: string;
}
```

<details><summary>Example content (from vacancies, key `showcase`)</summary>

```json
{
  "id": "philosophy",
  "title": "<p>The <span class='text-primary'>Kaizen</span> philosophy</p>",
  "subtitle": "<p>Kaizen is not just a word — it is the foundation of Toyota’s corporate culture.</p>",
  "description": "<p>At Toyota Central Asia, we value people, ideas, and growth. Every day is an opportunity to become…",
  "image": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/kaizen_37d2606e_1eb0_4fa3_9b2d_f00144…",
  "mobileImage": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/kaizen mon (397b36ec-c0d1-4b17-b358-c…"
}
```

</details>

#### ImageShowcaseCta

Full-bleed image showcase banner with centered title, description and a row of alternating CTA buttons.
Import: `@/components/sections/contents/image-showcase-cta` · used by: local (`showcase`), our-life (`showcase`)

```ts
type ImageShowcaseCtaProps = {
  id?: string;
  title: string;
  description: string;
  image: string;
  mobileImage: string;
  ctas: Array<{
    text: string;
    url: string;
  }>;
}
```

<details><summary>Example content (from local, key `showcase`)</summary>

```json
{
  "title": "<p>Toyota — <b>is about people and the meaning of movement</b></p>",
  "description": "<p>Our life is not only about cars. It is about people, purpose, and growth. If you share our values…",
  "image": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/13513613361 (e58adc13-88a5-48ca-bb49-…",
  "mobileImage": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/e-s-mobile (3fb8d485-248b-48a8-9bf8-b…",
  "ctas": [
    {
      "text": "Join the team",
      "url": "/vacancies?#resume-form"
    },
    {
      "text": "Vacancies",
      "url": "https://www.linkedin.com/company/toyota-central-asia/?originalSubdomain=uz"
    },
    "… 1 more items"
  ]
}
```

</details>

#### ModelBenefitsVideo

Why-this-model split: three red-belted badge cards (red icon tile + label) over a semibold lead line, a grey intro paragraph and a video teaser whose poster and play button open YouTube in a new tab, beside an oversized grey model wordmark the cut-out car photo stands in front of; below lg everything stacks with the wordmark/car pair last.
Import: `@/components/sections/contents/model-benefits-video` · used by: tenant:uzbekistan (`why`), tenant:turkmenistan (`why`), tenant:tajikistan (`why`)

```ts
type ModelBenefitsVideoProps = {
  id?: string;
  title: string;
  cards: Array<{
    icon: string; // Red tile artwork with the white glyph already baked into the asset.
    iconAlt: string;
    title: string;
  }>; // Three of them, side by side on every width.
  leadTitle: string;
  description: string;
  video: {
    poster: string;
    posterAlt: string;
    url: string; // Opens YouTube in a new tab — nothing is embedded in the page.
    playLabel: string; // Accessible name for the play control.
    title: string;
    description: string;
  };
  image: string; // Car cut-out with the oversized model wordmark behind it, baked in.
  imageAlt: string;
}
```

#### ModelPromo

Full-bleed model promo with side-aligned title, description, glassy stat pills and embedded request form.
Import: `@/components/sections/contents/model-promo` · used by: tenant:uzbekistan-promo (`camry`), tenant:uzbekistan-promo (`prado`), tenant:uzbekistan-promo (`lc300`)

```ts
type ModelPromoProps = {
  id?: string;
  vehicle: string;
  title: string;
  description: string;
  image: string;
  mobileImage: string;
  items: Array<{
    color: string;
    title: string;
    subTitle: string;
  }>;
  align: "left" | "right";
  pill?: boolean;
  form: {
    title: string;
    description: string;
    requiredMessage: string;
    acceptPolicyMessage: string;
    buttonText: string;
  };
  metrikaId: number;
  footer?: {
    links: Array<{
      title: string;
      href: string;
    }>;
    contactInfo: string;
  };
}
```

<details><summary>Example content (from tenant:uzbekistan-promo, key `camry`)</summary>

```json
{
  "id": "camry-section",
  "vehicle": "Toyota Camry Hybrid",
  "title": "TOYOTA CAMRY HYBRID",
  "description": "Представляем обновленную <b>Toyota Camry</b> – впечатляющий седан с гибридной установкой 5-го поколе…",
  "image": "/general-use/promo/r-2.avif",
  "mobileImage": "/general-use/promo/rm-2.avif",
  "items": [
    {
      "color": "#ffffff",
      "title": "8 лет",
      "subTitle": "Продленная гарантия на<br/>гибридную батарею:"
    },
    {
      "color": "#ffffff",
      "title": "до 20 тыс. км",
      "subTitle": "Бесплатное техническое<br/>обслуживание:"
    },
    "… 1 more items"
  ]
}
```

</details>

#### ModelVariantExplorer

Variant explorer: fading model slider (arrows, dots, thumbnails) and trim tabs sharing one index, beside a trim card with blurb, price, CTA and brochure link, over an expandable icon spec table (extra rows overlay on desktop) and four captioned link cards.
Import: `@/components/sections/contents/model-variant-explorer` · used by: tenant:uzbekistan, tenant:turkmenistan, tenant:tajikistan

```ts
type ModelVariantExplorerProps = {
  id?: string;
  title: string;
  description: string;
  modelName: string;
  wordmark: string; // Model logotype line under the CTA row, rendered as text.
  specsTitle: string;
  featuresTitleTemplate: string; // Contains `{trim}`, replaced with the active trim's name.
  priceLabel: string;
  showMoreLabel: string;
  showLessLabel: string;
  emptyValue: string;
  collapsedSpecsCount: number; // Spec rows visible before "show more" is pressed.
  prevLabel: string;
  nextLabel: string;
  cta: {
    action: string;
    text?: string;
    url?: string;
    modalTitle?: string;
    modalButtonText?: string;
    extraPayload?: Record<string, unknown>;
    structureUrl?: string; // Structure JSON to open the modal's form with, overriding the tenant's own
    branchCompanyId?: string; // Identity company id — narrows the modal's dealer dropdown to that company.
  };
  brochureCta: {
    action: string;
    text?: string;
    url?: string;
    modalTitle?: string;
    modalButtonText?: string;
    extraPayload?: Record<string, unknown>;
    structureUrl?: string; // Structure JSON to open the modal's form with, overriding the tenant's own
    branchCompanyId?: string; // Identity company id — narrows the modal's dealer dropdown to that company.
  };
  trims: Array<{
    name: string;
    image: string;
    imageAlt: string;
    features: string;
    price?: string;
    specs: Array<{
      icon: string;
      label: string;
      value: string;
    }>;
    href?: string;
  }>;
  activeTrim?: number;
  cards?: Array<{
    title: string;
    description: string;
    image: string;
    imageAlt: string;
    cta: {
      action: string;
      text?: string;
      url?: string;
      modalTitle?: string;
      modalButtonText?: string;
      extraPayload?: Record<string, unknown>;
      structureUrl?: string; // Structure JSON to open the modal's form with, overriding the tenant's own
      branchCompanyId?: string; // Identity company id — narrows the modal's dealer dropdown to that company.
    }; // The whole card is a stretched link, so this has to be an `url` action.
  }>; // Up to four: the first two sit under the specs card, the rest stack in
}
```

#### ModelsDetailPrice

Heading above a grid of price / learn-more cards, description and a centered CTA button.
Import: `@/components/sections/contents/models-detail-price` · used by: models (`detail`)

```ts
type ModelsDetailPriceProps = {
  id?: string;
  title: string;
  description: string;
  cta: {
    action: string;
    text?: string;
    url?: string;
    modalTitle?: string;
    modalButtonText?: string;
    extraPayload?: Record<string, unknown>;
    structureUrl?: string; // Structure JSON to open the modal's form with, overriding the tenant's own
    branchCompanyId?: string; // Identity company id — narrows the modal's dealer dropdown to that company.
  };
  items: Array<{
    title: string;
    subTitle: string;
    url: string;
    icon: string;
    image: string;
  }>;
}
```

<details><summary>Example content (from models, key `detail`)</summary>

```json
{
  "title": "<p>learn more about <span class='text-primary'>models</span> and <span class='text-primary'>prices</…",
  "cta": {
    "action": "consultation",
    "text": "Get Consultation",
    "modalTitle": "Get Consultation",
    "modalButtonText": "Submit"
  },
  "description": "To receive detailed information about available models, their availability, and current prices, plea…",
  "items": [
    {
      "title": "Uzbekistan",
      "subTitle": "Official Dealer Centers: 5",
      "url": "https://uzbekistan.toyota-centralasia.com/ru",
      "icon": "/models-page/assets/c-1-i.avif",
      "image": "/models-page/assets/c-1.avif"
    },
    {
      "title": "Tajikistan",
      "subTitle": "Official Dealer Centers: 2",
      "url": "/soon",
      "icon": "/models-page/assets/c-2-i.avif",
      "image": "/models-page/assets/c-2.avif"
    },
    "… 1 more items"
  ]
}
```

</details>

#### ModelsInterior

Heading with an interior image slider for the selected car model plus description (vehicles-API-driven).
Import: `@/components/sections/contents/models-interior` · used by: models

#### MosaicCards

Heading above a service mosaic: a tall featured tile (photo, title, text, red label) beside a bento of short photo/title/text tiles closed by a caption-less wide photo; below lg the featured tile and that photo stay pinned and the rest become a one-card-per-snap carousel with dots.
Import: `@/components/sections/contents/mosaic-cards` · used by: tenant:uzbekistan (`services`), tenant:turkmenistan (`services`), tenant:tajikistan (`services`)

```ts
type MosaicCardsProps = {
  id?: string;
  title: string;
  description: string;
  featured: {
    image: string;
    imageAlt: string;
    title: string;
    description: string;
    badge?: string; // Red label under the copy — the design only carries one, on the featured tile.
  }; // The tall tile holding column one across the first two rows.
  items: Array<{
    image: string;
    imageAlt: string;
    title: string;
    description: string;
    badge?: string; // Red label under the copy — the design only carries one, on the featured tile.
  }>; // The five short tiles: four fill columns 2-3, the fifth sits under the featured one.
  wideImage: {
    image: string;
    mobileImage: string;
    imageAlt: string;
  }; // Caption-less photo closing the last row across columns 2-3.
}
```

<details><summary>Example content (from tenant:uzbekistan, key `services`)</summary>

```json
{
  "id": "services",
  "title": "Customer <span class='text-primary'>support</span>",
  "description": "The Land Cruiser 300 1HEV combines a powerful hybrid powertrain (a gasoline V6 Twin Turbo and an ele…",
  "featured": {
    "image": "/site-assets/uzbekistan/service/card-periodic-maintenance.avif",
    "imageAlt": "Toyota technician in a branded cap checking a vehicle's steering at a service centre",
    "title": "Periodic maintenance",
    "description": "Scheduled maintenance according to Toyota's service plan",
    "badge": "Main service"
  },
  "items": [
    {
      "image": "/site-assets/uzbekistan/service/card-diagnostics.avif",
      "imageAlt": "Toyota specialist filling in a diagnostics sheet over an open engine bay",
      "title": "Diagnostics",
      "description": "Computer diagnostics with genuine Toyota equipment"
    },
    {
      "image": "/site-assets/uzbekistan/service/card-engine-transmission.avif",
      "imageAlt": "Toyota Land Cruiser engine bay with the V6 Twin Turbo unit",
      "title": "Engine &amp; transmission",
      "description": "Engine and gearbox repairs"
    },
    "… 3 more items"
  ],
  "wideImage": {
    "image": "/site-assets/uzbekistan/service/card-engine-block.avif",
    "mobileImage": "/site-assets/uzbekistan/service/card-engine-block-mobile.avif",
    "imageAlt": "Engine cylinder block on a stand in front of a Toyota raised on a lift"
  }
}
```

</details>

#### NumberedContents

Two-column: feature image beside a big-numbered (01, 02...) list of titled text items.
Import: `@/components/sections/contents/numbered-contents` · used by: hev (`warranty`)

```ts
type NumberedContentsProps = {
  id?: string;
  title: string;
  image: string;
  imageAspect?: string;
  imageAlt: string;
  items: Array<{
    title: string;
    description: string;
  }>;
}
```

<details><summary>Example content (from hev, key `warranty`)</summary>

```json
{
  "id": "warranty",
  "title": "HYBRID <span class=\"text-hev-gradient\">WARRANTY</span>",
  "image": "/site-assets/main/hev/hev-year.avif",
  "imageAspect": "2208/2307",
  "imageAlt": "HEV 8 Year Warranty",
  "items": [
    {
      "title": "8-YEAR COVERAGE",
      "description": "The hybrid system is protected for a full 8 years from the initial registration date, providing exte…"
    },
    {
      "title": "APPLIES TO HYBRID SYSTEM",
      "description": "Includes key components such as the battery pack, electric motor, inverter, and control modules."
    },
    "… 2 more items"
  ]
}
```

</details>

#### NumberedFaq

Full-width FAQ list with oversized red 01/02 numerals, divided question/answer rows and an optional button below.
Import: `@/components/sections/contents/numbered-faq` · used by: tenant:uzbekistan (`faq`), tenant:turkmenistan (`faq`), tenant:tajikistan (`faq`)

```ts
type NumberedFaqProps = {
  id?: string;
  title: string;
  items: Array<{
    title: string; // Question. HTML allowed so a keyword can carry the bold accent (`<strong>`).
    description: string;
  }>;
  toggle?: {
    moreText: string;
    lessText: string;
  }; // Labels for the expand/collapse button under the list. The button only
}
```

<details><summary>Example content (from tenant:uzbekistan, key `faq`)</summary>

```json
{
  "id": "faq",
  "title": "Frequently asked questions <span class='text-primary'>(FAQ)</span>",
  "items": [
    {
      "title": "How often should I <strong>service</strong> my vehicle?",
      "description": "We recommend servicing your vehicle every 10,000–15,000 km or at least once a year, depending on you…"
    },
    {
      "title": "How long does the <strong>warranty</strong> last?",
      "description": "Warranty duration depends on the vehicle and package selected, typically ranging from 1 to 5 years. …"
    },
    "… 3 more items"
  ],
  "toggle": {
    "moreText": "See more",
    "lessText": "Show less"
  }
}
```

</details>

#### NumberedFeatureList

Red label on a full-width rule above a half-viewport photo (edge-bleeding left, red accent on its inner edge) beside a heading and an ordered list of reasons led by oversized hairline 01/02 numerals; below lg the photo becomes a contained wide crop with the accent as a top bar and the copy stacks under it.
Import: `@/components/sections/contents/numbered-feature-list` · used by: tenant:uzbekistan (`why`), tenant:turkmenistan (`why`), tenant:tajikistan (`why`)

```ts
type NumberedFeatureListProps = {
  id?: string;
  label: string; // The section-opening heading, rendered by the shared SectionHeading.
  title: string; // Rich HTML — the design's two-line break comes from a `<br/>` in the content.
  image: string;
  mobileImage: string;
  imageAlt: string;
  items: Array<{
    title: string;
    description: string;
  }>;
}
```

<details><summary>Example content (from tenant:uzbekistan, key `why`)</summary>

```json
{
  "id": "why",
  "label": "TRUST",
  "title": "WHY<br/>TOYOTA <span class='text-primary'>SERVICE</span>",
  "image": "/site-assets/uzbekistan/service/why-desktop.avif",
  "mobileImage": "/site-assets/uzbekistan/service/why-mobile.avif",
  "imageAlt": "Toyota-certified technician tightening the wheel bolts of a lifted vehicle in a service centre works…",
  "items": [
    {
      "title": "Certified Toyota Technicians",
      "description": "All specialists hold official Toyota certification and take part in regular factory training program…"
    },
    {
      "title": "Genuine Toyota Parts",
      "description": "Only genuine Toyota spare parts with the official manufacturer's warranty"
    },
    "… 2 more items"
  ]
}
```

</details>

#### PhotoIconCards

Heading above a row of photo cards, each split from its copy by a red half-width belt and carrying a line icon, semibold title and short paragraph; two columns at md, four at lg, and a one-card-per-snap carousel with dots below md.
Import: `@/components/sections/contents/photo-icon-cards` · used by: tenant:uzbekistan (`warranty`), tenant:turkmenistan (`warranty`), tenant:tajikistan (`warranty`)

```ts
type PhotoIconCardsProps = {
  id?: string;
  title: string;
  description: string;
  items: Array<{
    image: string;
    imageAlt: string;
    icon: string; // Red line icon sitting above the title.
    iconAlt: string;
    title: string;
    description: string;
  }>;
}
```

<details><summary>Example content (from tenant:uzbekistan, key `warranty`)</summary>

```json
{
  "id": "warranty",
  "title": "<span class='text-primary'>Warranty</span>",
  "description": "The Land Cruiser 300 1HEV combines a powerful hybrid powertrain (a gasoline V6 Twin Turbo and an ele…",
  "items": [
    {
      "image": "/site-assets/uzbekistan/service/warranty-factory.avif",
      "imageAlt": "A hand holding a transparent shield with a check mark, symbolising the Toyota factory warranty",
      "icon": "/site-assets/uzbekistan/service/icon-warranty-factory.avif",
      "iconAlt": "Shield and wrench icon",
      "title": "Official factory warranty",
      "description": "Toyota provides a manufacturer's warranty that covers the vehicle's main units and assemblies for th…"
    },
    {
      "image": "/site-assets/uzbekistan/service/warranty-maintenance.avif",
      "imageAlt": "A hand in a red work glove giving a thumbs up",
      "icon": "/site-assets/uzbekistan/service/icon-warranty-maintenance.avif",
      "iconAlt": "Service sheet icon with completed maintenance checks",
      "title": "Warranty with regular servicing",
      "description": "The warranty stays in force only when maintenance is carried out at official Toyota dealers."
    },
    "… 2 more items"
  ]
}
```

</details>

#### QuoteBlock

Gray quote block with large quotation mark, quote text and attribution, above a car slider.
Import: `@/components/sections/contents/quote-block` · used by: history (`director`)

```ts
type QuoteBlockProps = {
  id?: string;
  title: string;
  subtitle: string;
  description: string;
}
```

<details><summary>Example content (from history, key `director`)</summary>

```json
{
  "title": "<p>We</p>",
  "subtitle": "<p>Message from the Head Director of Toyota Central Asia</p>",
  "description": "<p>do not just sell cars. We build trust, support sustainable development, and move forward together…"
}
```

</details>

#### QuoteCards

Heading and quote-marked intro above a grid of bordered cards with titles and bulleted lists.
Import: `@/components/sections/contents/quote-cards` · used by: local (`quotes`)

```ts
type QuoteCardsProps = {
  id?: string;
  title: string;
  description: string;
  items: Array<{
    title: string;
    description: string;
  }>;
}
```

<details><summary>Example content (from local, key `quotes`)</summary>

```json
{
  "title": "<p>philosophy and <span class='text-primary'>directions</span></p>",
  "description": "<p>We believe that innovation should serve society. Toyota Central Asia brings together technology, …",
  "items": [
    {
      "title": "<p>Ecology and environmental protection</p>",
      "description": "<ol><li data-list=\"bullet\"><span class=\"ql-ui\" contenteditable=\"false\"></span>Tree planting</li><li …"
    },
    {
      "title": "<p>Support for people and communities</p>",
      "description": "<ol><li data-list=\"bullet\"><span class=\"ql-ui\" contenteditable=\"false\"></span>Helping those in need<…"
    },
    "… 2 more items"
  ]
}
```

</details>

#### ResultCards

Heading with a testimonial card beside icon result/stat cards, separate mobile and desktop layouts.
Import: `@/components/sections/contents/result-cards` · used by: local (`results`)

```ts
type ResultCardsProps = {
  id?: string;
  title: string;
  description: string;
  testimonial: {
    title: string;
    subtitle: string;
    description: string;
    image: string;
  };
  cards: Array<{
    title: string;
    subtitle: string;
    footer: string;
    icon: string;
  }>;
}
```

<details><summary>Example content (from local, key `results`)</summary>

```json
{
  "title": "<p>RESULTS AND <span class='text-primary'>ACHIEVEMENTS</span></p>",
  "description": "<p>Each of our projects is not just an initiative, but a contribution to the sustainable development…",
  "testimonial": {
    "title": "<p>Hiroki Shukuya</p>",
    "subtitle": "<p>General Director</p>",
    "description": "<p><span style=\"color: rgb(68, 68, 68);\">Beyond cars, we care for our customers' world — participati…",
    "image": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/person-1 (351393ed0f0-10ce-4db5-8677-…"
  },
  "cards": [
    {
      "title": "<p>Planted over</p>",
      "subtitle": "<p>10000</p>",
      "footer": "<p>trees</p>",
      "icon": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/i-icons-1 (d83c906f-ae9d-4d75-8ed8-fe…"
    },
    {
      "title": "<p>Organized over</p>",
      "subtitle": "<p>50</p>",
      "footer": "<p>events</p>",
      "icon": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/i-icons-2 (11c82565-f4e3-4c67-8697-53…"
    },
    "… 1 more items"
  ]
}
```

</details>

#### SideImageCards

Left-aligned heading above horizontal cards — photo on the left, uppercase title, paragraph and chevron link on the right, and a red or blue accent belt down the far right edge; stacked on mobile, column-first 2×2 on desktop.
Import: `@/components/sections/contents/side-image-cards` · used by: tenant:uzbekistan (`warranty`), tenant:turkmenistan (`warranty`), tenant:tajikistan (`warranty`)

```ts
type SideImageCardsProps = {
  id?: string;
  title: string;
  items: Array<{
    image: string;
    imageAlt: string;
    title: string;
    description: string;
    accent: string; // Colour of the belt running down the card's right edge: `red` or `blue`.
    cta: {
      action: string;
      text?: string;
      url?: string;
      modalTitle?: string;
      modalButtonText?: string;
      extraPayload?: Record<string, unknown>;
      structureUrl?: string; // Structure JSON to open the modal's form with, overriding the tenant's own
      branchCompanyId?: string; // Identity company id — narrows the modal's dealer dropdown to that company.
    };
  }>;
}
```

#### SideImageText

Two-column layout: square image on one side, large title and paragraph on the other.
Import: `@/components/sections/contents/side-image-text` · used by: vacancies (`kaizen`)

```ts
type SideImageTextProps = {
  id?: string;
  title: string;
  description: string;
  image: string;
  mobileImage: string;
  imageAlt?: string; // Localized alt for the image — omit only when the image is decorative.
}
```

<details><summary>Example content (from vacancies, key `kaizen`)</summary>

```json
{
  "title": "<p>Kaizen (<span class='text-primary'>改善</span>)</p>",
  "description": "<p>A Japanese philosophy of continuous improvement.For Toyota, it is more than a method — it is a mi…",
  "image": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/k (df22912b-2f52-4150-a0ee-4ea9a2884c…",
  "mobileImage": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/k-m (48ea9654-3014-4ca1-bdf6-b91a8646…"
}
```

</details>

#### SimpleCards

Heading above a 2-3 column grid of simple cards with icon/image, title and description.
Import: `@/components/sections/contents/simple-cards` · used by: our-life (`benefits`)

```ts
type SimpleCardsProps = {
  id?: string;
  title: string;
  description: string;
  items: Array<{
    image: string;
    title: string;
    description: string;
  }>;
}
```

<details><summary>Example content (from our-life, key `benefits`)</summary>

```json
{
  "title": "<p>what <span class='text-primary'>unites</span> us</p>",
  "description": "",
  "items": [
    {
      "image": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/cc-1 (e730e176-5322-49dc-88a7-2773c17…",
      "title": "<p>Respect for people</p>",
      "description": "<p>We value every employee, customer, and partner, building relationships based on trust, support, a…"
    },
    {
      "image": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/cc-2 (e8df176a-5806-4946-a15c-a9419ae…",
      "title": "<p>Pursuit of excellence</p>",
      "description": "<p>We constantly evolve, seek the best solutions, and strive to exceed expectations in everything we…"
    },
    "… 4 more items"
  ]
}
```

</details>

#### SplitPhotoCards

Heading above a flush grid of cards split between a full-height photo down one edge and a copy column (red-dashed eyebrow, uppercase title, accent rule, sentence, two label pills on the bottom edge); every other card mirrors so photos land on the outer edges and the red belts meet over the middle seam, with the lead card's rule and pills in red; two columns from md, stacked below.
Import: `@/components/sections/contents/split-photo-cards` · used by: tenant:uzbekistan (`insurance`), tenant:turkmenistan (`insurance`), tenant:tajikistan (`insurance`)

```ts
type SplitPhotoCardsProps = {
  id?: string;
  title: string;
  items: Array<{
    image: string;
    imageAlt: string;
    tagline: string; // Letter-spaced eyebrow led by a short red dash.
    title: string; // May carry `<br />` where the design breaks the line by hand.
    description: string;
    tags: string[]; // Two label pills on the card's bottom edge.
    highlighted: boolean; // Red rule and red pills instead of grey — the design's lead card.
  }>;
}
```

<details><summary>Example content (from tenant:uzbekistan, key `insurance`)</summary>

```json
{
  "id": "insurance",
  "title": "Toyota <span class='text-primary'>insurance</span>",
  "items": [
    {
      "image": "/site-assets/uzbekistan/financing/insurance/osago-documents.avif",
      "imageAlt": "Hands holding car insurance documents and a calculator on a desk",
      "tagline": "Insurance",
      "title": "Mandatory insurance (OSAGO)",
      "description": "Issued right at purchase, covers third-party liability and provides legal protection on the road.",
      "tags": [
        "Included in the package",
        "Issued in 1 day"
      ],
      "highlighted": false
    },
    {
      "image": "/site-assets/uzbekistan/financing/insurance/kasko-land-cruiser-300.avif",
      "imageAlt": "White Toyota Land Cruiser 300 driving along a mountain road in autumn",
      "tagline": "Full protection",
      "title": "KASKO — full protection of your car",
      "description": "Protects your Toyota against damage, theft and natural disasters. Includes repairs with genuine part…",
      "tags": [
        "Theft and damage",
        "Genuine parts"
      ],
      "highlighted": false
    },
    "… 2 more items"
  ]
}
```

</details>

#### SteppedIconCards

Heading above a flush row of white cards (red top belt, title, pale oversized watermark icon, one sentence pinned to the bottom) that cascade one step lower each, closed by a titled paragraph directly under them; two columns at md, four cascading at xl, one-card-per-snap carousel with dots below md.
Import: `@/components/sections/contents/stepped-icon-cards` · used by: tenant:uzbekistan (`banks`), tenant:turkmenistan (`banks`), tenant:tajikistan (`banks`)

```ts
type SteppedIconCardsProps = {
  id?: string;
  title: string;
  items: Array<{
    icon: string; // Oversized pale watermark inside the card — decorative, so it takes no alt.
    title: string;
    description: string;
  }>;
  article: {
    title: string;
    description: string;
  }; // Titled paragraph that closes the section, tucked under the cards.
}
```

<details><summary>Example content (from tenant:uzbekistan, key `banks`)</summary>

```json
{
  "id": "banks",
  "title": "Partner <span class='text-primary'>bank</span> network",
  "items": [
    {
      "icon": "/site-assets/uzbekistan/financing/icon-partner-banks.avif",
      "title": "Reliable partner banks",
      "description": "We strive to find solutions as fast as possible and keep you informed at every step."
    },
    {
      "icon": "/site-assets/uzbekistan/financing/icon-rates.avif",
      "title": "Favorable rates",
      "description": "Special interest rates for Toyota buyers at official dealerships."
    },
    "… 2 more items"
  ],
  "article": {
    "title": "Financing from partner banks",
    "description": "We cooperate with leading partner banks to offer favorable credit and installment terms when purchas…"
  }
}
```

</details>

### sliders

#### AutoScrollCards

Centered heading above an auto-scrolling horizontal strip of image cards with titles.
Import: `@/components/sections/sliders/auto-scroll-cards` · used by: local (`initiatives`)

```ts
type AutoScrollCardsProps = {
  id?: string;
  title: string;
  description: string;
  items: Array<{
    title: string;
    subtitle: string;
    description: string;
    image: string;
  }>;
}
```

<details><summary>Example content (from local, key `initiatives`)</summary>

```json
{
  "title": "<p>local <span class='text-primary'>initiatives</span></p>",
  "description": "<p>Every day we bring together efforts, knowledge, and enthusiasm not just to sell cars, but to crea…"
}
```

</details>

#### CardCarousel

Looping center-focused card carousel riding a wavy belt line, with heading, progress bar and caption text.
Import: `@/components/sections/sliders/card-carousel`

```ts
type CardCarouselProps = {
  id?: string;
  title: string;
  items: Array<{
    title: string;
    subtitle: string;
    description: string;
    footer: string;
    image: string;
  }>;
}
```

#### ExpandingHorizons

Fixed foreground image over auto-rotating background slides, with subtitle, text, country flags and stat boxes.
Import: `@/components/sections/sliders/expanding-horizons` · used by: history (`expandingHorizons`)

```ts
type ExpandingHorizonsProps = {
  id?: string;
  title: string;
  subtitle: string;
  description: string;
  foregroundImage: string;
  backgrounds: string[];
  stats: Array<{
    icon: string;
    title: string;
  }>;
}
```

<details><summary>Example content (from history, key `expandingHorizons`)</summary>

```json
{
  "title": "<p>Toyota today — an important part of the <span class='text-primary'>region</span></p>",
  "subtitle": "<p>expanding horizons</p>",
  "description": "<p>We continue to grow by implementing modern technologies, expanding our network, and caring for th…",
  "foregroundImage": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/main (d5eb37f1-5a09-4e67-913b-ed5db94…",
  "backgrounds": [
    "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/adudh (7357feb9-eea4-42fb-878c-a73482…",
    "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/tash 2 (ef0075d9-c6b5-4c66-a234-09cc6…",
    "… 1 more items"
  ],
  "stats": [
    {
      "icon": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/card-1 (42246419-ffa7-4aee-bd3f-66608…",
      "title": "<p>Dealer</p><p>centers</p>"
    },
    {
      "icon": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/card-2 (8a938060-f8fb-4ed7-8be3-d8335…",
      "title": "<p>Local</p><p>partners</p>"
    },
    "… 2 more items"
  ]
}
```

</details>

#### HistoryCarousel

Import: `@/components/sections/sliders/history-carousel` · used by: history (`timeline`), tenant:uzbekistan (`timeline`), tenant:turkmenistan (`timeline`), tenant:tajikistan (`timeline`)

```ts
type HistoryCarouselProps = {
  id?: string;
  title: string;
  tenantId?: string; // Website tenant id — the route-group folder name (`tajikistan`, `uzbekistan`, …). Omitted on
  locale: string;
}
```

<details><summary>Example content (from history, key `timeline`)</summary>

```json
{
  "title": "<p>THE BEGINNING OF OUR <span class='text-primary'>PATH</span></p>"
}
```

</details>

#### MarqueeGallery

Heading above two rows of images auto-scrolling as an opposing marquee; the cards come from the CMS (Galleries → Scrolling Gallery).
Import: `@/components/sections/sliders/marquee-gallery` · used by: history (`pride`), tenant:uzbekistan (`events`), tenant:turkmenistan (`events`), tenant:tajikistan (`events`)

```ts
type MarqueeGalleryProps = {
  id?: string;
  title: string;
  description: string;
  tenantId?: string;
  locale: string;
}
```

<details><summary>Example content (from history, key `pride`)</summary>

```json
{
  "title": "<p>OUR <span class='text-primary'>PRIDE</span></p>",
  "description": "<p>A collection of historic and landmark events — from the earliest launches to large-scale engageme…"
}
```

</details>

#### MileageTimeline

Clickable mileage-interval track (1K…100K) that scrolls horizontally and keeps the selection centred, above a detail card listing that interval's service scope as chips.
Import: `@/components/sections/sliders/mileage-timeline` · used by: tenant:uzbekistan (`mileage`), tenant:turkmenistan (`mileage`), tenant:tajikistan (`mileage`)

```ts
type MileageTimelineProps = {
  id?: string;
  title: string;
  description: string;
  kmSuffix: string; // Caption under every track figure, e.g. "км".
  intervals: Array<{
    value: string; // Figure on the track and the card's large numeral, e.g. "50".
    unit: string; // Unit right after the value — smaller on the card, e.g. "K".
    heading: string;
    description: string;
    services: string[];
  }>;
}
```

<details><summary>Example content (from tenant:uzbekistan, key `mileage`)</summary>

```json
{
  "id": "mileage",
  "title": "Maintenance by <span class='text-primary'>mileage</span>",
  "description": "Advice and support are provided by specialists trained to Toyota standards. That guarantees accurate…",
  "kmSuffix": "km",
  "intervals": [
    {
      "value": "1",
      "unit": "K",
      "heading": "MINOR SERVICE — <span class='text-primary font-semibold'>1,000</span> KM",
      "description": "Inspection of a new vehicle, fluid level checks and re-torquing of all fasteners",
      "services": [
        "Body inspection",
        "Fluid check",
        "… 2 more items"
      ]
    },
    {
      "value": "10",
      "unit": "K",
      "heading": "SCHEDULED SERVICE — <span class='text-primary font-semibold'>10,000</span> KM",
      "description": "Engine oil and oil filter change, brake system and tyre inspection",
      "services": [
        "Engine oil change",
        "Oil filter change",
        "… 2 more items"
      ]
    },
    "… 9 more items"
  ]
}
```

</details>

#### ModelLineupCards

Heading and justified intro above a snapping slider of model cards (photo gallery with dash controls, red accent belt, name, blurb, 3-column icon spec grid, starting price and CTA); four cards per view on wide desktops with arrows outside the container, one per view with dots on mobile.
Import: `@/components/sections/sliders/model-lineup-cards` · used by: tenant:uzbekistan, tenant:turkmenistan, tenant:tajikistan

```ts
type ModelLineupCardsProps = {
  id?: string;
  title: string;
  description: string;
  priceLabel: string; // Small word in front of every card price ("от").
  prevLabel: string;
  nextLabel: string;
  items: Array<{
    title: string;
    description: string;
    images: Array<{
      image: string;
      imageAlt: string;
    }>; // Two or more images turn the card photo into a gallery with dash controls.
    specs: Array<{
      icon: string;
      label: string;
    }>;
    price: string;
    cta: {
      action: string;
      text?: string;
      url?: string;
      modalTitle?: string;
      modalButtonText?: string;
      extraPayload?: Record<string, unknown>;
      structureUrl?: string; // Structure JSON to open the modal's form with, overriding the tenant's own
      branchCompanyId?: string; // Identity company id — narrows the modal's dealer dropdown to that company.
    };
  }>;
}
```

#### ModelSpecCards

Centered heading and text above an edge-to-edge strip of model cards (photo, red accent bar, name, icon spec rows, CTA); desktop auto-scrolls, pausing and scaling the hovered card, mobile snaps one card at a time with arrows and dots.
Import: `@/components/sections/sliders/model-spec-cards` · used by: tenant:uzbekistan, tenant:turkmenistan, tenant:tajikistan

```ts
type ModelSpecCardsProps = {
  id?: string;
  title: string;
  description: string;
  items: Array<{
    title: string;
    image: string;
    imageAlt: string;
    specs: Array<{
      icon: string; // Root-relative path to the row's icon (decorative — the label carries the meaning).
      label: string;
      value: string;
    }>;
    cta: {
      action: string;
      text?: string;
      url?: string;
      modalTitle?: string;
      modalButtonText?: string;
      extraPayload?: Record<string, unknown>;
      structureUrl?: string; // Structure JSON to open the modal's form with, overriding the tenant's own
      branchCompanyId?: string; // Identity company id — narrows the modal's dealer dropdown to that company.
    };
  }>;
}
```

#### ModelsList

Car-model picker strip that swaps detailed model info and variants below it (vehicles-API-driven).
Import: `@/components/sections/sliders/models-list` · used by: models (`list`)

```ts
type ModelsListProps = {
  id?: string;
  title: string;
}
```

<details><summary>Example content (from models, key `list`)</summary>

```json
{
  "id": "models-list",
  "title": "<p>Model <span class='text-primary'>Range</span></p>"
}
```

</details>

#### ProfileSlider

Auto-rotating profile/quote cards with photo, name and quote, prev/next arrows and watermark quote marks.
Import: `@/components/sections/sliders/profile-slider` · used by: our-life (`profiles`)

```ts
type ProfileSliderProps = {
  id?: string;
  title: string;
  description: string;
  profiles: Array<{
    title: string;
    subtitle: string;
    description: string;
    image: string;
  }>;
}
```

<details><summary>Example content (from our-life, key `profiles`)</summary>

```json
{
  "title": "<p>what <span class='text-primary'>our colleagues</span> say</p>",
  "description": "",
  "profiles": [
    {
      "title": "<p>Hiroki Shukuya</p>",
      "subtitle": "<p>Chief Executive Officer</p>",
      "description": "<p>Toyota in Central Asia is just the beginning of a great journey, and I see enormous potential for…",
      "image": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/SHUK (b6569563-7cc1-4923-8ee3-8cfb16b…"
    },
    {
      "title": "<p>Timur Khakimov</p>",
      "subtitle": "<p>Deputy Chief Operation Officer, Network Development</p>",
      "description": "<p>Our dealer network in Central Asia is more than just sales points — it's a bridge between Toyota …",
      "image": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/TK (ca4aba93-1a29-4e44-b5fe-e680947f2…"
    },
    "… 7 more items"
  ]
}
```

</details>

#### PromoVideoSlider

Center-focused slider of model video posters with play icon, dot pagination and a synced heading/description panel below.
Import: `@/components/sections/sliders/promo-video-slider` · used by: tenant:uzbekistan (`promo`), tenant:turkmenistan (`promo`), tenant:tajikistan (`promo`)

```ts
type PromoVideoSliderProps = {
  id?: string;
  title: string;
  items: Array<{
    modelWordmark: string;
    posterImage: string;
    mobilePosterImage?: string;
    videoUrl?: string;
    caption: string;
    heading: string;
    description: string;
  }>;
}
```

<details><summary>Example content (from tenant:uzbekistan, key `promo`)</summary>

```json
{
  "id": "promo-models",
  "title": "<span>Models </span><span class='text-primary'>promo</span>"
}
```

</details>

### galleries

#### MosaicGallery

Hero title card over bg image, then an uneven mosaic of clickable photo tiles with a see-more lightbox.
Import: `@/components/sections/galleries/mosaic-gallery` · used by: hev (`gallery`)

```ts
type MosaicGalleryProps = {
  id?: string;
  title: string;
  heroBg: string;
  imageOne?: string;
  imageOneAlt?: string;
  imageTwo?: string;
  imageTwoAlt?: string;
  heroHeading: string;
  heroSubtitle: string;
  seeMore: string;
  images: string[];
  mobileImages?: string[];
}
```

<details><summary>Example content (from hev, key `gallery`)</summary>

```json
{
  "id": "hev-gallery",
  "title": "HYBRID MAKES <span class=\"text-hev-gradient\">LIFE EASIER</span>",
  "heroBg": "/site-assets/main/hev/4-bg.avif",
  "imageOne": "/toyota-icon.avif",
  "imageOneAlt": "Toyota",
  "imageTwo": "/site-assets/main/hev/hev-light.avif",
  "imageTwoAlt": "HEV",
  "heroHeading": "HYBRID IS THE FUTURE THAT IS ALREADY HERE",
  "heroSubtitle": "What was once the future is today simply part of our everyday life",
  "seeMore": "See more photos"
}
```

</details>

#### PhotoGrid

Heading above a responsive photo grid with descriptive text, distinct mobile and desktop layouts.
Import: `@/components/sections/galleries/photo-grid` · used by: local (`gallery`)

```ts
type PhotoGridProps = {
  id?: string;
  title: string;
  description1: string;
  description2: string;
  images: string[];
  mobileImages: string[];
}
```

<details><summary>Example content (from local, key `gallery`)</summary>

```json
{
  "title": "<p>gallery of <span class='text-primary'>events</span></p>",
  "description1": "<p>Each photograph captures a fragment of kindness and sincere involvement.<br/>These are moments wh…",
  "description2": "<p>We support those who need help, inspire children to protect nature and believe in kindness. Each …"
}
```

</details>

#### RectangularGrid

Heading above a neat rectangular tiled photo grid with auto-cycling images and a see-more modal.
Import: `@/components/sections/galleries/rectangular-grid` · used by: vacancies (`grid`)

```ts
type RectangularGridProps = {
  id?: string;
  title: string;
  description: string;
  videoImages: string[];
  squareImages: string[];
  mobileImages: string[];
}
```

<details><summary>Example content (from vacancies, key `grid`)</summary>

```json
{
  "title": "<p>Development and <span class='text-primary'>training</span></p>",
  "description": "<p>Toyota Central Asia actively supports employee learning. We conduct internal trainings and course…"
}
```

</details>

#### ScatteredGallery

Artfully scattered collage of auto-cycling photos with floating captions and a see-more lightbox.
Import: `@/components/sections/galleries/scattered-gallery` · used by: our-life (`gallery`)

```ts
type ScatteredGalleryProps = {
  id?: string;
  title: string;
  description: string;
  videoImages: string[];
  squareImages: string[];
  mobileImages: string[];
  comments: string[];
}
```

<details><summary>Example content (from our-life, key `gallery`)</summary>

```json
{
  "title": "<p>Life Outside the <span class='text-primary'>Office</span></p>",
  "description": "<p>We grow and develop together, sharing not only professional achievements but also important indus…",
  "comments": [
    "<p>Launches of training programs and educational initiatives for team development.</p>",
    "<p>Test drives and industry events where innovation meets real-world experience.</p>",
    "… 3 more items"
  ]
}
```

</details>

### comparisons

#### TabbedComparison

Model tabs drive a side-by-side hybrid-vs-petrol comparison with stat boxes and a features grid below.
Import: `@/components/sections/comparisons/tabbed-comparison` · used by: hev (`comparison`)

```ts
type TabbedComparisonProps = {
  id?: string;
  texts: {
    sectionTitle: string;
    reserveTestDrive: string;
    bookNow: string;
    vs: string;
    fuelLabel: string;
    powerLabel: string;
  };
  icons: {
    fuel: string;
    power: string;
    hevLight: string;
    hevDark: string;
    gasoline: string;
  };
  features: Array<{
    image: string;
    title: string;
    content: string;
  }>;
  models: Array<{
    code: string;
    name: string;
    tabImage: string;
    whiteIcon: string;
    blackIcon: string;
    hybrid: {
      image: string;
      badge: string;
      title: string;
      subtitle: string;
      pill?: string;
      fuel: {
        value: string;
        unit: string;
        delta?: string;
      };
      power: {
        value: string;
        unit: string;
        delta?: string;
      };
    };
    petrol: {
      image: string;
      badge: string;
      title: string;
      subtitle: string;
      pill?: string;
      fuel: {
        value: string;
        unit: string;
        delta?: string;
      };
      power: {
        value: string;
        unit: string;
        delta?: string;
      };
    };
  }>;
}
```

<details><summary>Example content (from hev, key `comparison`)</summary>

```json
{
  "id": "compare",
  "texts": {
    "sectionTitle": "<span style=\"color:#004280;\">Hybrid</span> vs. Gasoline Models",
    "reserveTestDrive": "Reserve a Test-Drive",
    "bookNow": "Book Now",
    "vs": "VS",
    "fuelLabel": "FUEL",
    "powerLabel": "POWER"
  },
  "icons": {
    "fuel": "/site-assets/main/hev/fuel-icon.avif",
    "power": "/site-assets/main/hev/power-icon.avif",
    "hevLight": "/site-assets/main/hev/hev-light.avif",
    "hevDark": "/site-assets/main/hev/hev-dark.avif",
    "gasoline": "/site-assets/main/hev/gasoline.avif"
  },
  "features": [
    {
      "image": "/site-assets/main/hev/efficiency-list.avif",
      "title": "FUEL EFFICIENCY",
      "content": "<ul><li><strong>Up to 30–50% fuel savings</strong></li><li>Engine shuts off in traffic jams</li><li>…"
    },
    {
      "image": "/site-assets/main/hev/power-list.avif",
      "title": "POWER",
      "content": "<ul><li><strong>Instant torque from a standstill</strong></li><li>Fast and smooth acceleration</li><…"
    },
    "… 1 more items"
  ],
  "models": [
    {
      "code": "camry",
      "name": "Camry",
      "whiteIcon": "/site-assets/main/hev/camry-white-icon-name.avif",
      "blackIcon": "/site-assets/main/hev/camry-black-icon-name.avif",
      "tabImage": "/site-assets/main/hev/camry-card.avif",
      "hybrid": {
        "image": "/site-assets/main/hev/camry-hev.avif",
        "badge": "HEV",
        "title": "CAMRY",
        "subtitle": "HYBRID",
        "pill": "No charging needed",
        "fuel": {
          "value": "5.0",
          "unit": "l/100 km",
          "delta": "-40% vs petrol"
        },
        "power": {
          "value": "225",
          "unit": "hp",
          "delta": "+30% vs petrol"
        }
      },
      "petrol": {
        "image": "/site-assets/main/hev/camry-petrol.avif",
        "badge": "GASOLINE",
        "title": "CAMRY",
        "subtitle": "2.5 <span style=\"color: #F30000 !important;\">PETROL</span>",
        "fuel": {
          "value": "8.0",
          "unit": "l/100 km"
        },
        "power": {
          "value": "204",
          "unit": "hp"
        }
      }
    },
    {
      "code": "rav4",
      "name": "RAV4",
      "whiteIcon": "/site-assets/main/hev/rav4-white-icon-name.avif",
      "blackIcon": "/site-assets/main/hev/rav4-black-icon-name.avif",
      "tabImage": "/site-assets/main/hev/rav4-card.avif",
      "hybrid": {
        "image": "/site-assets/main/hev/rav4-hev.avif",
        "badge": "HEV",
        "title": "RAV4",
        "subtitle": "HYBRID",
        "pill": "No charging needed",
        "fuel": {
          "value": "4.5",
          "unit": "l/100 km",
          "delta": "-40% vs petrol"
        },
        "power": {
          "value": "226",
          "unit": "hp",
          "delta": "+11% vs petrol"
        }
      },
      "petrol": {
        "image": "/site-assets/main/hev/rav4-gasoline.avif",
        "badge": "GASOLINE",
        "title": "RAV4",
        "subtitle": "2.0 <span style=\"color: #F30000 !important;\">PETROL</span>",
        "fuel": {
          "value": "7.5",
          "unit": "l/100 km"
        },
        "power": {
          "value": "203",
          "unit": "hp"
        }
      }
    },
    "… 1 more items"
  ]
}
```

</details>

### lists

#### TabbedCards

Centered heading with tabs that switch between grouped grids of profile cards.
Import: `@/components/sections/lists/tabbed-cards` · used by: our-life (`managers`)

```ts
type TabbedCardsProps = {
  id?: string;
  title: string;
  description: string;
  tabs: Array<{
    label: string;
    ungrouped: Array<{
      title: string;
      subtitle: string;
      description: string;
      image: string;
    }>;
    groups: Array<{
      title: string;
      cards: Array<{
        title: string;
        subtitle: string;
        description: string;
        image: string;
      }>;
    }>;
  }>;
}
```

<details><summary>Example content (from our-life, key `managers`)</summary>

```json
{
  "title": "<p>faces of <span class='text-primary'>toyota</span></p>",
  "description": "<p>Every day we unite our efforts, knowledge, and enthusiasm to not just sell cars, but to create a …",
  "groupHeadings": [
    {
      "match": "Department heads of Toyota Central Asia in Tashkent.",
      "html": "<p>Department heads of <span class=\"text-primary\">Toyota Central Asia</span> in Tashkent.</p>"
    }
  ]
}
```

</details>

### collections

#### DealersList

Heading above a dealer directory grouped by country, listing branch cards (CMS-driven).
Import: `@/components/sections/collections/dealers-list` · used by: dealers (`list`)

```ts
type DealersListProps = {
  id?: string;
  title: string;
  description: string;
}
```

<details><summary>Example content (from dealers, key `list`)</summary>

```json
{
  "title": "<p>Toyota <span class='text-primary'>unites</span> the region</p>",
  "description": "<p>Pick up your <span class='text-primary'>Toyota</span> from your nearest dealership</p>"
}
```

</details>

#### NewsFeed

Heading above a swipeable carousel of latest news cards (CMS-driven) with dot navigation.
Import: `@/components/sections/collections/news-feed` · used by: home (`news`)

```ts
type NewsFeedProps = {
  id?: string;
  title: string;
  description: string;
  tenantId?: string;
}
```

<details><summary>Example content (from home, key `news`)</summary>

```json
{
  "id": "news",
  "title": "<p>Company <span class='text-primary'>News</span> Feed</p>",
  "description": "<p>This section showcases Toyota’s major initiatives, innovative solutions, and strategic projects. …"
}
```

</details>

#### NewsGrid

Paginated news grid from content JSON: a wide lead article plus card cells (compact scroll list on mobile), each opening a single-article modal.
Import: `@/components/sections/collections/news-grid` · used by: tenant:uzbekistan (`news`), tenant:uzbekistan (`news`), tenant:turkmenistan (`news`), tenant:turkmenistan (`news`), tenant:tajikistan (`news`), tenant:tajikistan (`news`)

```ts
type NewsGridProps = {
  id?: string;
  title: string;
  description?: string;
  tenantId?: string;
  locale: string;
}
```

<details><summary>Example content (from tenant:uzbekistan, key `news`)</summary>

```json
{
  "id": "news",
  "title": "<span>Country </span><span class='text-primary'>news</span>"
}
```

</details>

### maps

#### DealerLocation

One content-driven dealer on a Leaflet map with its card permanently open beside the pin, next to a contact panel (country + flag, address/phone/email/hours rows, Google Maps directions button); below lg the map is dropped for the dealership photo.
Import: `@/components/sections/maps/dealer-location` · used by: tenant:uzbekistan, tenant:turkmenistan, tenant:tajikistan

```ts
type DealerLocationProps = {
  id?: string;
  title: string; // Section heading — the dealer name.
  description: string; // Intro paragraph under the heading (HTML).
  branches: Array<{
    name: string; // Dealer name — the card's heading.
    city: string; // City line under the name, e.g. "Ташкент (Узбекистан)".
    description: string; // Short blurb under the city line.
    image: string;
    imageAlt: string;
    id: string; // Identity branch id — the React key and the marker's identity.
    latitude?: number;
    longitude?: number;
    details: Array<{
      label: string;
      value: string;
      href?: string; // Optional link for the value — `tel:` for phones, `mailto:` for emails.
    }>; // The panel's rows while this branch is the active one.
    directionsQuery?: string; // Address Google is asked to search for when the branch carries no
  }>; // Every branch of this dealer, head office first: the map frames them all and
  flag: string; // Blob-hosted `general-use` flag, e.g. "/general-use/taj-flag.avif".
  flagAlt: string;
  image: string; // Head-office photo — standing in for the map below `lg`.
  imageAlt: string;
  zoom: number; // Zoom used when the dealer has a single branch; ignored when it has more.
  directionsText: string; // Label of the directions button — the link itself is built per branch.
}
```

#### DealersMap

Heading above an interactive Leaflet map plotting dealer branches by country, with description text.
Import: `@/components/sections/maps/dealers-map` · used by: dealers (`findMap`)

```ts
type DealersMapProps = {
  id?: string;
  title: string;
  description: string;
}
```

<details><summary>Example content (from dealers, key `findMap`)</summary>

```json
{
  "title": "<p>Find your <span class='text-primary'>Toyota Center</span></p>",
  "description": "<p>Use the interactive map to easily find the nearest official Toyota dealer. Select a country and c…"
}
```

</details>

### forms

#### ApplicationForm

Job-application section with title, embedded form and LinkedIn/HeadHunter links (only if vacancies exist).
Import: `@/components/sections/forms/application-form` · used by: vacancies (`form`)

```ts
type ApplicationFormProps = {
  id?: string;
  title: string;
  description: string;
  formTitle: string;
  formSubtitle: string;
  formButtonText: string;
  linkedIn: {
    url: string;
    text: string;
  };
  hh: {
    url: string;
    text: string;
  };
}
```

<details><summary>Example content (from vacancies, key `form`)</summary>

```json
{
  "id": "resume-form",
  "title": "<p>I want to work</p>",
  "description": "<p>Explore current Toyota Central Asia vacancies on our official pages.<br/><br/>We are constantly l…",
  "formTitle": "Fill out the form",
  "formSubtitle": "Our HR specialists will contact you",
  "formButtonText": "Send Application",
  "linkedIn": {
    "url": "https://www.linkedin.com/company/toyota-central-asia/?originalSubdomain=uz",
    "text": "View vacancies"
  },
  "hh": {
    "url": "https://hh.uz/employer/4073276",
    "text": "View vacancies"
  }
}
```

</details>

#### DetailedInquiryForm

Inquiry section pairing title, description and CTAs with an embedded detailed contact form.
Import: `@/components/sections/forms/detailed-inquiry-form` · used by: contacts (`form`), tenant:uzbekistan (`form`), tenant:turkmenistan (`form`), tenant:tajikistan (`form`)

```ts
type DetailedInquiryFormProps = {
  id?: string;
  title: string;
  description: string;
  formTitle: string;
  formSubtitle: string;
  formDescription: string;
  formButtonText: string;
  ctas: Array<{
    action: string;
    text?: string;
    url?: string;
    modalTitle?: string;
    modalButtonText?: string;
    extraPayload?: Record<string, unknown>;
    structureUrl?: string; // Structure JSON to open the modal's form with, overriding the tenant's own
    branchCompanyId?: string; // Identity company id — narrows the modal's dealer dropdown to that company.
  }>;
  contacts?: Array<{
    icon: string; // Path to the leading icon — decorative, rendered with an empty alt.
    text: string;
    href?: string; // Optional `tel:` / `mailto:` target; plain text without it.
  }>; // Icon rows between the intro and the note — phone, email, working hours.
  note?: string; // Paragraphs below the contact rows (the note and sign-off).
  introVariant?: string; // Intro treatment, as a plain string from content JSON. `compact` is the
}
```

<details><summary>Example content (from contacts, key `form`)</summary>

```json
{
  "title": "<p>CUSTOMER SUPPORT SERVICE</p>",
  "description": "<p>You can contact our support team using next form.</p><p><br></p><p>To ensure a faster and more ac…",
  "formTitle": "Fill out the form",
  "formSubtitle": "Our CR specialists will contact you",
  "formDescription": "By submitting this form, you agree to the processing of your personal data in accordance with our Pr…",
  "formButtonText": "Submit Request",
  "ctas": [
    {
      "action": "testDrive",
      "text": "Test Drive",
      "modalTitle": "Test Drive",
      "modalButtonText": "Submit Request"
    },
    {
      "action": "consultation",
      "text": "Select a Dealer",
      "modalTitle": "Get Consultation",
      "modalButtonText": "Request a Call"
    }
  ]
}
```

</details>

#### FeedbackFormBanner

Full-bleed red gradient panel with the Toyota mark, a title and quoted intro copy beside a white card holding the embedded form (no CTAs); mobile stacks red intro, white form and a red logo foot band.
Import: `@/components/sections/forms/feedback-form-banner` · used by: tenant:uzbekistan (`feedback`), tenant:turkmenistan (`feedback`), tenant:tajikistan (`feedback`)

```ts
type FeedbackFormBannerProps = {
  id?: string;
  title: string;
  description: string;
  formTitle: string;
  formSubtitle: string;
  formButtonText: string;
  formStructureUrl: string; // ADP structure JSON for the embedded form, e.g. `/forms/tajikistan/test-drive.json`.
}
```

<details><summary>Example content (from tenant:uzbekistan, key `feedback`)</summary>

```json
{
  "id": "feedback",
  "title": "<p>All information about promotions</p>",
  "description": "<p>You can contact our support service using the following form.</p><p><br></p><p>Please note: the f…",
  "formTitle": "Feedback",
  "formSubtitle": "Our specialists will get in touch with you",
  "formButtonText": "Submit request",
  "formStructureUrl": "/forms/uzbekistan/test-drive.json"
}
```

</details>

#### FinanceCalculator

Three numbered steps (model strip with red belt on the pick and a scrim on the rest, per-model trim grid priced in full, colour swatches over studio renders) beside an installment/credit panel: model hero with price overlay, mode tabs, optional bank and lending-condition selects, down-payment and term sliders that step by index through the partner bank's own rate sheet, and a red-capped summary box with the vehicle price plus rate/loan amount/monthly payment; rates come from per-model down-payment x term tables (null renders the bank's "not lent" label), each tab has its own sheet, and the panel is a shadowed card from lg that stacks flush below the steps on mobile.
Import: `@/components/sections/forms/finance-calculator` · used by: tenant:uzbekistan (`calculator`), tenant:uzbekistan-promo (`calculator`), tenant:turkmenistan (`calculator`), tenant:tajikistan (`calculator`)

```ts
type FinanceCalculatorProps = {
  id?: string;
  title: string;
  modelStepLabel: string;
  variantStepLabel: string;
  colorStepLabel: string;
  bankLabel: string; // Bound to the selects' aria-label, so both stay plain text.
  conditionLabel: string;
  downPaymentLabel: string;
  loanTermLabel: string;
  monthsSuffix: string;
  minLabel: string; // Prefix the sliders' floor and ceiling captions — "min" / "max".
  maxLabel: string;
  vehiclePriceLabel: string;
  vehiclePriceNote: string; // Disclaimer under the headline price.
  rateLabel: string;
  loanAmountLabel: string;
  monthlyPaymentLabel: string;
  unavailableLabel: string; // Stands in for the rate and the payment on a combination the bank marks as
  currency: {
    variant: string; // Beside a variant price — "сум".
    headline: string; // Beside the headline vehicle price in the summary card — "UZS".
    metric: string; // Beside every other figure — "uzs".
    gap: string; // What sits between the figure and the unit. A word wants a space
  };
  thousandsSeparator: string; // Groups the thousands — "." in this market, a space in others.
  colorsUnavailable?: boolean; // Stands the colour picking down while a market has only one set of
  colorsUnavailableNote?: string; // Replaces the colour name while `colorsUnavailable` — the step is showing
  initialModelIndex: number; // Model selected on first paint, so the section can open on the one the
  programmes: Array<{
    id: string;
    label: string;
    defaults: {
      downPaymentPercent: number;
      termMonths: number;
    };
  }>; // The tabs, in order; the first one a model has a sheet for opens.
  banks?: Array<{
    id: string;
    name: string;
  }>; // Each select is rendered only where the market has something to name, and
  conditions?: Array<{
    id: string;
    name: string;
  }>;
  ctas: Array<{
    action: string;
    text?: string;
    url?: string;
    modalTitle?: string;
    modalButtonText?: string;
    extraPayload?: Record<string, unknown>;
    structureUrl?: string; // Structure JSON to open the modal's form with, overriding the tenant's own
    branchCompanyId?: string; // Identity company id — narrows the modal's dealer dropdown to that company.
  }>;
  models: Array<{
    name: string;
    subLabel: string; // Small line under the name on the thumbnail — powertrain in the design.
    thumbnail: {
      image: string;
      imageAlt: string;
    }; // Dark front-on shot for the model strip — top left in the design.
    nameImage?: {
      image: string;
      imageAlt: string;
      aspectRatio: string; // Intrinsic ratio, e.g. `"1273/218"` — reserves the box before it loads.
      width: string; // Rendered width as a percentage of the panel photo, e.g. `"44%"`.
    }; // Wordmark laid over the panel photo; falls back to the typeset name.
    variants: Array<{
      name: string;
      price: number; // Full price of the car in this trim — not an increment over a base one.
      hero: {
        image: string;
        imageAlt: string;
      }; // Heads the calculator panel — top right in the design.
      badge?: {
        image: string;
        imageAlt: string;
      }; // Powertrain lockup laid over the hero; omitted on petrol-only trims.
      images: Array<{
        image: string;
        imageAlt: string;
      }>; // Renders for any colour that doesn't carry its own pair.
      initialColorIndex: number; // Swatch selected on first paint — usually the finish the renders above
      colors: Array<{
        name: string;
        swatch: string;
        images?: Array<{
          image: string;
          imageAlt: string;
        }>; // The pair of full-car renders shown under the swatches in this colour.
      }>;
    }>;
    rateSheets: Array<{
      programmeId: string; // Which tab this sheet answers for — a `programmes[].id`.
      bankId?: string; // Both omitted on a market that finances in-house — see `banks` below.
      conditionId?: string;
      downPayments: number[];
      terms: number[];
      rates: null | number[][];
    }>; // One sheet per programme the model can be financed under, times each
  }>;
}
```

<details><summary>Example content (from tenant:uzbekistan, key `calculator`)</summary>

```json
{
  "id": "calculator",
  "title": "Installment / <span class='text-primary'>auto loan</span>",
  "modelStepLabel": "Choose a model",
  "variantStepLabel": "Choose a trim",
  "colorStepLabel": "Exterior",
  "bankLabel": "Choose a partner bank",
  "conditionLabel": "Lending conditions",
  "downPaymentLabel": "Down payment:",
  "loanTermLabel": "Loan term:",
  "monthsSuffix": "mo",
  "minLabel": "min",
  "maxLabel": "max",
  "vehiclePriceLabel": "Vehicle price",
  "vehiclePriceNote": "Check current prices and vehicle availability with official dealers.",
  "rateLabel": "Annual interest rate",
  "loanAmountLabel": "Loan amount",
  "monthlyPaymentLabel": "Monthly payment",
  "unavailableLabel": "not offered",
  "currency": {
    "variant": "soum",
    "headline": "UZS",
    "metric": "uzs",
    "gap": " "
  },
  "thousandsSeparator": ".",
  "colorsUnavailable": true,
  "colorsUnavailableNote": "Front and rear views to give you a feel for the model's design.",
  "initialModelIndex": 2,
  "programmes": [
    {
      "id": "installment",
      "label": "Installment (0%)",
      "defaults": {
        "downPaymentPercent": 60,
        "termMonths": 12
      }
    },
    {
      "id": "credit",
      "label": "Auto loan",
      "defaults": {
        "downPaymentPercent": 45,
        "termMonths": 36
      }
    }
  ],
  "banks": [
    {
      "id": "kapital",
      "name": "Kapital Bank"
    }
  ],
  "conditions": [
    {
      "id": "individual",
      "name": "Lending conditions for individuals"
    }
  ],
  "ctas": [
    {
      "action": "contactUs",
      "text": "Contact us",
      "modalTitle": "Contact us",
      "modalButtonText": "Submit"
    }
  ],
  "models": [
    {
      "name": "Camry",
      "subLabel": "Hybrid",
      "thumbnail": {
        "image": "/site-assets/uzbekistan/financing/calculator/model-camry.avif",
        "imageAlt": "Toyota Camry Hybrid front view on a dark background"
      },
      "nameImage": {
        "image": "/site-assets/uzbekistan/financing/calculator/lockup-camry.avif",
        "imageAlt": "Toyota Camry Hybrid",
        "aspectRatio": "1344/212",
        "width": "46%"
      },
      "variants": [
        {
          "name": "Prestige Hybrid",
          "price": 662100000,
          "hero": "…",
          "images": [
            "…",
            "…"
          ],
          "initialColorIndex": 3,
          "colors": [
            "…",
            "…",
            "… 5 more items"
          ]
        }
      ],
      "rateSheets": [
        {
          "programmeId": "installment",
          "bankId": "kapital",
          "conditionId": "individual",
          "downPayments": [
            50,
            60,
            "… 1 more items"
          ],
          "terms": [
            6
          ],
          "rates": [
            [
              0
            ],
            [
              0
            ],
            "… 1 more items"
          ]
        },
        {
          "programmeId": "credit",
          "bankId": "kapital",
          "conditionId": "individual",
          "downPayments": [
            30,
            35,
            "… 5 more items"
          ],
          "terms": [
            6,
            12,
            "… 5 more items"
          ],
          "rates": [
            [
              6.91,
              13.71,
              "… 5 more items"
            ],
            [
              5.74,
              13.07,
              "… 5 more items"
            ],
            "… 5 more items"
          ]
        }
      ]
    },
    {
      "name": "Prado",
      "subLabel": "PETROL",
      "thumbnail": {
        "image": "/site-assets/uzbekistan/financing/calculator/model-prado.avif",
        "imageAlt": "Toyota Land Cruiser Prado 250 front view on a dark background"
      },
      "nameImage": {
        "image": "/site-assets/uzbekistan/financing/calculator/lockup-prado.avif",
        "imageAlt": "Toyota Land Cruiser Prado 250",
        "aspectRatio": "1344/136",
        "width": "50%"
      },
      "variants": [
        {
          "name": "Advance",
          "price": 970200000,
          "hero": "…",
          "images": [
            "…",
            "…"
          ],
          "initialColorIndex": 3,
          "colors": [
            "…",
            "…",
            "… 5 more items"
          ]
        },
        {
          "name": "Comfort",
          "price": 1080200000,
          "hero": "…",
          "images": [
            "…",
            "…"
          ],
          "initialColorIndex": 3,
          "colors": [
            "…",
            "…",
            "… 5 more items"
          ]
        },
        "… 2 more items"
      ],
      "rateSheets": [
        {
          "programmeId": "installment",
          "bankId": "kapital",
          "conditionId": "individual",
          "downPayments": [
            50,
            60,
            "… 1 more items"
          ],
          "terms": [
            6,
            12
          ],
          "rates": [
            [
              0,
              0
            ],
            [
              0,
              0
            ],
            "… 1 more items"
          ]
        },
        {
          "programmeId": "credit",
          "bankId": "kapital",
          "conditionId": "individual",
          "downPayments": [
            30,
            35,
            "… 5 more items"
          ],
          "terms": [
            6,
            12,
            "… 5 more items"
          ],
          "rates": [
            [
              0,
              7.11,
              "… 5 more items"
            ],
            [
              0,
              5.94,
              "… 5 more items"
            ],
            "… 5 more items"
          ]
        }
      ]
    },
    "… 1 more items"
  ]
}
```

</details>

#### InquiryForm

White contact-form card over a full-width background image, with title, subtitle and submit button.
Import: `@/components/sections/forms/inquiry-form` · used by: hev (`contactForm`), tenant:uzbekistan (`contactForm`), tenant:uzbekistan (`visit`), tenant:turkmenistan (`contactForm`), tenant:turkmenistan (`visit`), tenant:tajikistan (`contactForm`), tenant:tajikistan (`visit`)

```ts
type InquiryFormProps = {
  id?: string;
  title: string;
  subtitle: string;
  buttonText: string;
  image: string; // Background image shown beside the form on large screens.
  imageAlt?: string; // Alt for the background image. Omit only when the image is purely decorative.
  removeBottomSpace?: boolean;
  structureUrl?: string; // Structure JSON to post through, overriding the tenant's `inlineInquiry`
  extraPayload?: Record<string, unknown>; // Fields merged over the submitted values, last word on any key. The form
}
```

<details><summary>Example content (from hev, key `contactForm`)</summary>

```json
{
  "id": "hev-contact",
  "title": "GET IN TOUCH",
  "subtitle": "Our specialists will contact you",
  "buttonText": "Request a Call",
  "image": "/site-assets/main/hev/c-bg.avif"
}
```

</details>

#### ModelsContactForm

White contact-form card floating over a car/background image, with title, subtitle and embedded form.
Import: `@/components/sections/forms/models-contact-form` · used by: models (`contactForm`)

```ts
type ModelsContactFormProps = {
  id?: string;
  formTitle: string;
  formSubtitle: string;
  formButtonText: string;
  removeBottomSpace?: boolean;
}
```

<details><summary>Example content (from models, key `contactForm`)</summary>

```json
{
  "formTitle": "Fill out the form",
  "formSubtitle": "Our specialists will contact you",
  "formButtonText": "Request a Call"
}
```

</details>

#### NumberedStepsForm

Section heading over a two-column block: a photo capped by a red accent bar above an ordered how-it-works list led by oversized hairline 01/02/03 numerals, beside a white card holding the Toyota mark, title, subtitle and the embedded form; below lg the columns stack and the card bleeds to the viewport edges.
Import: `@/components/sections/forms/numbered-steps-form` · used by: tenant:uzbekistan (`booking`), tenant:turkmenistan (`booking`), tenant:tajikistan (`booking`)

```ts
type NumberedStepsFormProps = {
  id?: string;
  title: string; // Section heading — rich HTML, e.g. one word in `<span class='text-primary'>`.
  image: string;
  mobileImage?: string;
  imageAlt: string;
  steps: Array<{
    title: string;
    description: string;
  }>; // How-it-works steps beside the form; the ordinals are generated.
  formTitle: string;
  formSubtitle: string;
  formButtonText: string;
  formStructureUrl: string; // ADP structure JSON for the embedded form, e.g. `/forms/tajikistan/test-drive.json`.
}
```

<details><summary>Example content (from tenant:uzbekistan, key `booking`)</summary>

```json
{
  "id": "booking",
  "title": "Online <span class='text-primary'>booking</span>",
  "image": "/site-assets/uzbekistan/service/booking-dealership.avif",
  "imageAlt": "Official Toyota UZINAVTO dealership building with the branded signage",
  "steps": [
    {
      "title": "FILL OUT THE FORM",
      "description": "Specify the model, a convenient date and the type of service you need"
    },
    {
      "title": "DEALER CONFIRMATION",
      "description": "An authorised dealer representative will contact you for confirmation"
    },
    "… 1 more items"
  ],
  "formTitle": "TRADE IN YOUR TOYOTA PROFITABLY",
  "formSubtitle": "Our specialists will get in touch with you",
  "formButtonText": "Submit request",
  "formStructureUrl": "/forms/uzbekistan/test-drive.json"
}
```

</details>

#### PromoRequestForm

Frosted dark promo request form card with title, embedded fields, consent checkbox and submit button.
Import: `@/components/sections/forms/promo-request-form`

#### SscLookup

Heading and text above a two-column layout: product image beside a boxed lookup form.
Import: `@/components/sections/forms/ssc-lookup` · used by: sarii (`section`), tenant:uzbekistan (`lookup`), tenant:turkmenistan (`lookup`), tenant:tajikistan (`lookup`)

```ts
type SscLookupProps = {
  id?: string;
  title?: string; // Optional lead-in above the image + form. Omit it (as the Tajikistan
  description?: string;
  image: string;
  mobileImage: string;
  imageAlt: string;
  formTitle: string;
  formSubtitle: string;
  formDescription: string;
  formButtonText: string;
  titleAs?: "h1" | "h2";
  wideForm?: boolean;
}
```

<details><summary>Example content (from sarii, key `section`)</summary>

```json
{
  "title": "<p>lookup your <span class='text-primary'>vehicle</span></p>",
  "description": "<p>Special Service Campaigns are free repair or inspection programs launched by Toyota to address sp…",
  "image": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/SARII3 copy (4e592573-3b41-4003-a369-…",
  "mobileImage": "https://adpstoragev2.blob.core.windows.net/tca-website/Uploads/SARII3 copy (48237aec-8760-4109-a191-…",
  "imageAlt": "Toyota Land Cruiser rendered as a transparent X-ray view showing its internal components",
  "formTitle": "Fill the Form",
  "formSubtitle": "Please enter your information below to see your free services",
  "formDescription": "By submitting this form, you agree to the processing of your personal data in accordance with our Pr…",
  "formButtonText": "Submit"
}
```

</details>

#### TestDriveFormBanner

Section heading over a two-column block: photo with heading, description and CTA options (modal actions) beside a white card holding the embedded booking form.
Import: `@/components/sections/forms/test-drive-form-banner` · used by: tenant:uzbekistan (`testDrive`), tenant:turkmenistan (`testDrive`), tenant:tajikistan (`testDrive`)

```ts
type TestDriveFormBannerProps = {
  id?: string;
  title: string;
  image: string;
  mobileImage?: string;
  imageAlt: string;
  heading: string;
  description: string;
  optionsLabel: string;
  options: Array<{
    id: string;
    text: string;
    formType: string;
    structureUrl: string;
    formTitle: string;
    formSubtitle: string;
    formButtonText: string;
    extraPayload?: Record<string, unknown>;
  }>;
}
```

<details><summary>Example content (from tenant:uzbekistan, key `testDrive`)</summary>

```json
{
  "id": "test-drive",
  "title": "Form",
  "image": "/site-assets/uzbekistan/home/test-drive-form.avif",
  "imageAlt": "Toyota Land Cruiser on a mountain road above the city at sunset",
  "heading": "Book a test drive",
  "description": "Please fill out the form and book a test drive at a time and place convenient for you.",
  "optionsLabel": "Choose the option that suits you",
  "options": [
    {
      "id": "test-drive",
      "text": "Book a test drive",
      "formType": "testDrive",
      "structureUrl": "/forms/uzbekistan/test-drive.json",
      "formTitle": "Book a test drive",
      "formSubtitle": "Our specialists will get in touch with you",
      "formButtonText": "Submit request"
    },
    {
      "id": "consultation",
      "text": "Get a consultation",
      "formType": "inquiry",
      "structureUrl": "/forms/uzbekistan/consultation.json",
      "formTitle": "Get a consultation",
      "formSubtitle": "Our specialists will get in touch with you",
      "formButtonText": "Submit request"
    },
    "… 1 more items"
  ]
}
```

</details>

#### TimelinePhotoFormBanner

Section heading and a programme sub-heading over a two-column block: a photo carrying numbered step tags across its top edge joined by a dashed white rail, with a flush row of alternating red/dark-gradient benefit cards along its bottom, beside a white card holding the Toyota mark, title, subtitle and the embedded form; below lg the columns stack, the step tags zig-zag down the photo, the cards separate into a spaced column and the card bleeds to the viewport edges.
Import: `@/components/sections/forms/timeline-photo-form-banner` · used by: tenant:uzbekistan (`tradeIn`), tenant:turkmenistan (`tradeIn`), tenant:tajikistan (`tradeIn`)

```ts
type TimelinePhotoFormBannerProps = {
  id?: string;
  title: string;
  heading: string; // Sub-heading under the section title, above the two columns.
  description: string;
  image: string;
  mobileImage?: string;
  imageAlt: string;
  steps: Array<{
    number: string; // Two-digit step number as the design prints it, e.g. "01".
    title: string;
    description: string; // One short line under the label.
    highlighted: boolean; // Toyota red instead of the dark tag — the design's middle step.
  }>; // Numbered tags laid over the top of the photo.
  cards: Array<{
    icon: string; // Path to the card's icon — decorative, rendered with an empty alt.
    title: string;
    description: string;
    highlighted: boolean; // Toyota red with a drop shadow instead of the dark gradient.
  }>; // Benefit cards in the flush row under the photo.
  formTitle: string;
  formSubtitle: string;
  formButtonText: string;
  formStructureUrl: string; // ADP structure JSON for the embedded form, e.g. `/forms/tajikistan/test-drive.json`.
}
```

<details><summary>Example content (from tenant:uzbekistan, key `tradeIn`)</summary>

```json
{
  "id": "trade-in",
  "title": "Trade <span class='text-primary'>In</span>",
  "heading": "Toyota Trade-In <span class='font-semibold'>programme</span>",
  "description": "Trade your car in for a new Toyota with a favourable top-up — fast, safe and hassle-free.",
  "image": "/site-assets/uzbekistan/financing/trade-in-dealership.avif",
  "imageAlt": "A white Toyota Camry outside a Toyota dealership, with a second car and a customer walking past",
  "steps": [
    {
      "number": "01",
      "title": "Application and appraisal",
      "description": "Online or at the showroom",
      "highlighted": false
    },
    {
      "number": "02",
      "title": "Vehicle inspection",
      "description": "Professional diagnostics",
      "highlighted": true
    },
    "… 1 more items"
  ],
  "cards": [
    {
      "icon": "/site-assets/uzbekistan/financing/trade-in/star-icon.avif",
      "title": "Appraisal in 30 min",
      "description": "Professional diagnostics and a market appraisal with no hidden deductions",
      "highlighted": true
    },
    {
      "icon": "/site-assets/uzbekistan/financing/trade-in/hand-growth-icon.avif",
      "title": "Benefit of up to $5,000",
      "description": "An official Toyota programme top-up when you trade in for a new model",
      "highlighted": false
    },
    "… 2 more items"
  ],
  "formTitle": "Trade in your Toyota profitably",
  "formSubtitle": "Our specialists will get in touch with you",
  "formButtonText": "Submit request",
  "formStructureUrl": "/forms/uzbekistan/test-drive.json"
}
```

</details>

### shared building blocks (`components/`)

#### ActionButton

Shared CTA button: action="url" + url, or action="contactUs" | "testDrive" | "consultation" opening the matching modal.
Import: `@/components/sections/components/action-button` · accepts `children`

```ts
type ActionButtonProps = {
  className?: string;
  text?: string; // Label for the default ToyotaButton rendered when no children are given.
  children?: ReactNode;
  action: "url";
  url: string; // URL or `#section-id` anchor (smooth-scrolls in place).
} | {
  className?: string;
  text?: string; // Label for the default ToyotaButton rendered when no children are given.
  children?: ReactNode;
  action: "contactUs" | "testDrive" | "consultation";
  modalTitle?: string;
  modalButtonText?: string;
  extraPayload?: Record<string, unknown>; // Extra fields merged into the modal's form submission (e.g. `{ vehicle: 'Camry' }`).
  structureUrl?: string; // Structure JSON to open the form with, overriding the tenant's own slot —
  branchCompanyId?: string; // Identity company id — narrows the modal's dealer dropdown to that
}
```

#### BannerSocialMedias

Row of social media icon links rendered inside banner sections (enabled via a socialMedia flag).
Import: `@/components/sections/components/banner-social-medias`

#### BannerWrapper

Full-bleed banner shell: portrait aspect on mobile, 16:9 capped to the viewport on desktop, with optional social-media rail.
Import: `@/components/sections/components/banner-wrapper`

#### CtaButton

Shared styled call-to-action button used inside section layouts.
Import: `@/components/sections/components/cta-button`

#### PromoInfoDialog

Frosted full-screen dialog that renders a promotion's block list (paragraphs, lists, tables, headings, phone) from content JSON.
Import: `@/components/sections/components/promo-info-dialog`

#### PromoOfferButton

Toyota button that opens the promo info dialog — client wrapper so Radix asChild can adopt the trigger.
Import: `@/components/sections/components/promo-offer-button`

#### SpecIcon

Shared spec-row glyph: renders the icon image whose path comes from content JSON (see public/<tenant>/models/icons/).
Import: `@/components/sections/components/spec-icon`

```ts
type SpecIconProps = {
  src: string;
  className?: string;
}
```

### promotions

#### PromotionsShowcase

One promotions list rendered twice: featured entries as a full-bleed hero slideshow with story bar, the whole list as a card carousel with corner ribbons, dots and arrows — both opening the same promo dialog.
Import: `@/components/sections/promotions/promotions-showcase` · used by: tenant:uzbekistan (`promotions`), tenant:turkmenistan (`promotions`), tenant:tajikistan (`promotions`)

```ts
type PromotionsShowcaseProps = {
  id?: string;
  title: string; // Cards-block heading (HTML allowed).
  description: string; // Cards-block intro paragraph (HTML allowed).
  previousLabel: string; // Carousel arrow labels — screen-reader only.
  nextLabel: string;
  slideLabel: string; // Dot label, suffixed with the slide number ("Слайд" → "Слайд 3").
  items: Array<{
    slug: string; // Stable key — React key, anchor id and the CMS join key.
    featured: boolean; // Runs in the hero slideshow. The cards carousel always shows every entry.
    category: string; // Small label above the card title ("Акция", "Промокампания").
    ribbon: string; // Short keyword on the card's corner ribbon ("25% voucher").
    title: string;
    summary: string; // One or two lines of card copy.
    linkText: string; // Card link label ("Подробнее").
    image: string; // Card crop (~471/226).
    mobileImage?: string;
    imageAlt: string;
    hero?: {
      title: string;
      description: string;
      buttonText: string;
      image: string;
      mobileImage?: string; // Portrait crop for the hero's mobile aspect ratio.
      imageAlt: string;
    }; // Required whenever `featured` is true — see `FeaturedPromotion`.
    dialog: {
      title?: string;
      image?: string;
      body?: string;
      blocks?: unknown[];
    };
  }>;
}
```

<details><summary>Example content (from tenant:uzbekistan, key `promotions`)</summary>

```json
{
  "id": "promotions",
  "title": "Current <span class='text-primary'>promo campaigns</span>",
  "description": "Toyota Central Asia maintains transparent and open communication with the media, corporate customers…",
  "previousLabel": "Previous promotions",
  "nextLabel": "Next promotions",
  "slideLabel": "Slide",
  "linkText": "Learn more"
}
```

</details>
