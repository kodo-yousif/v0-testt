import { setRequestLocale } from 'next-intl/server';
import { Locale } from 'next-intl';
import ModelsHero from '@/components/sections/banners/models-hero';
import ModelsList from '@/components/sections/sliders/models-list';
import ModelsDetailPrice from '@/components/sections/contents/models-detail-price';
import ModelsInterior from '@/components/sections/contents/models-interior';
import ModelsContactForm from '@/components/sections/forms/models-contact-form';
import createPageMetadata from '@/lib/create-page-metadata';
import { content, meta } from './content';
import type { LocalePageProps } from '@/types/page';

// The whole page keys off `?model-id` (useSearchParams in its sections), so it
// renders per request — same behavior as before the static migration, cached
// by Front Door. The other pages are fully static.
export const dynamic = 'force-dynamic';

export const generateMetadata = createPageMetadata('models', meta);

/** Scrim for the model hero. The image is CMS-fed and varies per model, so desktop
    darkens top and bottom evenly rather than betting on where the bright areas fall. */
const HERO_OVERLAYS = (
  <>
    <div className="absolute top-0 left-0 -z-10 hidden h-full w-full bg-linear-to-b from-black/40 via-black/10 to-black/40 sm:block" />
    <div className="absolute top-0 left-0 -z-10 h-[60%] w-full bg-linear-to-b from-black/40 to-transparent sm:hidden" />
  </>
);

export default async function ModelsPage({ params }: LocalePageProps) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  const t = content[locale as keyof typeof content] ?? content.en;

  return (
    <main>
      <ModelsHero {...t.hero} overlays={HERO_OVERLAYS} />
      <ModelsList {...t.list} />
      <ModelsDetailPrice {...t.detail} />
      <ModelsInterior />
      <ModelsContactForm {...t.contactForm} />
    </main>
  );
}
