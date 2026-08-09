import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import PromoHero from '@/components/sections/banners/promo-hero';
import ModelPromo from '@/components/sections/contents/model-promo';
import FinanceCalculator from '@/components/sections/forms/finance-calculator';
import { UZBEKISTAN_METRIKA_ID } from '../yandex-metrika';
import { content, meta } from './content';
import type { LocalePageProps } from '@/types/page';

export function generateMetadata(): Metadata {
  const m = meta.ru;
  return {
    title: m.title,
    description: m.description,
    openGraph: {
      title: m.title,
      description: m.description,
      siteName: 'Toyota Uzbekistan',
      type: 'website',
    },
  };
}

export default async function UzbekistanPromoPage({ params }: LocalePageProps) {
  const { locale } = await params;
  setRequestLocale(locale as 'ru');

  const t = content[locale as keyof typeof content] ?? content.ru;

  return (
    <main className="[&_.section-description]:2lg:text-[18px] relative gap-0! bg-black text-white [&_.section-description]:text-[12px] [&_.section-description]:font-light [&_.section-description]:md:text-[14px] [&_.section-description]:lg:text-[16px] [&_.section-title]:text-[40px] [&_.section-title]:leading-[112%] [&_.section-title]:lg:text-[60px]">
      <PromoHero {...t.hero} dialog={t.dialog} />

      {/* The promo page runs dark and flush (`gap-0!`), while the calculator is
          a light band — so the page brings the background and the vertical
          rhythm the section deliberately doesn't carry itself.

          The boundary is a clean cut, not a fade. Both neighbours already
          dissolve into their own darkness at the edge, so any black-to-white
          ramp only stretches that dark out and pinches a grey band between the
          artwork and the panel — which is exactly what it looks like. The rest
          of this page cuts hard between full-bleed sections too, and the design
          presents the calculator on plain white, so the edge reads as a
          decision rather than a failed blend. Generous `py` does the softening
          that a gradient was trying to do. */}
      {/* The hero's arrow and offer button both anchor to the section's own id,
          which sits inside this padding — so a jump would otherwise land with
          the title flush against the top edge. The scroll margin matches the
          padding above, putting that white band back in frame. */}
      <div className="bg-white py-20 text-black md:py-28 [&>section]:scroll-mt-20 md:[&>section]:scroll-mt-28">
        <FinanceCalculator {...t.calculator} />
      </div>

      <ModelPromo
        {...t.camry}
        align="right"
        pill
        form={t.form}
        metrikaId={UZBEKISTAN_METRIKA_ID}
      />
      <ModelPromo
        {...t.prado}
        align="left"
        form={t.form}
        metrikaId={UZBEKISTAN_METRIKA_ID}
      />
      <ModelPromo
        {...t.lc300}
        align="right"
        pill
        form={t.form}
        footer={t.footer}
        metrikaId={UZBEKISTAN_METRIKA_ID}
      />
    </main>
  );
}
