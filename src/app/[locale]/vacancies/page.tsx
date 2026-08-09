import { setRequestLocale } from 'next-intl/server';
import { Locale } from 'next-intl';
import BlackNavigation from '@/components/general/black-navigation';
import ImageHeadingCta from '@/components/sections/banners/image-heading-cta';
import ImageOverlayText from '@/components/sections/contents/image-overlay-text';
import SideImageText from '@/components/sections/contents/side-image-text';
import IconTitleCards from '@/components/sections/contents/icon-title-cards';
import ApplicationForm from '@/components/sections/forms/application-form';
import RectangularGrid from '@/components/sections/galleries/rectangular-grid';
import ImageBannerLinks from '@/components/sections/contents/image-banner-links';
import { getImageGallery } from '@/lib/cms/get-gallery';
import createPageMetadata from '@/lib/create-page-metadata';
import { content, meta } from './content';
import type { LocalePageProps } from '@/types/page';

export const generateMetadata = createPageMetadata('vacancies', meta);

export default async function VacanciesPage({ params }: LocalePageProps) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  const t = content[locale as keyof typeof content] ?? content.en;

  const training = await getImageGallery('Training', 'TCA', locale as Locale);

  return (
    <main>
      <BlackNavigation />
      <ImageHeadingCta {...t.hero} />
      <ImageOverlayText {...t.showcase} />
      <SideImageText {...t.kaizen} />
      <IconTitleCards {...t.workCards} />
      <ApplicationForm {...t.form} />
      <RectangularGrid
        {...t.grid}
        videoImages={training.landscape}
        squareImages={training.square}
        mobileImages={training.portrait}
      />
      <ImageBannerLinks {...t.viewVacancies} />
    </main>
  );
}
