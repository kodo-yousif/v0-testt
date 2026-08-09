/* eslint-disable @typescript-eslint/ban-ts-comment */
'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { MapContainer, TileLayer, useMap } from 'react-leaflet';
// @ts-ignore
import 'leaflet/dist/leaflet.css';
import ScrollZoomOnHover from './scroll-zoom-on-hover';
import MapResizeHandler from './map-resize-handler';
import DealerMapMarker from './dealer-map-marker';
import DealerMapCard, { DealerMapCardProps } from './dealer-map-card';

const tileUrl =
  'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';
const tileAttribution =
  '&copy; <a href="https://carto.com/attributions">CARTO</a> | Map data &copy; OpenStreetMap contributors';

/** Breathing room around the outermost pins when the map fits several branches. */
const EDGE_PADDING = 48;

/** Country-wide dealer networks shouldn't zoom past street level on one pin. */
const MAX_FIT_ZOOM = 14;

export type DealerMapBranch = DealerMapCardProps & {
  /** Identity branch id — the React key and the marker's identity. */
  id: string;
  latitude: number;
  longitude: number;
};

export type SingleDealerLeafletMapProps = {
  /** Every mappable branch of this dealer, head office first. */
  branches: DealerMapBranch[];
  /** Zoom used when the dealer has a single branch to centre on. */
  zoom: number;
  /** The branch whose card is open on load — the head office, by contract. */
  defaultOpenBranchId?: string;
  /** Fires with the branch whose card just opened, so the panel can follow it. */
  onBranchOpen?: (id: string) => void;
};

/**
 * Frames every branch at once, and re-frames on resize because the container
 * only reaches its real width after `MapResizeHandler` invalidates the size. A
 * lone branch has no bounds worth fitting, so it is centred at the authored
 * zoom instead of being pushed to `MAX_FIT_ZOOM`.
 */
function FrameBranches({
  positions,
  zoom,
}: {
  positions: [number, number][];
  zoom: number;
}) {
  const map = useMap();

  const frame = useCallback(() => {
    if (positions.length === 1) {
      map.setView(positions[0], zoom, { animate: false });

      return;
    }

    map.fitBounds(positions, {
      animate: false,
      maxZoom: MAX_FIT_ZOOM,
      padding: [EDGE_PADDING, EDGE_PADDING],
    });
  }, [map, positions, zoom]);

  useEffect(() => {
    frame();
    map.on('resize', frame);

    return () => {
      map.off('resize', frame);
    };
  }, [map, frame]);

  return null;
}

/**
 * One dealer's branches on a map, each with the card that rides its marker.
 *
 * The map opens framed on every branch it carries, with the head office's card
 * already showing. From there each pin behaves like the ones on the
 * country-wide map: hover or click to open its card, click again (or anywhere
 * off it, or Escape) to close it, and leaflet pans the card it opens fully into
 * the frame.
 */
export default function SingleDealerLeafletMap({
  branches,
  zoom,
  defaultOpenBranchId,
  onBranchOpen,
}: SingleDealerLeafletMapProps) {
  const [openBranchId, setOpenBranchId] = useState(defaultOpenBranchId);

  const positions = useMemo(
    () =>
      branches.map(
        branch => [branch.latitude, branch.longitude] as [number, number]
      ),
    [branches]
  );

  const openBranch = useCallback(
    (id: string) => {
      setOpenBranchId(id);
      onBranchOpen?.(id);
    },
    [onBranchOpen]
  );

  const closeCards = useCallback(() => setOpenBranchId(undefined), []);

  return (
    <div className="size-full [&_.leaflet-container]:z-0 [&_.leaflet-control-attribution]:hidden [&_.leaflet-popup-close-button]:hidden! [&_.leaflet-popup-content]:pointer-events-none! [&_.leaflet-popup-content]:m-0! [&_.leaflet-popup-content-wrapper]:rounded-none! [&_.leaflet-popup-content-wrapper]:bg-transparent! [&_.leaflet-popup-content-wrapper]:p-0! [&_.leaflet-popup-content-wrapper]:shadow-none!">
      <MapContainer
        // @ts-ignore
        zoom={zoom}
        center={positions[0]}
        scrollWheelZoom={true}
        className="size-full"
      >
        <ScrollZoomOnHover />
        <TileLayer
          // @ts-ignore
          attribution={tileAttribution}
          url={tileUrl}
        />
        <MapResizeHandler />
        <FrameBranches positions={positions} zoom={zoom} />

        {branches.map(({ id, latitude, longitude, ...card }) => (
          <DealerMapMarker
            key={id}
            position={[latitude, longitude]}
            label={card.name}
            isOpen={id === openBranchId}
            onOpen={() => openBranch(id)}
            onClose={closeCards}
          >
            <DealerMapCard {...card} />
          </DealerMapMarker>
        ))}
      </MapContainer>
    </div>
  );
}
