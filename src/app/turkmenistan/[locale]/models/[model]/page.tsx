import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import NationalHero from '@/components/sections/banners/national-hero';
import SideImageCards from '@/components/sections/contents/side-image-cards';
import ModelVariantExplorer from '@/components/sections/contents/model-variant-explorer';
import ModelLineupCards from '@/components/sections/sliders/model-lineup-cards';
import ColorPosition360 from '@/components/sections/contents/color-position-360';
import DesignHighlights from '@/components/sections/contents/design-highlights';
import ModelBenefitsVideo from '@/components/sections/contents/model-benefits-video';
import InquiryForm from '@/components/sections/forms/inquiry-form';
import createTenantPageMetadata from '@/lib/create-tenant-page-metadata';
import {
  getTenantModel,
  getTenantModels,
  modelHref,
  variantHref,
  type TenantModel,
  type TenantModelVariant,
} from '@/lib/cms/get-tenant-models';
import {
  findModelContent,
  findVariantIndex,
  getSharedContent,
  meta,
  type SharedContent,
} from '../content';

const TENANT = 'turkmenistan';

type ModelPageProps = {
  params: Promise<{ locale: string; model: string }>;
  searchParams: Promise<{ variant?: string }>;
};

export const generateMetadata = createTenantPageMetadata<{ model: string }>(
  TENANT,
  meta,
  async ({ locale, model }) => {
    const found = await getTenantModel(TENANT, locale, model);
    return { model: found?.name ?? '' };
  }
);

const HERO_OVERLAYS = (
  <>
    <div className="absolute top-0 left-0 -z-10 h-[60%] w-full bg-linear-to-b from-black/50 to-transparent sm:hidden" />
    <div className="absolute inset-x-0 top-0 -z-10 hidden h-[41%] bg-linear-to-b from-black to-transparent sm:block" />
    <div className="absolute inset-y-0 left-0 -z-10 hidden w-[56%] bg-linear-to-r from-black/75 from-29% via-black/22 via-91% to-transparent sm:block" />
  </>
);

function ticketFields(model: TenantModel, variant?: TenantModelVariant) {
  return {
    vehicle: [model.name, variant?.name].filter(Boolean).join(' — '),
    additionalData: {
      modelId: model.id,
      modelCode: model.code,
      modelName: model.name,
      modelSlug: model.slug,
      ...(variant
        ? {
            variantId: variant.id,
            variantName: variant.name,
            variantSlug: variant.slug,
            variantCode: variant.variantCode,
            katashikiId: variant.katashikiId,
            sfx: variant.sfx,
          }
        : {}),
    },
  };
}

function explorerFromModel(model: TenantModel, shared: SharedContent) {
  const { cardCtaText, specs, ...labels } = shared.explorer;

  return {
    ...labels,
    description: model.description,
    modelName: `Toyota ${model.displayName}`,
    wordmark: model.tagline || model.displayName,
    trims: model.variants.map(trim => ({
      ...trim,
      price: trim.price ?? undefined,
      href: variantHref(model, trim),
      specs: specs.map(row => ({
        icon: row.icon,
        label: row.label,
        value: trim.specs[row.key] ?? '',
      })),
    })),
    cards: (model.interior?.features ?? []).map(feature => ({
      title: feature.title,
      description: feature.description,
      image: feature.image[0]?.Url ?? '',
      imageAlt: feature.title,
      cta: { action: 'url', text: cardCtaText, url: '#specs' },
    })),
  };
}

const priceValue = (price: string | null) =>
  Number(String(price ?? '').replace(/\D/g, '')) || Number.POSITIVE_INFINITY;

const basePricedVariant = (model: TenantModel) =>
  [...model.variants].sort(
    (a, b) => priceValue(a.price) - priceValue(b.price)
  )[0];

function lineupFromModels(models: TenantModel[], shared: SharedContent) {
  const { specs, ctaText, emptyValue, ...labels } = shared.lineup;

  return {
    ...labels,
    items: models.map(model => {
      const base = basePricedVariant(model);

      return {
        title: model.name,
        description: model.description,
        images: [{ image: model.hero.image, imageAlt: model.hero.imageAlt }],
        specs: specs.map(row => {
          const value = base?.specs[row.key];
          return {
            icon: row.icon,
            label: value ? row.template.replace('{value}', value) : emptyValue,
          };
        }),
        price: base?.price ?? emptyValue,
        cta: { action: 'url', text: ctaText, url: modelHref(model) },
      };
    }),
  };
}

export default async function TurkmenistanModelPage({
  params,
  searchParams,
}: ModelPageProps) {
  const { locale, model: slug } = await params;
  setRequestLocale(locale as 'ru');

  const [model, models] = await Promise.all([
    getTenantModel(TENANT, locale, slug),
    getTenantModels(TENANT, locale),
  ]);

  if (!model) notFound();

  const shared = getSharedContent(locale);
  const authored = findModelContent(locale, slug);
  const { variant } = await searchParams;

  const explorer = explorerFromModel(model, shared);
  const activeTrim = findVariantIndex(model.variants, variant);
  const ticketPayload = ticketFields(model, model.variants[activeTrim]);

  return (
    <main>
      <NationalHero {...model.hero} overlays={HERO_OVERLAYS} />
      <SideImageCards {...shared.warranty} />
      <ModelVariantExplorer
        {...explorer}
        cta={{ ...explorer.cta, extraPayload: ticketPayload }}
        activeTrim={activeTrim}
      />
      <ModelLineupCards {...lineupFromModels(models, shared)} />
      {authored?.colors && <ColorPosition360 {...authored.colors} />}
      {authored?.design && <DesignHighlights {...authored.design} />}
      {authored?.why && <ModelBenefitsVideo {...authored.why} />}
      <InquiryForm
        {...shared.contactForm}
        image={model.formImage}
        imageAlt={model.formImageAlt}
        extraPayload={ticketPayload}
        removeBottomSpace
      />
    </main>
  );
}
