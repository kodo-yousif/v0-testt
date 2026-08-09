import CustomImage from '@/components/general/custom-image';
import ToyotaIcon from '@/components/icons/toyota-icon';
import TestDriveFormEmbed from './test-drive-form-embed';
import { FeedbackFormBannerProps } from '../feedback-form-banner';

export default function FeedbackFormBannerMobile({
  title,
  description,
  formTitle,
  formSubtitle,
  formButtonText,
  formStructureUrl,
}: FeedbackFormBannerProps) {
  return (
    <div className="bg-linear-to-br from-[#B90000] to-[#5B0000] lg:hidden">
      <div className="relative flex w-full flex-col items-center gap-4 py-6 pb-10 text-white">
        {/* Decorative quotation glyph, faded behind the copy. */}
        <CustomImage
          alt=""
          aria-hidden
          StaticIImage
          src="/general-use/quotation.avif"
          className="absolute top-20 left-5 h-auto w-22.5 opacity-18"
        />

        <h2
          className="toyota-book w-[90%] text-center text-[23px] uppercase *:text-[23px]"
          dangerouslySetInnerHTML={{ __html: title }}
        />

        <div
          className="paragraph w-[90%] ps-12 text-left! *:text-[14px]! [&_p]:text-left!"
          dangerouslySetInnerHTML={{ __html: description }}
        />
      </div>

      <div className="bg-white pb-5 shadow-[0px_11.1px_22.21px_rgba(13,16,45,0.10)]">
        <div className="standard-padding pt-6 text-center">
          <h3
            className="mt-0 text-[30px] text-[#1C244B] uppercase"
            dangerouslySetInnerHTML={{ __html: formTitle }}
          />
          <div
            className="mb-4 text-[16px] font-light text-[#172640]"
            dangerouslySetInnerHTML={{ __html: formSubtitle }}
          />
        </div>
        <div className="my-6 px-6">
          <TestDriveFormEmbed
            buttonText={formButtonText}
            structureUrl={formStructureUrl}
          />
        </div>
      </div>

      {/* Red foot band closing the panel, mirroring the logo the desktop puts on top. */}
      {/* Full-bleed rules that fade out at the edges, so neither one ends on a hard cut. */}
      <div className="flex items-center gap-5 py-5">
        <div className="h-px flex-1 bg-linear-to-r from-transparent to-white/45" />
        <ToyotaIcon aria-hidden className="h-7.5 w-auto shrink-0 text-white" />
        <div className="h-px flex-1 bg-linear-to-l from-transparent to-white/45" />
      </div>
    </div>
  );
}
