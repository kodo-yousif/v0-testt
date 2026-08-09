import { Link } from '@/i18n/navigation';
import messages from '../../../../messages/uzbekistan-promo/ru.json';

// Messages are imported statically: the not-found shell is prerendered at
// build time, where the request config can't resolve the tenant (no
// x-tenant-id header) and would fall back to default-tenant messages.
const t = messages.NotFound;

export default function UzbekistanPromoNotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black px-6 text-white">
      <div className="text-center">
        <h1 className="text-8xl font-bold text-red-600">404</h1>

        <p className="mt-6 text-xl font-light text-white/80">{t.title}</p>
        <p className="mt-3 max-w-md text-sm text-white/50">{t.description}</p>

        <Link
          href="/"
          className="mt-10 inline-block rounded border border-white/30 px-10 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          {t.homeButton}
        </Link>
      </div>
    </main>
  );
}
