export const CMS_SAS =
  '?sv=2023-01-03&spr=https&st=2025-12-21T13%3A38%3A17Z&se=2999-12-22T13%3A38%3A00Z&sr=c&sp=rl&sig=pqiRRUA6hG83bVXVX6rBUtK24D2KkWsnztQ6RNk1fUc%3D';

/**
 * CDN origin for blob-hosted site assets (Azure Front Door in front of the
 * `tca-website` container). Deliberately a constant rather than
 * `CACHED_STORAGE_BASE_URL`: `resolveAssetUrl` runs in both server and client
 * components, and a value that only exists server-side would render a
 * different URL on each side and blow up hydration.
 */
export const BLOB_ASSETS_BASE_URL =
  'https://tca-storage-fchqc9fxcaahbjcg.a01.azurefd.net';

/** Path prefix marking a content-JSON asset path as blob-hosted. */
export const BLOB_ASSETS_PREFIX = '/site-assets/';

export const LOCALES = ['ru', 'en'] as const;

/** Main-site locales plus every tenant locale. */
export const ALL_LOCALES = ['ru', 'en'] as const;

export const SM_BREAKPOINT = 640;

export const MD_BREAKPOINT = 768;

export const LG_BREAKPOINT = 1024;

export const XL_BREAKPOINT = 1280;

export const NAVIGATION_SCROLL_OFFSET = 300;

export const PLACEHOLDER_SRC = '/placeholder.avif';

export const VehicleModels = ['NotSpecified', 'Passenger', 'SUV', 'Commercial'];
