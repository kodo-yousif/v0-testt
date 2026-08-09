import { getTenantTranslator } from '@/i18n/tenant-messages';
import { FooterContent } from '@/components/Footer';
import CustomImage from '@/components/general/custom-image';

/** Only finished pages are linked — the rest stay commented until they ship. */
const NAV_KEYS = [
  { key: 'home', href: '/' },
  { key: 'models', href: '/models' },
  { key: 'service', href: '/service' },
  { key: 'financing', href: '/financing' },
  { key: 'promotions', href: '/promotions' },
  { key: 'about', href: '/about' },
  { key: 'dealers', href: '/dealers' },
  { key: 'support', href: '/support' },
] as const;

export function getTurkmenistanFooterContent(locale: string): FooterContent {
  const t = getTenantTranslator('turkmenistan', locale, 'Footer');
  const tNav = getTenantTranslator('turkmenistan', locale, 'Nav');

  return {
    logo: (
      <CustomImage
        src="/footer-logo.svg"
        alt={t('logoAlt')}
        className="h-auto w-full max-w-[25vw] xl:max-w-[85%]"
      />
    ),
    missionTitle: t('missionTitle'),
    missionText: t('missionText'),
    linkColumns: [
      {
        title: t('linksTitle'),
        subColumns: 2,
        links: NAV_KEYS.map(item => ({
          text: tNav(item.key),
          href: item.href,
        })),
      },
    ],
    contactTitle: t('contactTitle'),
    contact: {
      phoneLabel: t('phoneLabel'),
      phone: t('phone'),
      phoneHref: `tel:${t('phone').replace(/\s/g, '')}`,
      emailLabel: t('emailLabel'),
      email: t('email'),
      emailHref: `mailto:${t('email')}`,
      addressLabel: t('addressLabel'),
      address: <span dangerouslySetInnerHTML={{ __html: t.raw('address') }} />,
    },
    callButtonText: t('contactCta'),
    followTitle: t('followTitle'),
    legalLinks: [{ text: t('legal'), href: '/legal-information' }],
    copyrightText: t('copyright'),
  };
}
