import { PlayIcon } from 'lucide-react';
import CustomImage from '@/components/general/custom-image';
import SectionHeading from '@/components/general/section-heading';
import ToyotaBox from '@/components/general/toyota-box';
import { SectionBaseProps } from '@/types/section';

type BenefitCard = {
  /** Red tile artwork with the white glyph already baked into the asset. */
  icon: string;
  iconAlt: string;
  title: string;
};

type VideoTeaser = {
  poster: string;
  posterAlt: string;
  /** Opens YouTube in a new tab — nothing is embedded in the page. */
  url: string;
  /** Accessible name for the play control. */
  playLabel: string;
  title: string;
  description: string;
};

export type ModelBenefitsVideoProps = SectionBaseProps & {
  title: string;
  /** Three of them, side by side on every width. */
  cards: BenefitCard[];
  leadTitle: string;
  description: string;
  video: VideoTeaser;
  /** Car cut-out with the oversized model wordmark behind it, baked in. */
  image: string;
  imageAlt: string;
};

/**
 * "Why this model": three badge cards over an intro block and a video teaser
 * that hands off to YouTube, beside the car artwork that carries its own
 * oversized wordmark. Desktop splits the two halves; mobile stacks the copy
 * first and drops the artwork underneath it.
 */
export default function ModelBenefitsVideo({
  id,
  title,
  cards,
  leadTitle,
  description,
  video,
  image,
  imageAlt,
}: ModelBenefitsVideoProps) {
  return (
    <section id={id} className="standard-padding container">
      <SectionHeading noPadding title={title} />

      <div className="lg:grid lg:grid-cols-2 lg:gap-x-6">
        <div className="flex flex-col">
          {/* `ms-0 list-none` cancels the global list styling from globals.css. */}
          <ul className="ms-0 grid list-none grid-cols-3 gap-1.75 lg:gap-7.5">
            {cards.map((card, index) => (
              <li key={index} className="flex">
                <ToyotaBox className="w-full">
                  <div className="flex flex-col items-center px-2 pt-1 pb-3 lg:px-4 lg:pt-1.5 lg:pb-6">
                    <CustomImage
                      src={card.icon}
                      alt={card.iconAlt}
                      sizes="(min-width: 1024px) 62px, 24px"
                      className="aspect-square w-6 lg:w-15.5"
                    />
                    <h3
                      className="mt-2 text-center text-[10px] leading-[130%] lg:mt-9 lg:text-[18.79px]"
                      dangerouslySetInnerHTML={{ __html: card.title }}
                    />
                  </div>
                </ToyotaBox>
              </li>
            ))}
          </ul>

          {/* Both copy blocks wrap short of the column, at the widths drawn. */}
          <h3
            className="mt-6 text-[18px] leading-[130%] font-semibold text-[#1E1E1E] lg:mt-10 lg:max-w-115 lg:text-[30.21px]"
            dangerouslySetInnerHTML={{ __html: leadTitle }}
          />

          <div
            className="mt-3 text-[8.55px] leading-[165%] font-light text-[#ADADAD] lg:mt-6 lg:max-w-160 lg:text-[16.66px]"
            dangerouslySetInnerHTML={{ __html: description }}
          />

          <a
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-4 flex items-center gap-3.5 lg:mt-8 lg:gap-8.5"
          >
            <span className="relative block aspect-245/130 w-[35%] shrink-0 lg:w-80.75">
              <CustomImage
                src={video.poster}
                alt={video.posterAlt}
                sizes="(min-width: 1024px) 25vw, 35vw"
                className="absolute inset-0 size-full"
              />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex size-7 items-center justify-center rounded-full bg-white shadow-[0_2px_10px_rgba(0,0,0,0.25)] transition-transform duration-300 group-hover:scale-110 lg:size-14.75">
                  <PlayIcon
                    aria-hidden
                    className="ml-px size-3 fill-[#B5B5B5] text-[#B5B5B5] lg:ml-0.5 lg:size-6"
                  />
                </span>
              </span>
              <span className="sr-only">{video.playLabel}</span>
            </span>

            <span className="block min-w-0">
              <h3
                className="text-[15.51px] leading-[120%] font-semibold text-[#1E1E1E] lg:text-[30.21px]"
                dangerouslySetInnerHTML={{ __html: video.title }}
              />
              <div
                className="mt-1.5 text-[8.55px] leading-[165%] font-light text-[#ADADAD] lg:mt-3 lg:text-[16.66px]"
                dangerouslySetInnerHTML={{ __html: video.description }}
              />
            </span>
          </a>
        </div>

        {/* `h-auto` reinstates the aspect ratio over CustomImage's own
            `size-full`; the inner img is `object-cover` by default, which would
            crop the wordmark riding above the car. */}
        <CustomImage
          src={image}
          alt={imageAlt}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="mt-8 aspect-1800/1349 h-auto w-full self-center lg:mt-0 [&_img]:object-contain"
        />
      </div>
    </section>
  );
}
