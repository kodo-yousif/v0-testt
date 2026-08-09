import CustomImage from '@/components/general/custom-image';
import CarSlider from './components/car-slider';
import { SectionBaseProps } from '@/types/section';

export type QuoteBlockProps = SectionBaseProps & {
  title: string;
  subtitle: string;
  description: string;
};

export default function QuoteBlock({
  id,
  title,
  subtitle,
  description,
}: QuoteBlockProps) {
  const superTitle =
    title
      ?.replace('<p>', "<span class='super'>")
      .replaceAll('<p>', '<span>')
      .replaceAll('</p>', '</span>') || '';

  const desc = (description || '')?.replace('<p>', `<p>${superTitle}`);

  return (
    <section id={id}>
      <div className="relative z-10 bg-[#818181]">
        <div className="absolute top-0 right-0 h-1.5 w-1/2 bg-primary md:h-[7px]" />
        <div className="relative container flex gap-6 px-6 pt-12 pb-10 md:px-9 md:pt-20 md:pb-14">
          <div
            style={{ flexShrink: 0, flexGrow: 0 }}
            className="relative block h-20! w-[85px]! shrink-0 grow-0 overflow-hidden md:h-[150px]! md:w-[159px]!"
          >
            <CustomImage
              StaticIImage
              alt="quotation icon"
              src="/general-use/quotation.avif"
              sizes="(min-width: 768px) 159px, 85px"
              className="absolute! inset-0! *:h-full! *:w-full! *:object-contain!"
            />
          </div>
          <div className="-translate-y-3 leading-tight *:leading-tight md:max-w-225 md:translate-y-[-30px]">
            <div
              className="paragraph inline! *:text-[16px]! *:leading-tight! *:font-light *:text-[#e2e2e2] *:md:text-[30px]! [&_.super]:me-3! [&_.super]:inline! [&_.super]:text-[32px]! [&_.super]:font-normal! [&_.super]:text-[#e5e5e5]! [&_.super]:uppercase [&_.super]:md:text-[80px]! [&_p]:text-start!"
              dangerouslySetInnerHTML={{
                __html: desc,
              }}
            />
          </div>

          <div
            dangerouslySetInnerHTML={{ __html: subtitle }}
            className="absolute right-8 bottom-2 text-[12px]! font-light text-white md:top-4 md:right-10 md:bottom-auto md:text-[16px]!"
          />
        </div>
      </div>
      <CarSlider />
    </section>
  );
}
