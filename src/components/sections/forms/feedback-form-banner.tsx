import { SectionBaseProps } from '@/types/section';
import FeedbackFormBannerDesktop from './components/feedback-form-banner-desktop';
import FeedbackFormBannerMobile from './components/feedback-form-banner-mobile';

export type FeedbackFormBannerProps = SectionBaseProps & {
  title: string;
  description: string;
  formTitle: string;
  formSubtitle: string;
  formButtonText: string;
  /** ADP structure JSON for the embedded form, e.g. `/forms/tajikistan/test-drive.json`. */
  formStructureUrl: string;
};

export default function FeedbackFormBanner(props: FeedbackFormBannerProps) {
  return (
    <section id={props.id}>
      <FeedbackFormBannerMobile {...props} />
      <FeedbackFormBannerDesktop {...props} />
    </section>
  );
}
