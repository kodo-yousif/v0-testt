import { Locale } from 'next-intl';

import { fetchIdentityData } from './general';
import { CompanyBranch } from './types';

export type BranchCompanyType =
  'RetailerOrDealer' | 'SupplierOrServiceProvider';

export type CompanyBranches = {
  branches: CompanyBranch[];
  countries: Record<string, CompanyBranch[]>;
};

const EMPTY: CompanyBranches = { branches: [], countries: {} };

export default async function getCompanyBranches(
  companyType: BranchCompanyType,
  locale: Locale
): Promise<CompanyBranches> {
  const data = await fetchIdentityData(
    `/website/company-branch?companyType=${companyType}`,
    locale,
    {}
  );

  if (!Array.isArray(data)) {
    console.error(
      `Company branch response for ${companyType} was not an array`
    );
    return EMPTY;
  }

  const branches = data as CompanyBranch[];
  const countries: Record<string, CompanyBranch[]> = {};

  for (const branch of branches) {
    if (!branch?.CountryName) continue;

    (countries[branch.CountryName] ??= []).push(branch);
  }

  return { branches, countries };
}
