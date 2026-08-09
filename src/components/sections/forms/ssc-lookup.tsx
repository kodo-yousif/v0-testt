import CustomImage from '@/components/general/custom-image';
import { SectionBaseProps } from '@/types/section';
import { cn } from '@/lib/utils';
import SscLookupForm from './components/ssc-lookup-form';

export type SscLookupProps = SectionBaseProps & {
  /**
   * Optional lead-in above the image + form. Omit it (as the Tajikistan
   * service page does) and the panel's `formTitle` becomes the section
   * heading instead.
   */
  title?: string;
  description?: string;
  image: string;
  mobileImage: string;
  imageAlt: string;
  formTitle: string;
  formSubtitle: string;
  formDescription: string;
  formButtonText: string;
  titleAs?: 'h1' | 'h2';
  wideForm?: boolean;
};

export default function SscLookup({
  id,
  title,
  description,
  image,
  mobileImage,
  imageAlt,
  formTitle,
  formSubtitle,
  formDescription,
  formButtonText,
  titleAs: Title = 'h1',
  wideForm = false,
}: SscLookupProps) {
  // Without a lead-in, the panel heading has to carry the section's heading level.
  const FormTitle = title ? 'h3' : Title;

  return (
    <section
      id={id}
      className={cn('standard-padding container', title && 'mt-32 md:mt-36')}
    >
      {title && (
        <div className="flex flex-col">
          <Title
            className="banner-heading-style-1"
            dangerouslySetInnerHTML={{ __html: title }}
          />

          {description && (
            <div
              className="paragraph banner-description-style-1"
              dangerouslySetInnerHTML={{ __html: description }}
            />
          )}
        </div>
      )}
      <div
        className={cn(
          'mx-auto flex max-w-350 flex-col gap-11 lg:flex-row lg:items-stretch lg:gap-16',
          // Only needed to separate the image + form from the lead-in above it.
          title && 'mt-11 lg:mt-12'
        )}
      >
        <div className="relative shrink-0 lg:max-w-full lg:flex-1">
          <div className="mx-auto lg:h-0">
            <CustomImage
              alt={imageAlt}
              src={image}
              mobileSrc={mobileImage}
              className="top-0 left-0 mx-auto aspect-518/335! size-full max-w-150 lg:absolute lg:aspect-auto! lg:max-w-max lg:*:object-contain"
            />
          </div>
        </div>
        <div
          className={cn(
            'mx-auto flex h-full w-full shrink-0 flex-col items-center px-6 py-10 shadow-[0px_11.1px_22.21px_0px_rgba(13,16,45,0.1),0px_23.13px_46.27px_-11.1px_rgba(13,16,45,0.1)] md:px-14 md:py-8 lg:flex-1',
            wideForm ? 'max-w-150' : 'max-w-130'
          )}
        >
          <div
            className={cn(
              'mx-auto w-full',
              wideForm ? 'max-w-115' : 'max-w-100'
            )}
          >
            <FormTitle
              className="toyota-book text-center text-[25px] text-[#1d254b] uppercase md:text-[30px]"
              dangerouslySetInnerHTML={{ __html: formTitle }}
            />
            <p
              className="paragraph mt-2 text-center! leading-tight text-[#162740]!"
              dangerouslySetInnerHTML={{ __html: formSubtitle }}
            />
            <SscLookupForm
              formDescription={formDescription}
              formButtonText={formButtonText}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
