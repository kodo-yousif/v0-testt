import { setRequestLocale } from 'next-intl/server';
import { Locale } from 'next-intl';
import BlackNavigation from '@/components/general/black-navigation';
import MontageHero from '@/components/sections/banners/montage-hero';
import IconListImage from '@/components/sections/contents/icon-list-image';
import TabbedCards from '@/components/sections/lists/tabbed-cards';
import CurvedImageRow from '@/components/sections/contents/curved-image-row';
import ScatteredGallery from '@/components/sections/galleries/scattered-gallery';
import SimpleCards from '@/components/sections/contents/simple-cards';
import ProfileSlider from '@/components/sections/sliders/profile-slider';
import ImageShowcaseCta from '@/components/sections/contents/image-showcase-cta';
import { getImageGallery } from '@/lib/cms/get-gallery';
import getManagerTabs from '@/lib/cms/get-team-members';
import createPageMetadata from '@/lib/create-page-metadata';
import { content, meta } from './content';
import type { LocalePageProps } from '@/types/page';

export const generateMetadata = createPageMetadata('our-life', meta);

export default async function OurLifePage({ params }: LocalePageProps) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  const t = content[locale as keyof typeof content] ?? content.en;

  const [culture, managerTabs] = await Promise.all([
    getImageGallery('Culture', 'TCA', locale as Locale),
    getManagerTabs('TCA', locale as Locale, t.managers.groupHeadings),
  ]);

  return (
    <main>
      <BlackNavigation />
      <MontageHero {...t.hero} />
      <IconListImage {...t.values} />
      <TabbedCards {...t.managers} tabs={managerTabs} />
      <CurvedImageRow {...t.milestones} />
      <ScatteredGallery
        {...t.gallery}
        videoImages={culture.landscape}
        squareImages={culture.square}
        mobileImages={culture.portrait}
      />
      <SimpleCards {...t.benefits} />
      <ProfileSlider {...t.profiles} />
      <ImageShowcaseCta {...t.showcase} />
    </main>
  );
}
