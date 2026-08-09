import CustomImage from '@/components/general/custom-image';
import ToyotaIcon from '@/components/icons/toyota-icon';
import BannerSocialMedias from '@/components/sections/components/banner-social-medias';
import { Link } from '@/i18n/navigation';
import { DEFAULT_ORIGIN } from '@/app/[locale]/constants';
import { SectionBaseProps } from '@/types/section';
import { PromoDialogData } from '@/types/promotion';
import PromoOfferButton from '@/components/sections/components/promo-offer-button';
import PromoScrollIndicator from './components/promo-scroll-indicator';

export type PromoHeroProps = SectionBaseProps & {
  title: string;
  description: string;
  image: string;
  mobileImage: string;
  dialogButtonText: string;
  /** Section the scroll arrow jumps to. */
  scrollTo: string;
  dialog: PromoDialogData;
  /** Section the offer button jumps to instead of opening `dialog` — kept
   *  separate from `scrollTo` so the two controls can differ. */
  offerScrollTo?: string;
};

export default function PromoHero({
  title,
  description,
  image,
  mobileImage,
  dialogButtonText,
  scrollTo,
  dialog,
  offerScrollTo,
}: PromoHeroProps) {
  return (
    <section className="relative">
      <div className="absolute left-1/2 z-1 container mx-auto flex w-full -translate-x-1/2 justify-between px-4 pt-6 md:pt-17.5 2xl:px-0">
        <Link href={DEFAULT_ORIGIN}>
          <ToyotaIcon className="h-10 text-white md:h-12.5" />
        </Link>
      </div>
      <div className="absolute bottom-[10%] left-1/2 z-1 container hidden w-full -translate-x-1/2 justify-end px-4 md:flex 2xl:px-0">
        <BannerSocialMedias className="mx-0! w-fit [&_a]:opacity-80 [&_a]:hover:opacity-100" />
      </div>
      <div className="absolute min-h-full min-w-full pt-7.5 text-white md:pt-17.5">
        <div className="flex flex-col justify-center pt-17.5 md:pt-24 xl:pt-20">
          <div className="flex items-center justify-center gap-6">
            <div className="hidden h-0.5 flex-1 rounded-full bg-linear-to-l from-white/50 to-white/0 md:block" />
            <h1
              className="section-title toyota-book max-w-full shrink-0 -translate-y-1 overflow-hidden px-6 text-center"
              dangerouslySetInnerHTML={{ __html: title }}
            />
            <div className="hidden h-0.5 flex-1 rounded-full bg-linear-to-r from-white/50 to-white/0 md:block" />
          </div>
          <div
            className="section-description px-6 pt-[6%] text-center md:mx-auto md:max-w-250 md:pt-6"
            dangerouslySetInnerHTML={{ __html: description }}
          />
          <PromoOfferButton
            text={dialogButtonText}
            dialog={dialog}
            scrollTo={offerScrollTo}
          />
          <BannerSocialMedias className="mt-5 w-fit md:hidden [&_a]:opacity-80 [&_a]:hover:opacity-100" />
        </div>
      </div>
      <PromoScrollIndicator target={scrollTo} />
      <CustomImage
        StaticIImage
        src={image}
        mobileSrc={mobileImage}
        className="aspect-430/932 min-h-dvh min-w-full md:aspect-1920/1080 md:h-dvh"
      />
    </section>
  );
}
