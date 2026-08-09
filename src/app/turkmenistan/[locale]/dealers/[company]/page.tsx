import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import type { Locale } from 'next-intl';
import DealerHero from '@/components/sections/banners/dealer-hero';
import DealerLocation, {
  DealerLocationBranch,
} from '@/components/sections/maps/dealer-location';
import ModelSpecCards from '@/components/sections/sliders/model-spec-cards';
import InquiryForm from '@/components/sections/forms/inquiry-form';
import DealerCards from '@/components/sections/contents/dealer-cards';
import createTenantPageMetadata from '@/lib/create-tenant-page-metadata';
import { getDealerCompanies, getDealerCompany } from '@/lib/cms/get-dealers';
import { getTenantModels, modelHref } from '@/lib/cms/get-tenant-models';
import { getImageUrl } from '@/lib/cms/general';
import { getTenantById } from '@/tenants/config';
import { CompanyBranch } from '@/lib/cms/types';
import { content, meta } from './content';

const tenant = getTenantById('turkmenistan')!;

type DealerPageProps = {
  params: Promise<{ locale: string; company: string }>;
};

/** Fills `{token}` placeholders in authored copy with request-time values. */
const fill = (text: string, tokens: Record<string, string>) =>
  text.replace(/\{(\w+)\}/g, (match, token) => tokens[token] ?? match);

const BRAND_PREFIX = /^(toyota|тойота)\s+/i;

/**
 * Drops a leading brand word from a company name for copy that already carries
 * "Toyota" itself. Identity localizes the names and only some of them start
 * with the brand — "Taj Motors" in en, "Тойота Центр Душанбе" in ru — so
 * without this the ru heading reads "TOYOTA ТОЙОТА ЦЕНТР ДУШАНБЕ". A name that
 * is nothing but the brand is left alone.
 */
const withoutBrand = (name: string) =>
  name.replace(BRAND_PREFIX, '').trim() || name;

/** First value that actually carries something — the fallback chain's engine. */
const firstNonEmpty = (...values: (string | null | undefined)[]) =>
  values.find(value => !!value?.trim())?.trim() ?? '';

/** The design's location line: "Душанбе (Туркменистан)". */
const placeLine = (branch: CompanyBranch) => {
  const city = branch.CityName?.trim();
  const country = branch.CountryName?.trim();

  if (city && country) return `${city} (${country})`;

  return city || country || '';
};

/** A branch is only mappable once Identity has both of its coordinates. */
const hasCoordinates = (branch: CompanyBranch) =>
  !!branch.Latitude &&
  !!branch.Longitude &&
  Number.isFinite(Number(branch.Latitude)) &&
  Number.isFinite(Number(branch.Longitude));

export const generateMetadata = createTenantPageMetadata<{ company: string }>(
  'turkmenistan',
  meta,
  async ({ locale, company }) => {
    const dealer = await getDealerCompany(
      locale as Locale,
      company,
      tenant.regionId
    );

    if (!dealer) return { company: '', dealer: '' };

    return { company: dealer.name, dealer: withoutBrand(dealer.name) };
  }
);

/** Scrim for this page's hero photo. Both gradients hold their opacity across the
    text block before falling off, so the eyebrow, the dealer name (long ones run
    to ~78% of the width) and the CTA all sit on a dark field; the falloff leaves
    the lower/right of the shot clear. */
const HERO_OVERLAYS = (
  <>
    <div className="absolute inset-x-0 top-0 -z-10 h-[90%] bg-linear-to-b from-black/90 to-transparent sm:hidden" />
    <div className="absolute inset-x-0 top-0 -z-10 hidden h-full bg-linear-to-b from-black/70 from-25% via-black/40 via-55% to-transparent sm:block" />
    <div className="absolute inset-y-0 left-0 -z-10 hidden w-[80%] bg-linear-to-r from-black/55 from-20% to-transparent sm:block" />
  </>
);

/**
 * One page per dealer company, resolved from Identity by its name slug — there
 * is no country-level dealers page, `/dealers` hands off to the first company.
 *
 * Identity holds no company-level photo, description or coordinates: those live
 * on the branches. So every fact here walks the same chain — the company record
 * first, then its head office, then any other branch — and the map carries a pin
 * for every branch the company owns.
 */
export default async function TurkmenistanDealerPage({
  params,
}: DealerPageProps) {
  const { locale, company: slug } = await params;
  setRequestLocale(locale as 'ru');

  const [dealers, models] = await Promise.all([
    getDealerCompanies(locale as Locale, tenant.regionId),
    getTenantModels(tenant.id, locale),
  ]);
  const dealer = dealers.find(item => item.slug === slug);

  if (!dealer) notFound();

  const t = content[locale as keyof typeof content] ?? content.ru;

  const { company, headquarters, branches } = dealer;
  // `branches` is head-office-first, so "the first branch" fallback is implicit.
  const fallbacks = [headquarters, ...branches];

  const headOfficePhoto = firstNonEmpty(
    ...fallbacks.map(branch => getImageUrl(branch)),
    t.dealer.fallbackImage
  );

  // The hero shows the head office's own photo; the authored image is only the
  // last resort, for a company whose branches carry none.
  const heroImage = firstNonEmpty(
    ...fallbacks.map(branch => branch.Photos?.[0]?.Url),
    t.hero.image
  );
  const heroMobileImage = firstNonEmpty(
    ...fallbacks.map(branch => branch.MobilePhotos?.[0]?.Url),
    heroImage,
    t.hero.mobileImage
  );

  const labels = t.dealer.detailLabels;

  /**
   * A branch's own contact rows, each falling back to the company record and
   * then to any branch that carries the value — a branch Identity has no phone
   * for still shows the dealer's. Rows with nothing behind them are dropped
   * rather than printed as "---".
   */
  const detailsFor = (branch: CompanyBranch) => {
    const phone = firstNonEmpty(
      branch.Phone,
      company?.Phone,
      ...fallbacks.map(item => item.Phone)
    );
    // Only the scalar `Email` is public — `Emails[]` is Identity's internal
    // notification routing (SSC results, ticket alerts) and never goes on a page.
    const email = firstNonEmpty(
      branch.Email,
      company?.Email,
      ...fallbacks.map(item => item.Email)
    );
    const workingHours = [
      firstNonEmpty(branch.WorkingDays, ...fallbacks.map(i => i.WorkingDays)),
      firstNonEmpty(branch.WorkingHours, ...fallbacks.map(i => i.WorkingHours)),
    ]
      .filter(Boolean)
      .join(', ');

    return [
      {
        label: labels.address,
        value: firstNonEmpty(
          branch.Address,
          ...fallbacks.map(item => item.Address)
        ),
      },
      {
        label: labels.phone,
        value: phone,
        href: phone ? `tel:${phone.replace(/[^+\d]/g, '')}` : undefined,
      },
      {
        label: labels.email,
        value: email,
        href: email ? `mailto:${email}` : undefined,
      },
      { label: labels.workingHours, value: workingHours },
    ].filter(detail => !!detail.value);
  };

  const locationBranches: DealerLocationBranch[] = branches.map(branch => ({
    id: branch.ID,
    name: branch.Name,
    city: placeLine(branch),
    description: firstNonEmpty(
      branch.Description,
      t.dealer.fallbackCardDescription
    ),
    image: firstNonEmpty(getImageUrl(branch), headOfficePhoto),
    imageAlt: fill(t.dealer.branchImageAlt, { branch: branch.Name }),
    ...(hasCoordinates(branch)
      ? {
          latitude: Number(branch.Latitude),
          longitude: Number(branch.Longitude),
        }
      : {}),
    details: detailsFor(branch),
    directionsQuery: firstNonEmpty(
      branch.Address,
      ...fallbacks.map(item => item.Address)
    ),
  }));

  const { specs, ctaText, emptyValue, ...lineupLabels } = t.lineup;

  const lineupItems = models.map(model => ({
    title: model.name,
    image: model.hero.image,
    imageAlt: model.hero.imageAlt,
    specs: specs.map(row => ({
      icon: row.icon,
      label: row.label,
      value: model.variants[0]?.specs[row.key] || emptyValue,
    })),
    cta: { action: 'url', text: ctaText, url: modelHref(model) },
  }));

  const others = dealers
    .filter(item => item.id !== dealer.id)
    .map(item => ({
      title: item.name,
      address: firstNonEmpty(
        item.headquarters.Address,
        item.headquarters.CityName
      ),
      image: firstNonEmpty(
        getImageUrl(item.headquarters),
        t.dealer.fallbackImage
      ),
      imageAlt: fill(t.others.imageAlt, { company: withoutBrand(item.name) }),
      cta: {
        action: 'url',
        text: t.others.ctaText,
        url: `/dealers/${item.slug}`,
      },
    }));

  return (
    <main>
      <DealerHero
        {...t.hero}
        title={dealer.name}
        image={heroImage}
        mobileImage={heroMobileImage}
        imageAlt={fill(t.hero.imageAlt, { company: withoutBrand(dealer.name) })}
        cta={{
          ...t.hero.cta,
          extraPayload: { dealer: dealer.name },
          branchCompanyId: dealer.id,
        }}
        overlays={HERO_OVERLAYS}
      />
      <DealerLocation
        id={t.dealer.id}
        title={fill(t.dealer.title, { company: withoutBrand(dealer.name) })}
        description={t.dealer.description}
        branches={locationBranches}
        flag={t.dealer.flag}
        flagAlt={t.dealer.flagAlt}
        image={headOfficePhoto}
        imageAlt={fill(t.dealer.branchImageAlt, { branch: headquarters.Name })}
        zoom={t.dealer.zoom}
        directionsText={t.dealer.directionsText}
      />
      <ModelSpecCards {...lineupLabels} items={lineupItems} />
      {/* The visit form asks nothing about the dealer, so the ticket is tagged
          from here instead: `companyBranchId` is the field the general-inquiry
          endpoint reads (it is what the branch dropdown submits elsewhere), and
          the head office is the branch a visit to this dealer lands on. The
          market itself is not passed here — that is static per site and lives
          in the structure JSON `t.visit.structureUrl` names. */}
      <InquiryForm
        {...t.visit}
        extraPayload={{
          companyBranchId: headquarters.ID,
          companyId: dealer.id,
          dealer: dealer.name,
        }}
      />
      {others.length > 0 && (
        <DealerCards id={t.others.id} title={t.others.title} items={others} />
      )}
    </main>
  );
}
