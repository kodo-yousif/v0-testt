import type { CarouselApi } from '@/components/ui/carousel';

/**
 * Embla APIs are published on `window` so components that don't own the
 * carousel — progress bars, dot indicators, the news modal — can drive it by id.
 *
 * The key is prefixed on purpose. A bare id collides with the browser's
 * named-window-property access: sections render `<section id={id}>` and hand the
 * same id to their carousel, so `window[id]` resolves to that *element* whenever
 * no carousel has claimed the key — which is the normal state for any carousel
 * living inside a closed dialog. Consumers then read an HTMLElement and crashed
 * on `carouselApi.on is not a function`.
 */
const KEY_PREFIX = '__tcaCarouselApi:';

type CarouselRegistry = Record<string, CarouselApi>;

const registry = () => window as unknown as CarouselRegistry;

export function publishCarouselApi(id: string, api: CarouselApi) {
  if (typeof window === 'undefined') return;
  registry()[KEY_PREFIX + id] = api;
}

export function unpublishCarouselApi(id: string) {
  if (typeof window === 'undefined') return;
  delete registry()[KEY_PREFIX + id];
}

export function getCarouselApi(id: string): CarouselApi {
  if (typeof window === 'undefined') return undefined;
  return registry()[KEY_PREFIX + id];
}
