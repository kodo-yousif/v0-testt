import { EnvConfig } from '@/contexts/env-context';

export default function getPublicEnvironmentVariables(): EnvConfig {
  return {
    storageBaseUrl: process.env.STORAGE_BASE_URL || '',
    cachedStorageBaseUrl: process.env.CACHED_STORAGE_BASE_URL || '',
    cmsVehicleFunctionsBaseUrl:
      process.env.CMS_VEHICLE_FUNCTIONS_BASE_URL || '',
    unauthorizedSscLookupBaseUrl:
      process.env.UNAUTHORIZED_SSC_LOOKUP_BASE_URL || '',
    sscRecaptchaSiteKey: process.env.SSC_RECAPTCHA_SITE_KEY || '',
  };
}
