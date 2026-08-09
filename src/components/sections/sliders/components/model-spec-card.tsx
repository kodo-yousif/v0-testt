import CustomImage from '@/components/general/custom-image';
import ToyotaButton from '@/components/general/toyota-button';
import CtaButton from '@/components/sections/components/cta-button';
import { ModelSpecItem } from '../model-spec-cards';

/**
 * Model card: photo, red half-width accent bar, model name, icon spec rows and
 * a CTA. On desktop the whole card is the hover target — it lifts (scale) and
 * fills the outlined button; on mobile the button ships filled.
 */
export default function ModelSpecCard({ data }: { data: ModelSpecItem }) {
  return (
    <article className="group/card relative flex h-full flex-col bg-white shadow-[0.86px_15.56px_24.37px_0_rgba(56,56,56,0.17)] transition duration-300 md:hover:z-10 md:hover:scale-108">
      {/* min-h-0: as a flex item the box would otherwise grow to the image's
          intrinsic height instead of holding the reserved aspect ratio. */}
      <div className="aspect-20/9 min-h-0 w-full shrink-0 overflow-hidden md:aspect-716/395">
        <CustomImage src={data.image} alt={data.imageAlt} />
      </div>

      <div className="mt-[7px] h-2 w-1/2 self-end bg-primary" />

      <div className="flex flex-1 flex-col px-5 pt-4 pb-6 md:px-8 md:pb-8">
        <h3
          className="text-[24px] leading-tight font-light text-[#1e1e1e] md:text-[26px]"
          dangerouslySetInnerHTML={{ __html: data.title }}
        />

        <dl className="mt-6 flex flex-col gap-3.5 md:mt-5 md:gap-3">
          {data.specs.map((spec, index) => (
            <div
              key={index}
              className="flex items-center justify-between gap-3"
            >
              <dt className="flex items-center gap-2.5 text-[14px] font-light text-[#767676] md:text-[15.35px]">
                {/* Decorative: the row's own label already names the spec. */}
                <CustomImage src={spec.icon} className="size-[21px] shrink-0" />
                <span dangerouslySetInnerHTML={{ __html: spec.label }} />
              </dt>
              <dd
                className="text-[14px] font-semibold text-[#1e1e1e] md:text-[15.35px]"
                dangerouslySetInnerHTML={{ __html: spec.value }}
              />
            </div>
          ))}
        </dl>

        <div className="mt-auto flex justify-center pt-8">
          <CtaButton cta={data.cta}>
            <ToyotaButton
              variant="outline"
              text={data.cta.text ?? ''}
              className="w-57 max-w-full min-w-0! border-transparent! text-[15px] font-light text-white! md:border-primary! md:text-[16px] md:text-black! md:group-hover/card:border-transparent! md:group-hover/card:text-white! [&_.btn-bg]:opacity-100! md:[&_.btn-bg]:opacity-0! md:group-hover/card:[&_.btn-bg]:opacity-100!"
            />
          </CtaButton>
        </div>
      </div>
    </article>
  );
}
