import SectionHeading from '@/components/general/section-heading';
import { SectionBaseProps } from '@/types/section';

export type ArticleSectionProps = SectionBaseProps & {
  title: string;
  description: string;
};

export default function ArticleSection({
  id,
  title,
  description,
}: ArticleSectionProps) {
  return (
    <section id={id} className="standard-padding container">
      <SectionHeading noPadding title={title} />
      <div className="-mt-4" />
      <div
        className="prose prose-lg prose-headings:font-normal max-w-none font-light [&_a]:text-blue-800 [&_a]:no-underline hover:[&_a]:underline [&_h1]:text-4xl [&_h2]:text-3xl [&_h3]:text-2xl [&_h4]:text-xl [&_h5]:text-lg [&_h6]:text-base [&_p]:text-justify"
        dangerouslySetInnerHTML={{ __html: description }}
      />
    </section>
  );
}
