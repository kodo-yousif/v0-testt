import { getTenantById } from '@/tenants/config';

/**
 * The uzbekistan-promo tenant's origin. The canonical value lives in the tenant
 * registry (`src/tenants/config.ts`) alongside every other tenant's domain —
 * this is only a convenience re-export for the uzbekistan-promo route tree.
 */
export const UZBEKISTAN_PROMO_DOMAIN =
  getTenantById('uzbekistan-promo')!.domain;
