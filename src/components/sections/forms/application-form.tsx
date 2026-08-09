import { fetchCMSData } from '@/lib/cms/general';
import ApplicationFormDesktop from './components/application-form-desktop';
import ApplicationFormMobile from './components/application-form-mobile';
import { getLocale } from 'next-intl/server';
import { SectionBaseProps } from '@/types/section';

export type VacancyLink = {
  url: string;
  text: string;
};

export type ApplicationFormProps = SectionBaseProps & {
  title: string;
  description: string;
  formTitle: string;
  formSubtitle: string;
  formButtonText: string;
  linkedIn: VacancyLink;
  hh: VacancyLink;
};

export default async function ApplicationForm(props: ApplicationFormProps) {
  const vacancies = await fetchCMSData(
    '/website/vacancies',
    await getLocale(),
    {}
  );

  if (!Array.isArray(vacancies) || !vacancies.length) return null;

  return (
    <section id={props.id}>
      <ApplicationFormMobile {...props} />
      <ApplicationFormDesktop {...props} />
    </section>
  );
}
