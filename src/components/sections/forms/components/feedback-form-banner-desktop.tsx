import CustomImage from '@/components/general/custom-image';
import ToyotaIcon from '@/components/icons/toyota-icon';
import TestDriveFormEmbed from './test-drive-form-embed';
import { FeedbackFormBannerProps } from '../feedback-form-banner';

export default function FeedbackFormBannerDesktop({
  title,
  description,
  formTitle,
  formSubtitle,
  formButtonText,
  formStructureUrl,
}: FeedbackFormBannerProps) {
  return (
    <div className="relative hidden bg-linear-to-br from-[#B90000] to-[#5B0000] py-20 lg:block">
      <div className="standard-padding absolute left-1/2 container -mt-6 -translate-x-1/2">
        <ToyotaIcon aria-hidden className="h-12.5 w-auto text-white" />
      </div>

      <div className="standard-padding container flex items-stretch gap-8 2xl:gap-10">
        <div className="relative flex flex-[55%] items-center py-20 ps-0">
          <div className="flex w-full flex-col items-center">
            <h2
              className="toyota-book w-full text-[40px] text-white uppercase *:text-[40px]"
              dangerouslySetInnerHTML={{ __html: title }}
            />

            <div className="mt-10 flex w-full items-start">
              {/* Decorative quotation glyph — the copy beside it carries the meaning. */}
              <CustomImage
                alt=""
                aria-hidden
                StaticIImage
                src="/general-use/quotation.avif"
                className="h-auto w-[14vw] shrink-0 translate-y-4 xl:-ml-5 2xl:-ml-10"
              />
              <div
                dangerouslySetInnerHTML={{ __html: description }}
                className="paragraph flex-1 pr-10 pl-5 text-left! text-white *:text-[22px]! 2xl:pr-2 [&_p]:text-left!"
              />
            </div>
          </div>
        </div>

        <div className="flex min-w-140 flex-[45%] items-center justify-center">
          <div className="w-full max-w-170 border-2 border-[#F1F1F1] bg-white px-6 py-10 shadow-[0px_11.1px_22.21px_rgba(13,16,45,0.10),0px_23.13px_46.27px_rgba(13,16,45,0.10)]">
            <div className="text-center">
              <h3
                className="mt-0 text-[30px] text-[#1C244B] uppercase"
                dangerouslySetInnerHTML={{ __html: formTitle }}
              />
              <div
                className="mb-4 text-[16px] font-light text-[#172640]"
                dangerouslySetInnerHTML={{ __html: formSubtitle }}
              />
            </div>
            <div className="mt-7 px-2">
              <TestDriveFormEmbed
                buttonText={formButtonText}
                structureUrl={formStructureUrl}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
