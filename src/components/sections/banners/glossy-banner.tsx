import BannerTextsContainer from '@/components/sections/banners/components/banner-texts-container';
import StandardMobileStyle from '@/components/sections/banners/components/standard-mobile-style';
import BannerWrapper from '@/components/sections/components/banner-wrapper';
import ActionButton from '@/components/sections/components/action-button';
import LineContent from '@/components/general/LineContent';
import CustomImage from '@/components/general/custom-image';
import { SM_BREAKPOINT } from '@/lib/configs';
import { BannerOverlayProps, SectionBaseProps } from '@/types/section';
import { cn } from '@/lib/utils';

type PillButton = { label: string; iconSrc?: string; anchor: string };

export type GlossyBannerProps = SectionBaseProps &
  BannerOverlayProps & {
    image: string;
    mobileImage: string;
    imageAlt: string;
    title: string;
    description: string;
    pillButtons: PillButton[];
    socialMedia?: boolean;
    children?: React.ReactNode;
  };

const GlassyUIText = ({
  label,
  iconSrc,
  className,
}: PillButton & { className?: string }) => (
  <div
    className={cn('flex items-center justify-center gap-2 truncate', className)}
  >
    {iconSrc && (
      <CustomImage src={iconSrc} className="size-3 shrink-0 sm:size-4.5" />
    )}
    <span
      className="pb-0.5 text-[13px] text-white/90 drop-shadow-[0_0_12px_rgba(255,255,255,0.8)] sm:text-[14px] md:text-[16px]"
      dangerouslySetInnerHTML={{ __html: label }}
    />
  </div>
);

const GlassyUIButton = (props: PillButton & { className?: string }) => (
  <div
    className={cn(
      `overflow-hidden rounded-md border border-white/30 bg-white/10 px-1.5 py-2 shadow-[0_8px_30px_rgba(0,0,0,0.08),inset_0_1px_2px_rgba(255,255,255,0.08)] backdrop-blur-xl sm:px-5 sm:py-2.5 md:px-3.5`,
      props.className
    )}
  >
    <GlassyUIText
      {...props}
      className="absolute left-0 z-10 w-full scale-x-101 scale-y-130 opacity-30 blur-[2px]"
    />
    <GlassyUIText {...props} className="relative z-20 w-full" />
  </div>
);

function PillButtons({
  className = '',
  buttons,
}: {
  className?: string;
  buttons: PillButton[];
}) {
  return (
    <div
      className={`pointer-events-auto grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:gap-3 lg:gap-4 ${className}`}
    >
      {buttons.map(pillButton => (
        <ActionButton
          key={pillButton.label}
          action="url"
          url={pillButton.anchor}
        >
          <GlassyUIButton {...pillButton} />
        </ActionButton>
      ))}
    </div>
  );
}

export default function GlossyBanner({
  id,
  image,
  mobileImage,
  imageAlt,
  title,
  description,
  pillButtons,
  socialMedia = true,
  children,
  overlays,
}: GlossyBannerProps) {
  return (
    <BannerWrapper socialMedia={socialMedia} id={id}>
      <CustomImage
        priority
        fetchPriority="high"
        src={image}
        mobileSrc={mobileImage}
        alt={imageAlt}
        breakPoint={SM_BREAKPOINT}
        className="absolute top-0 left-0 size-full object-cover object-bottom"
      />

      <BannerTextsContainer>
        <div className="absolute z-10 size-full">
          {overlays}

          <StandardMobileStyle
            className="[&_.mobile-title]:font-light!"
            title={title}
            description={description}
          />
          <div className="mt-4 px-6 sm:hidden">
            <PillButtons buttons={pillButtons} />
          </div>

          {/* Desktop */}
          <div className="mt-[40%] hidden h-full w-full flex-col sm:mt-27.5 sm:flex lg:mt-35 xl:mt-55.5">
            <LineContent>
              <div
                className="max-w-125 -translate-y-2.5 text-[14px]! font-light text-white sm:block lg:-translate-y-3.5 lg:text-[16px]! xl:max-w-187.5 xl:text-[18px]! 2xl:-translate-y-3.5"
                dangerouslySetInnerHTML={{ __html: description }}
              />
            </LineContent>

            <div className="packed-banner">
              <h2
                className="text-[32px] leading-7 font-light! text-white uppercase lg:text-[47px] lg:leading-13 2xl:mt-[0.5%] 2xl:text-[64px] 2xl:leading-17"
                dangerouslySetInnerHTML={{ __html: title }}
              />

              <PillButtons
                buttons={pillButtons}
                className="mt-[2%] lg:mt-[3%] 2xl:lg:mt-[2%]"
              />
            </div>
          </div>
        </div>
      </BannerTextsContainer>

      {children}
    </BannerWrapper>
  );
}
