export type CmsTenant = 'TCA' | 'Uzbekistan' | 'Tajikistan' | 'Turkmenistan';

const CMS_TENANT_BY_ID: Record<string, CmsTenant> = {
  uzbekistan: 'Uzbekistan',
  'uzbekistan-promo': 'Uzbekistan',
  tajikistan: 'Tajikistan',
  turkmenistan: 'Turkmenistan',
};

export function getCmsTenant(tenantId?: string): CmsTenant {
  if (!tenantId) return 'TCA';

  const tenant = CMS_TENANT_BY_ID[tenantId];

  if (!tenant) {
    console.warn(
      `Unknown website tenant id "${tenantId}" — falling back to TCA.`
    );
    return 'TCA';
  }

  return tenant;
}
