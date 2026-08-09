import BlackNavigation from '@/components/general/black-navigation';
import CustomImage from '@/components/general/custom-image';
import ToyotaButton from '@/components/general/toyota-button';
import { Link } from '@/i18n/navigation';
import { paths } from '@/store/static-variables';
import { getTranslations } from 'next-intl/server';

export default async function NotFound() {
  const t = await getTranslations('404');

  return (
    <div className="-mb-16 flex min-h-screen items-center justify-center p-10 text-center md:-mb-36">
      <BlackNavigation />
      <div className="flex flex-col items-center justify-center">
        <CustomImage
          StaticIImage
          src="/general-use/404.avif"
          className="aspect-865/358 w-full max-w-[865px]"
        />
        <h2 className="text-book mt-[14px] text-[16px] md:mt-7 md:text-[26px]">
          {t('Unavailable')}
        </h2>
        <Link className="mt-7.5 md:mt-15" href={paths.home}>
          <ToyotaButton text={t('Back')} />
        </Link>
      </div>
    </div>
  );
}
