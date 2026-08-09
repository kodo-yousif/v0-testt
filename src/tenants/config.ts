export const DEFAULT_FORMS = {
  contactUsModal: '/forms/request-a-call.json',
  generalInquiry: '/forms/general-inquiry.json',
  inlineInquiry: '/forms/contact-us.json',
  testDriveModal: '/forms/partial-test-drive.json',
  consultation: '/forms/consultation.json',
  partialConsultation: '/forms/partial-consultation.json',
  promo: '/forms/promo.json',
  sscLookup: '/forms/ssc-lookup.json',
} as const;

export type FormSlot = keyof typeof DEFAULT_FORMS;
export type TenantForms = Record<FormSlot, string>;

export type TenantConfig = {
  id: string;
  name: string;
  locales: string[];
  defaultLocale: string;
  domain: string;
  regionId?: string;
  regionName?: string;
  forms?: Partial<TenantForms>;
};

export const DEFAULT_DOMAIN = 'https://www.toyota-centralasia.com';

export const TENANTS: TenantConfig[] = [
  {
    id: 'uzbekistan',
    name: 'Toyota Uzbekistan',
    locales: ['ru', 'en'],
    defaultLocale: 'ru',
    domain: 'https://uzbekistan.toyota-centralasia.com',
    regionId: 'yde5d',
    regionName: 'Uzbekistan',
    // Own structures so the ticket carries the Uzbek region and the dealer
    // dropdown is filtered to it; the shared defaults carry no region at all.
    forms: {
      contactUsModal: '/forms/uzbekistan/contact-us.json',
      generalInquiry: '/forms/uzbekistan/general-inquiry.json',
      inlineInquiry: '/forms/uzbekistan/inquiry.json',
      testDriveModal: '/forms/uzbekistan/partial-test-drive.json',
      consultation: '/forms/uzbekistan/consultation.json',
      partialConsultation: '/forms/uzbekistan/partial-consultation.json',
      sscLookup: '/forms/uzbekistan/ssc-lookup.json',
    },
  },
  {
    id: 'uzbekistan-promo',
    name: 'Toyota Uzbekistan',
    locales: ['ru'],
    defaultLocale: 'ru',
    domain: 'https://uzbekistan-promo.toyota-centralasia.com',
    regionId: 'yde5d',
    regionName: 'Uzbekistan',
    forms: {
      contactUsModal: '/forms/uzbekistan-promo/contact-us.json',
      promo: '/forms/uzbekistan-promo/promo.json',
      sscLookup: '/forms/uzbekistan-promo/ssc-lookup.json',
    },
  },
  {
    id: 'turkmenistan',
    name: 'Toyota Turkmenistan',
    locales: ['ru', 'en'],
    defaultLocale: 'ru',
    domain: 'https://turkmenistan.toyota-centralasia.com',
    regionId: 'NPY2p',
    regionName: 'Turkmenistan',
    forms: {
      contactUsModal: '/forms/turkmenistan/contact-us.json',
      generalInquiry: '/forms/turkmenistan/general-inquiry.json',
      inlineInquiry: '/forms/turkmenistan/inquiry.json',
      testDriveModal: '/forms/turkmenistan/partial-test-drive.json',
      consultation: '/forms/turkmenistan/consultation.json',
      partialConsultation: '/forms/turkmenistan/partial-consultation.json',
      sscLookup: '/forms/turkmenistan/ssc-lookup.json',
    },
  },
  {
    id: 'tajikistan',
    name: 'Toyota Tajikistan',
    locales: ['ru', 'en'],
    defaultLocale: 'ru',
    domain: 'https://tajikistan.toyota-centralasia.com',
    regionId: 'mpAZd',
    regionName: 'Tajikistan',
    forms: {
      contactUsModal: '/forms/tajikistan/contact-us.json',
      generalInquiry: '/forms/tajikistan/general-inquiry.json',
      inlineInquiry: '/forms/tajikistan/inquiry.json',
      testDriveModal: '/forms/tajikistan/partial-test-drive.json',
      consultation: '/forms/tajikistan/consultation.json',
      partialConsultation: '/forms/tajikistan/partial-consultation.json',
      sscLookup: '/forms/tajikistan/ssc-lookup.json',
    },
  },
];

export function getTenantForms(tenantId?: string): TenantForms {
  return {
    ...DEFAULT_FORMS,
    ...(tenantId ? getTenantById(tenantId)?.forms : undefined),
  };
}

export function getTenantById(id: string): TenantConfig | undefined {
  return TENANTS.find(t => t.id === id);
}

export function getTenantByHost(host: string): TenantConfig | undefined {
  if (!host) return undefined;

  const hostname = host.split(':')[0].toLowerCase();

  return TENANTS.find(tenant => {
    const tenantHost = tenant.domain.replace(/^https?:\/\//, '').toLowerCase();
    return hostname === tenantHost || hostname.includes(tenantHost);
  });
}

export const TENANT_IDS = TENANTS.map(t => t.id);
