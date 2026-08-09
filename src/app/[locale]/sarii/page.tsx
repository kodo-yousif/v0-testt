import { setRequestLocale } from 'next-intl/server';
import { Locale } from 'next-intl';
import BlackNavigation from '@/components/general/black-navigation';
import SscLookup from '@/components/sections/forms/ssc-lookup';
import createPageMetadata from '@/lib/create-page-metadata';
import { content, meta } from './content';
import type { LocalePageProps } from '@/types/page';

export const generateMetadata = createPageMetadata('sarii', meta);

export default async function SariiPage({ params }: LocalePageProps) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  const t = content[locale as keyof typeof content] ?? content.en;

  return (
    <main>
      <BlackNavigation />
      <SscLookup {...t.section} />
    </main>
  );
}
