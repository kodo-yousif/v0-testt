import { setRequestLocale } from 'next-intl/server';
import { Locale } from 'next-intl';
import GlossyBanner from '@/components/sections/banners/glossy-banner';
import TabbedComparison from '@/components/sections/comparisons/tabbed-comparison';
import NumberedContents from '@/components/sections/contents/numbered-contents';
import MosaicGallery from '@/components/sections/galleries/mosaic-gallery';
import ImageLinedShowcase from '@/components/sections/contents/image-lined-showcase';
import ImageBasedContent from '@/components/sections/contents/image-based-content';
import InquiryForm from '@/components/sections/forms/inquiry-form';
import CustomImage from '@/components/general/custom-image';
import { getImageGallery } from '@/lib/cms/get-gallery';
import createPageMetadata from '@/lib/create-page-metadata';
import { content, meta } from './content';
import type { LocalePageProps } from '@/types/page';

export const generateMetadata = createPageMetadata('hev', meta);

/** Scrim for this page's banner photo — a faint desktop-only wash that knocks back
    the glare without dulling the car; the mobile crop needs none. */
const BANNER_OVERLAYS = (
  <div className="absolute top-0 left-0 -z-10 hidden h-full w-full bg-black/5 sm:block" />
);

export default async function HevPage({ params }: LocalePageProps) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  const t = content[locale as keyof typeof content] ?? content.en;

  const hybrid = await getImageGallery('Hybrid', 'TCA', locale as Locale);

  return (
    <main>
      <GlossyBanner {...t.banner} overlays={BANNER_OVERLAYS}>
        <div className="pointer-events-none absolute right-0 bottom-7 left-0 z-10 hidden lg:block">
          <div className="standard-padding container mx-auto flex items-end">
            <CustomImage
              src="/site-assets/main/hev/hev.avif"
              alt="HEV — Hybrid Electric Vehicle"
              className="h-auto w-70"
            />
          </div>
        </div>
      </GlossyBanner>

      <TabbedComparison {...t.comparison} />
      <NumberedContents {...t.warranty} />
      <MosaicGallery {...t.gallery} images={hybrid.landscape} />
      <ImageLinedShowcase {...t.technology} />
      {/* <SectionRouter
        sectionType="HEVYoutubeSlider"
        props={{}}
        sectionId="hev-youtube-slider"
      /> */}
      <ImageBasedContent {...t.history} />
      <InquiryForm {...t.contactForm} removeBottomSpace />
    </main>
  );
}
