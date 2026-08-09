import SectionHeading from '@/components/general/section-heading';
import { Card, ContactCardItem } from './components/contact-card';
import { SectionBaseProps } from '@/types/section';

export type ContactCardsProps = SectionBaseProps & {
  title: string;
  description: string;
  items: ContactCardItem[];
};

export default function ContactCards({
  id,
  title,
  description,
  items,
}: ContactCardsProps) {
  return (
    <section id={id} className="standard-padding container">
      <SectionHeading noPadding title={title} description={description} />

      <div className="grid grid-cols-1 gap-[30px] md:grid-cols-3">
        {items.map((item, idx) => (
          <Card key={idx} data={item} />
        ))}
      </div>
    </section>
  );
}
