'use client';

import dynamic from 'next/dynamic';
import { useIsMobile } from '@/hooks/use-mobile';
import { LG_BREAKPOINT } from '@/lib/configs';
import type { SingleDealerLeafletMapProps } from './single-dealer-leaflet-map';

const LeafletMap = dynamic(() => import('./single-dealer-leaflet-map'), {
  ssr: false,
});

/**
 * Client boundary for leaflet itself. The design drops the map below `lg` (the
 * dealership photo stands in for it), so leaflet is never loaded there instead
 * of being merely hidden.
 */
export default function SingleDealerMap(props: SingleDealerLeafletMapProps) {
  const isMobile = useIsMobile(LG_BREAKPOINT);

  if (isMobile) return null;

  return <LeafletMap {...props} />;
}
