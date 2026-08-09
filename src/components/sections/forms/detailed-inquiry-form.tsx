import DetailedInquiryDesktop from './components/detailed-inquiry-desktop';
import DetailedInquiryMobile from './components/detailed-inquiry-mobile';
import { CtaData } from '@/components/sections/components/cta-button';
import { SectionBaseProps } from '@/types/section';

export type DetailedInquiryContact = {
  /** Path to the leading icon — decorative, rendered with an empty alt. */
  icon: string;
  text: string;
  /** Optional `tel:` / `mailto:` target; plain text without it. */
  href?: string;
};

export type DetailedInquiryFormProps = SectionBaseProps & {
  title: string;
  description: string;
  formTitle: string;
  formSubtitle: string;
  formDescription: string;
  formButtonText: string;
  ctas: CtaData[];
  /** Icon rows between the intro and the note — phone, email, working hours. */
  contacts?: DetailedInquiryContact[];
  /** Paragraphs below the contact rows (the note and sign-off). */
  note?: string;
  /**
   * Intro treatment, as a plain string from content JSON. `compact` is the
   * Tajikistan support design — left-aligned with a smaller mobile heading.
   * Anything else (or omitted) keeps the centered main-site treatment.
   */
  introVariant?: string;
};

export default function DetailedInquiryForm(props: DetailedInquiryFormProps) {
  return (
    <section id={props.id}>
      <DetailedInquiryMobile {...props} />
      <DetailedInquiryDesktop {...props} />
    </section>
  );
}
