import { SectionBaseProps } from '@/types/section';

export type ArticleHeadingProps = SectionBaseProps & {
  title: string;
  description: string;
};

export default function ArticleHeading({
  id,
  title,
  description,
}: ArticleHeadingProps) {
  return (
    <section id={id} className="standard-padding container mt-30 md:mt-36">
      <h1
        className="banner-heading-style-1 text-start!"
        dangerouslySetInnerHTML={{ __html: title }}
      />
      <div
        className="banner-description-style-1 font-light *:text-start!"
        dangerouslySetInnerHTML={{ __html: description }}
      />
    </section>
  );
}
