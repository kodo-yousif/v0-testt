import BlackNavigation from '@/components/general/black-navigation';
import CustomImage from '@/components/general/custom-image';
import ToyotaButton from '@/components/general/toyota-button';
import { Link } from '@/i18n/navigation';
import { paths } from '@/store/static-variables';
import messages from '../../../../messages/turkmenistan/ru.json';

// Messages imported statically (tenant default locale): the not-found shell
// prerenders at build time, where the request config only serves the default
// tenant. See src/i18n/tenant-messages.ts.
const t = (key: keyof typeof messages.NotFound) => messages.NotFound[key];

export default function TurkmenistanNotFound() {
  return (
    <main className="remove-bottom-section-space min-h-screen items-center justify-center p-10 text-center">
      {/* No hero behind the nav on this page — switch it to the dark treatment. */}
      <BlackNavigation />
      <div className="flex flex-col items-center justify-center">
        <CustomImage
          StaticIImage
          // Decorative: the heading below carries the same message.
          alt=""
          src="/general-use/404.avif"
          className="aspect-865/358 w-full max-w-[865px]"
        />
        <h1 className="text-book mt-[14px] text-[16px] md:mt-7 md:text-[26px]">
          {t('title')}
        </h1>
        <p className="mt-3 text-[14px] font-light text-(--turkmenistan-muted) md:text-[18px]">
          {t('description')}
        </p>
        <Link className="mt-[30px] md:mt-15" href={paths.home}>
          <ToyotaButton text={t('homeButton')} />
        </Link>
      </div>
    </main>
  );
}
