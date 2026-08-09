/* eslint-disable @typescript-eslint/ban-ts-comment */
'use client';

import { RefObject, useEffect } from 'react';
import { MapContainer as LeafletMap, TileLayer } from 'react-leaflet';
// @ts-ignore
import L from 'leaflet';
// @ts-ignore
import 'leaflet/dist/leaflet.css';
import { CompanyBranch } from '@/lib/cms/types';
import ScrollZoomOnHover from './scroll-zoom-on-hover';
import MapViewUpdater from './map-view-updater';
import ToyotaBranch from './toyota-branch';
import MapResizeHandler from './map-resize-handler';

const defaultCenter: [number, number] = [41.29, 69.2401];
const defaultZoom = 10;

const googleLikeTileUrl =
  'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';
const googleLikeTileAttribution =
  '&copy; <a href="https://carto.com/attributions">CARTO</a> | Map data &copy; OpenStreetMap contributors';

export default function LeafletMapContainer({
  ref,
  branches,
  selectedBranchId,
}: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ref: RefObject<any>;
  branches: CompanyBranch[];
  selectedBranchId?: string;
}) {
  const branchesWithCoords = branches.filter(
    branch =>
      branch.Latitude &&
      branch.Longitude &&
      !isNaN(Number(branch.Latitude)) &&
      !isNaN(Number(branch.Longitude))
  );

  useEffect(() => {
    if (!ref.current) return;

    const branch = branches.find(
      branch =>
        branch.ID === selectedBranchId &&
        branch.Latitude &&
        branch.Longitude &&
        !isNaN(Number(branch.Latitude)) &&
        !isNaN(Number(branch.Longitude))
    );
    if (branch) {
      ref.current.flyTo(L.latLng(branch.Latitude, branch.Longitude), 17, {
        animate: true,
        duration: 1.25,
        easeLinearity: 0.25,
      });
    }
  }, [branches, ref, selectedBranchId]);

  return (
    <div className="[&_.leaflet-popup-tip]:!bgs-primary size-full [&_.leaflet-control-attribution]:hidden [&_.leaflet-popup-close-button]:hidden! [&_.leaflet-popup-content]:pointer-events-none! [&_.leaflet-popup-content]:m-0! [&_.leaflet-popup-content-wrapper]:rounded-none! [&_.leaflet-popup-content-wrapper]:bg-transparent! [&_.leaflet-popup-content-wrapper]:shadow-none!">
      <LeafletMap
        ref={ref}
        // @ts-ignore
        zoom={defaultZoom}
        center={defaultCenter}
        scrollWheelZoom={true}
        className="h-full w-full"
      >
        <ScrollZoomOnHover />
        <TileLayer
          // @ts-ignore
          attribution={googleLikeTileAttribution}
          url={googleLikeTileUrl}
        />
        <MapResizeHandler />
        <MapViewUpdater center={defaultCenter} zoom={defaultZoom} />
        {branchesWithCoords.map(branch => {
          const lat = Number(branch.Latitude);
          const lon = Number(branch.Longitude);

          return (
            <ToyotaBranch
              key={branch.ID}
              branch={branch}
              position={[lat, lon]}
            />
          );
        })}
      </LeafletMap>
    </div>
  );
}
