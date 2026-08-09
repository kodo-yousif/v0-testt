'use client';

import { ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import { Fragment } from 'react';
import { Separator } from './ui/separator';
import { cn } from '@/lib/utils';
import { Link, usePathname } from '@/i18n/navigation';
import { TriangleIcon } from 'lucide-react';
import ContactUs from './modals/contact-us';
import NavigationLink from './general/navigation-link';
import { paths } from '@/store/static-variables';
import { useSocialMedias } from '@/contexts/cms-data-context';
import CustomImage from './general/custom-image';
import ToyotaButton from './general/toyota-button';

export type FooterContent = {
  /** Replaces the default Toyota Central Asia icon + wordmark block. */
  logo: ReactNode;
  missionTitle: string;
  missionText: string;
  linkColumns: Array<{
    title: string;
    links: Array<{ text: string; href: string }>;
    subColumns?: number;
  }>;
  contactTitle: string;
  contact: {
    phoneLabel: string;
    phone: string;
    phoneHref: string;
    emailLabel: string;
    email: string;
    emailHref: string;
    addressLabel: string;
    address: ReactNode;
  };
  callButtonText: string;
  followTitle: string;
  legalLinks: Array<{ text: string; href: string }>;
  copyrightText: string;
};

type FooterProps = {
  /** Tenant override — when omitted, renders the default Toyota Central Asia content (unchanged). */
  content?: FooterContent;
};

export default function Footer({ content }: FooterProps) {
  const socialMedias = useSocialMedias();

  const t = useTranslations('Nav');
  const path = usePathname();
  // Lazily evaluated: only calls t('legalInformation') when content doesn't
  // supply its own legalLinks, so a tenant's Nav namespace never needs that key.
  const legalLinks = content?.legalLinks ?? [
    { text: t('legalInformation'), href: paths.legalInformation },
  ];

  if (content) {
    return (
      <footer className="mt-12 md:mt-28 [&_.navigation-link-belt]:bg-[#C62122]">
        <div className="relative mb-4 flex h-0.5 w-full items-center xl:mb-0">
          <div className="absolute inset-x-0 top-1/2 h-0.5 bg-[#b2b2b2]" />
          <TriangleIcon className="absolute -top-0.5 left-0 hidden size-2 translate-x-[-0.5px] rotate-90 fill-[#b2b2b2] text-[#b2b2b2] xl:block" />
          <TriangleIcon className="absolute -top-0.5 right-0 hidden size-2 translate-x-[0.5px] -rotate-90 fill-[#b2b2b2] text-[#b2b2b2] xl:block" />
        </div>
        <div className="standard-padding flex flex-col py-4 xl:mx-auto xl:max-w-380 xl:flex-row xl:justify-between xl:gap-6 xl:py-20">
          <div className="xl:max-w-75">
            {content.logo}
            <Separator className="mt-7 hidden bg-black xl:block" />
            <div className="mt-6">
              <h2 className="mb-2 text-[18px] font-semibold text-[#484848] 2xl:text-[24px]!">
                {content.missionTitle}
              </h2>
              <p className="text-[14px]! font-light text-[#515151] 2xl:text-[18px]!">
                {content.missionText}
              </p>
            </div>
          </div>

          <div className="mt-6 flex gap-10 font-light text-[#515151] xl:mt-0 2xl:gap-20 [&_a]:pb-1 [&_a]:text-[16px] 2xl:[&_a]:text-[18px]">
            {content.linkColumns.map(column => (
              <div key={column.title} className="flex w-fit flex-col gap-3">
                <h3 className="text-[22px] font-semibold text-[#484848]">
                  {column.title}
                </h3>
                <div
                  className="grid grid-flow-col justify-items-start gap-x-4 gap-y-3 xl:gap-x-10"
                  style={{
                    gridTemplateRows: `repeat(${Math.ceil(
                      column.links.length / (column.subColumns ?? 1)
                    )}, auto)`,
                  }}
                >
                  {column.links.map(link => (
                    <NavigationLink
                      key={link.href}
                      text={link.text}
                      href={link.href}
                      isActive={path === link.href}
                      className="ps-0 font-light text-[#515151]"
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 xl:mt-0">
            <h2 className="mb-3 text-[22px] font-semibold text-[#484848]">
              {content.contactTitle}
            </h2>
            <div className="flex flex-col gap-3 text-[16px]! lg:pt-1 2xl:text-[18px]!">
              <div className="flex flex-col">
                <h3 className="text-black">{content.contact.phoneLabel}</h3>
                <NavigationLink
                  target="_blank"
                  href={content.contact.phoneHref}
                  text={content.contact.phone}
                  className="w-fit p-0 pb-1 font-light text-[#515151]"
                />
              </div>
              <div className="flex flex-col">
                <h3 className="text-black">{content.contact.emailLabel}</h3>
                <NavigationLink
                  target="_blank"
                  href={content.contact.emailHref}
                  text={content.contact.email}
                  className="w-fit p-0 pb-1 font-light text-[#515151]"
                />
              </div>
              <div className="flex flex-col">
                <h3 className="text-black">{content.contact.addressLabel}</h3>
                <div className="w-fit p-0 pb-1 font-light text-[#515151]">
                  {content.contact.address}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 mb-2 xl:mt-0 xl:mb-0 xl:flex xl:flex-col">
            <ContactUs>
              <ToyotaButton
                text={content.callButtonText}
                className="toyota-book mb-[70px] hidden max-w-[246px] text-[16px]! xl:flex"
              />
            </ContactUs>

            <div>
              <h2 className="mb-6 text-[22px] font-semibold text-[#484848]">
                {content.followTitle}
              </h2>
              <div className="flex justify-start gap-4">
                {socialMedias?.['social-links'] &&
                  socialMedias['social-links'].map(social => (
                    <Link
                      target="_blank"
                      href={social.url}
                      key={social.name}
                      rel="noopener noreferrer"
                      title={`Toyota on ${social.name}`}
                      aria-label={`Toyota on ${social.name}`}
                      className="group relative flex aspect-square w-[50px] items-center justify-center border border-black"
                    >
                      <CustomImage
                        src={social.blackImage}
                        className="absolute size-[70%] group-hover:opacity-0"
                      />

                      <CustomImage
                        src={social.image}
                        className="size-[70%] opacity-0 group-hover:opacity-100"
                      />
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        </div>
        <div
          className={cn('xl:text-md bg-[#1E1E1E] p-4 text-sm text-[#A7A7A7]')}
        >
          <div
            className={cn(
              'container flex flex-col gap-7 xl:flex-row xl:items-center xl:justify-between xl:gap-0'
            )}
          >
            <div className="flex flex-wrap items-center justify-center gap-x-3">
              {legalLinks.map((link, linkIdx) => (
                <Fragment key={link.text}>
                  <NavigationLink
                    text={link.text}
                    href={link.href}
                    className="px-0 text-[14px]! font-light text-[#a7a7a7] hover:text-white/80 xl:text-[17px]! [&_.belt]:bg-white/80"
                  />
                  {linkIdx !== legalLinks.length - 1 && (
                    <Separator
                      orientation="vertical"
                      className="h-[13px]! bg-[#A7A7A7] xl:h-5! xl:translate-y-[2px]"
                    />
                  )}
                </Fragment>
              ))}
            </div>

            <div className="text-center text-[14px] font-light text-[#a7a7a7] xl:text-[17px]">
              {content.copyrightText}
            </div>
          </div>
        </div>
      </footer>
    );
  }

  const links = legalLinks;

  return (
    <footer className="mt-12 md:mt-28 [&_.navigation-link-belt]:bg-[#C62122]">
      <div className="relative mb-4 flex h-0.5 w-full items-center xl:mb-0">
        <div className="absolute inset-x-0 top-1/2 h-0.5 bg-[#b2b2b2]" />
        <TriangleIcon className="absolute -top-0.5 left-0 hidden size-2 translate-x-[-0.5px] rotate-90 fill-[#b2b2b2] text-[#b2b2b2] xl:block" />
        <TriangleIcon className="absolute -top-0.5 right-0 hidden size-2 translate-x-[0.5px] -rotate-90 fill-[#b2b2b2] text-[#b2b2b2] xl:block" />
      </div>
      <div className="standard-padding flex flex-col py-4 xl:mx-auto xl:max-w-380 xl:flex-row xl:justify-between xl:gap-6 xl:py-20">
        <div className="xl:max-w-75">
          <CustomImage
            src="/footer-logo.svg"
            alt={t('logoAlt')}
            className="h-auto w-full max-w-[25vw] xl:max-w-[85%]"
          />
          <Separator className="mt-7 hidden bg-black xl:block" />
          <div className="mt-6">
            <h2 className="mb-2 text-[18px] font-semibold text-[#484848] 2xl:text-[24px]!">
              {t('missionTitle')}
            </h2>
            <p className="text-[14px]! font-light text-[#515151] 2xl:text-[18px]!">
              {t('missionText')}
            </p>
          </div>
        </div>
        <div className="mt-6 flex gap-10 font-light text-[#515151] xl:mt-0 2xl:gap-20 [&_a]:pb-1 [&_a]:text-[16px] 2xl:[&_a]:text-[18px]">
          <div className="flex w-fit flex-col gap-3">
            <h3 className="text-[22px] font-semibold text-[#484848]">
              {t('linksTitle')}
            </h3>
            <NavigationLink
              text={t('home')}
              href={paths.home}
              isActive={path === paths.home}
              className="ps-0 font-light text-[#515151]"
            />
            <NavigationLink
              text={t('models')}
              href={paths.models}
              isActive={path === paths.models}
              className="ps-0 font-light text-[#515151]"
            />
            <NavigationLink
              text={t('aboutHev')}
              href={paths.hev}
              isActive={path === paths.hev}
              className="ps-0 font-light text-[#515151]"
            />
            <NavigationLink
              text={t('dealers')}
              href={paths.dealers}
              isActive={path === paths.dealers}
              className="ps-0 font-light text-[#515151]"
            />
            <NavigationLink
              text={t('Service Campaign')}
              href={paths.sarii}
              isActive={path === paths.sarii}
              className="ps-0 font-light text-[#515151]"
            />
          </div>
          <div className="flex w-fit flex-col gap-3">
            <h3 className="text-[22px] font-semibold text-[#484848]">
              {t('aboutTitle')}
            </h3>
            <NavigationLink
              text={t('history')}
              href={paths.history}
              isActive={path === paths.history}
              className="ps-0 font-light text-[#515151]"
            />
            <NavigationLink
              text={t('ourLife')}
              href={paths.ourLife}
              isActive={path === paths.ourLife}
              className="ps-0 font-light text-[#515151]"
            />
            <NavigationLink
              text={t('vacancies')}
              href={paths.vacancies}
              isActive={path === paths.vacancies}
              className="ps-0 font-light text-[#515151]"
            />
            <NavigationLink
              text={t('local')}
              href={paths.local}
              isActive={path === paths.local}
              className="ps-0 font-light text-[#515151]"
            />
            <NavigationLink
              text={t('contacts')}
              href={paths.contact}
              isActive={path === paths.contact}
              className="ps-0 font-light text-[#515151]"
            />
          </div>
        </div>

        <div className="mt-6 xl:mt-0">
          <h2 className="mb-3 text-[22px] font-semibold text-[#484848]">
            {t('contactTitle')}
          </h2>
          <div className="flex flex-col gap-3 text-[16px]! lg:pt-1 2xl:text-[18px]!">
            <div className="flex flex-col">
              <h3 className="text-black">{t('phone')}</h3>
              <NavigationLink
                target="_blank"
                href="tel:1867"
                text="1867"
                className="w-fit p-0 pb-1 font-light text-[#515151]"
              />
            </div>
            <div className="flex flex-col">
              <h3 className="text-black">{t('email')}</h3>
              <NavigationLink
                target="_blank"
                href="mailto::info@toyota-centralasia.com"
                text="info@toyota-centralasia.com"
                className="w-fit p-0 pb-1 font-light text-[#515151]"
              />
            </div>
            <div className="flex flex-col">
              <h3 className="text-black">{t('address')}</h3>
              <div className="w-fit p-0 pb-1 font-light text-[#515151]">
                Yakkasaroy tumani, Armugon MFY,
                <br />
                Kichik xalq yo‘li ko‘chasi, 10, Tashkent,
                <br />
                Uzbekistan 100121
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 mb-2 xl:mt-0 xl:mb-0 xl:flex xl:flex-col">
          <ContactUs>
            <ToyotaButton
              text={t('callButton')}
              className="toyota-book mb-[70px] hidden max-w-[246px] text-[16px]! xl:flex"
            />
          </ContactUs>

          <div>
            <h2 className="mb-6 text-[22px] font-semibold text-[#484848]">
              {t('followUs')}
            </h2>
            <div className="flex justify-start gap-4">
              {socialMedias?.['social-links'] &&
                socialMedias['social-links'].map(social => (
                  <Link
                    target="_blank"
                    href={social.url}
                    key={social.name}
                    rel="noopener noreferrer"
                    title={`Toyota Central Asia on ${social.name}`}
                    aria-label={`Toyota Central Asia on ${social.name}`}
                    className="group relative flex aspect-square w-[50px] items-center justify-center border border-black"
                  >
                    <CustomImage
                      src={social.blackImage}
                      className="absolute size-[70%] group-hover:opacity-0"
                    />

                    <CustomImage
                      src={social.image}
                      className="size-[70%] opacity-0 group-hover:opacity-100"
                    />
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </div>
      <div className={cn('xl:text-md bg-[#1E1E1E] p-4 text-sm text-[#A7A7A7]')}>
        <div
          className={cn(
            'container flex flex-col gap-7 xl:flex-row xl:items-center xl:justify-between xl:gap-0'
          )}
        >
          <div className="flex flex-wrap items-center justify-center gap-x-3">
            {links.map((link, linkIdx) => (
              <Fragment key={link.href}>
                <NavigationLink
                  text={link.text}
                  href={link.href}
                  className="px-0 text-[14px]! font-light text-[#a7a7a7] hover:text-white/80 xl:text-[17px]! [&_.belt]:bg-white/80"
                />
                {linkIdx !== links.length - 1 && (
                  <Separator
                    orientation="vertical"
                    className="h-[13px]! bg-[#A7A7A7] xl:h-5! xl:translate-y-[2px]"
                  />
                )}
              </Fragment>
            ))}
          </div>

          <div className="text-center text-[14px] font-light text-[#a7a7a7] xl:text-[17px]">
            {' '}
            ©{new Date().getFullYear()} {t('copyRight')}
          </div>
        </div>
      </div>
    </footer>
  );
}
