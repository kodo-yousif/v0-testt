import { cache } from 'react';
import { Locale } from 'next-intl';
import { fetchIdentityData } from './general';
import { Company, CompanyBranch } from './types';

/**
 * Dealer companies and their branches, from the Identity API.
 *
 * Two calls, joined here: `/website/company` carries the company-level fields
 * (legal name, short code, the head-office city in `Address`) and
 * `/website/company-branch` carries everything visual and locational. A company
 * has no photo, description or coordinates of its own — those only exist per
 * branch, which is why `DealerCompany` exposes a resolved `headquarters` and the
 * page falls back to it (and then to the first branch) for anything missing.
 *
 * Both calls take the tenant's `regionId`, so a market only ever sees its own
 * dealers. On the company side that filter also implies Identity's Website
 * publish target — a company with no branch published to the site is not
 * returned at all.
 */

const COMPANIES_PATH = '/website/company?companyType=RetailerOrDealer';
const BRANCHES_PATH = '/website/company-branch?companyType=RetailerOrDealer';

/**
 * Slugs are built from the company's name in this locale, never the visitor's.
 * Identity localizes company names — Taj Motors is "Тойота Центр Душанбе" in ru
 * — so a slug derived from the current locale would give every language its own
 * URL, break the language switcher on the page and, in a non-latin locale, fold
 * away to nothing at all.
 */
const SLUG_LOCALE = 'en' as Locale;

export type DealerCompany = {
  /** Identity hash id, e.g. "zARYd". */
  id: string;
  /** Display name, trimmed — Identity's values carry trailing spaces. */
  name: string;
  /** URL segment of `/dealers/<slug>`, derived from the name. */
  slug: string;
  company: Company | undefined;
  /** Every branch of the company, head office first. */
  branches: CompanyBranch[];
  /**
   * The head office: the branch whose city is named in the company's `Address`,
   * falling back to the lowest `DisplayOrder`. Identity has no headquarters
   * flag — swap this for the real field if one is ever added.
   */
  headquarters: CompanyBranch;
};

/**
 * "Taj Motors " → "taj-motors". Names are latin across all three markets, so a
 * plain ascii fold is enough; anything unmappable is dropped rather than
 * transliterated, and a name that folds to nothing keeps the company out of the
 * nav instead of claiming the empty URL.
 */
export function dealerSlug(name: string): string {
  return name
    .normalize('NFKD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const byDisplayOrder = (a: CompanyBranch, b: CompanyBranch) =>
  (a.DisplayOrder ?? Number.MAX_SAFE_INTEGER) -
  (b.DisplayOrder ?? Number.MAX_SAFE_INTEGER);

const normalize = (value?: string | null) =>
  value
    ?.toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();

/**
 * The head office, in three passes: a branch whose address matches the
 * company's, then a branch sitting in the city the company's address names,
 * then the lowest `DisplayOrder`. Both addresses are free text — the company's
 * is often just a city ("Dushanbe"), the branch's a full street line — so the
 * first pass accepts containment either way round.
 */
function resolveHeadquarters(
  branches: CompanyBranch[],
  company?: Company
): CompanyBranch {
  const address = normalize(company?.Address);

  if (address) {
    const sameAddress = branches.find(branch => {
      const branchAddress = normalize(branch.Address);

      return (
        !!branchAddress &&
        (branchAddress.includes(address) || address.includes(branchAddress))
      );
    });

    if (sameAddress) return sameAddress;

    const inAddressCity = branches.find(branch => {
      const city = normalize(branch.CityName);

      return !!city && address.includes(city);
    });

    if (inAddressCity) return inAddressCity;
  }

  return branches[0];
}

/**
 * Every dealer company in a region, ordered by `CompanyDisplayOrder` then name,
 * each with its branches. Companies with no branch are skipped: without one
 * there is no address, no photo and no map pin, so the page would be empty.
 *
 * `cache` dedupes this across the layout (nav), the page and the sitemap within
 * one request — the fetches themselves are `no-store`, per the caching policy.
 */
const getCompanies = cache(
  async (locale: Locale, regionId?: string): Promise<Map<string, Company>> => {
    const companies = (await fetchIdentityData(
      `${COMPANIES_PATH}${regionId ? `&regionId=${regionId}` : ''}`,
      locale,
      {}
    )) as Company[] | false;

    const byId = new Map<string, Company>();

    if (Array.isArray(companies)) {
      for (const company of companies) byId.set(company.ID, company);
    }

    return byId;
  }
);

export const getDealerCompanies = cache(
  async (locale: Locale, regionId?: string): Promise<DealerCompany[]> => {
    const regionQuery = regionId ? `&regionId=${regionId}` : '';

    // `cache` collapses the two company calls into one when the visitor is
    // already on the slug locale.
    const [byId, canonical, branches] = await Promise.all([
      getCompanies(locale, regionId),
      getCompanies(SLUG_LOCALE, regionId),
      fetchIdentityData(
        `${BRANCHES_PATH}${regionQuery}`,
        locale,
        {}
      ) as Promise<CompanyBranch[] | false>,
    ]);

    if (!Array.isArray(branches)) return [];

    const grouped = new Map<string, CompanyBranch[]>();
    for (const branch of branches) {
      if (!branch?.CompanyId) continue;
      const existing = grouped.get(branch.CompanyId);
      if (existing) existing.push(branch);
      else grouped.set(branch.CompanyId, [branch]);
    }

    const dealers: DealerCompany[] = [];

    for (const [companyId, companyBranches] of grouped) {
      const company = byId.get(companyId);
      const name = (company?.Name ?? companyBranches[0]?.CompanyName ?? '')
        .replace(/\s+/g, ' ')
        .trim();

      // Name in the slug locale first (readable and stable), then the codes,
      // which are latin by construction — a company that yields none of them
      // stays out of the nav rather than claiming an empty URL.
      const identity = canonical.get(companyId) ?? company;
      const slug =
        dealerSlug(identity?.Name ?? '') ||
        dealerSlug(identity?.ShortCode ?? '') ||
        dealerSlug(identity?.IntegrationId ?? '');

      if (!name || !slug) continue;

      const sorted = [...companyBranches].sort(byDisplayOrder);
      const headquarters = resolveHeadquarters(sorted, company);

      dealers.push({
        id: companyId,
        name,
        slug,
        company,
        // Head office first, so "the first branch" fallback is also the most
        // representative one and the map opens on it.
        branches: [headquarters, ...sorted.filter(b => b !== headquarters)],
        headquarters,
      });
    }

    return dealers.sort(
      (a, b) =>
        (a.branches[0].CompanyDisplayOrder ?? Number.MAX_SAFE_INTEGER) -
          (b.branches[0].CompanyDisplayOrder ?? Number.MAX_SAFE_INTEGER) ||
        a.name.localeCompare(b.name)
    );
  }
);

/** One dealer company by its URL slug, or `undefined` when the slug is stale. */
export async function getDealerCompany(
  locale: Locale,
  slug: string,
  regionId?: string
): Promise<DealerCompany | undefined> {
  const dealers = await getDealerCompanies(locale, regionId);

  return dealers.find(dealer => dealer.slug === slug);
}
