import CustomImage from '@/components/general/custom-image';
import SectionHeading from '@/components/general/section-heading';
import { Montserrat } from 'next/font/google';
import { SectionBaseProps } from '@/types/section';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['100', '300', '400'],
});

type NumberedItem = {
  title: string;
  description: string;
};

export type NumberedContentsProps = SectionBaseProps & {
  title: string;
  image: string;
  imageAspect?: string;
  imageAlt: string;
  items: NumberedItem[];
};

export default function NumberedContents({
  id,
  title,
  image,
  imageAspect,
  imageAlt,
  items,
}: NumberedContentsProps) {
  return (
    <section id={id} className="standard-padding container">
      <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 lg:gap-12">
        <div className="order-1 md:order-1">
          <CustomImage
            src={image}
            alt={imageAlt}
            aspectRatio={imageAspect}
            className="mx-auto h-auto w-[83%] object-contain"
          />
        </div>

        <div className="order-2 lg:order-2">
          <SectionHeading
            noPadding
            title={title}
            classNames="[&_.title]:text-left! [&_.title]:md:text-[42px]! [&_.title]:lg:text-[42px]!"
          />

          <div className="mt-2 lg:mt-4">
            {items.map((item, idx) => (
              <div
                key={item.title + idx}
                className="flex items-start gap-4 border-b border-[#D9D9D9] py-4 last:border-b-0 lg:gap-6 lg:py-5"
              >
                <div
                  className={`${montserrat.className} w-19 shrink-0 text-hev-gradient text-[60px] leading-none font-thin lg:w-24 lg:text-[78px]`}
                >
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <div className="">
                  <h3
                    className="toyota-type text-[18px] tracking-wide text-black uppercase lg:text-[20px]"
                    dangerouslySetInnerHTML={{ __html: item.title }}
                  />
                  <div
                    className="mt-1 text-[14px] leading-relaxed font-light text-[#404040]"
                    dangerouslySetInnerHTML={{ __html: item.description }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
