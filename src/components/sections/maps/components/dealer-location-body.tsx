'use client';

import { useState } from 'react';
import SingleDealerMap from './single-dealer-map';
import type { DealerMapBranch } from './single-dealer-leaflet-map';
import DealerDetailsPanel, { DealerDetail } from './dealer-details-panel';

/** A branch as the panel needs it — the map only ever sees the mappable ones. */
export type DealerLocationPanelBranch = {
  id: string;
  /** Heading of the panel while this branch is active. */
  name: string;
  city: string;
  details: DealerDetail[];
  directionsUrl: string;
};

type DealerLocationBodyProps = {
  /** Every branch, head office first — the panel can show one without a pin. */
  branches: DealerLocationPanelBranch[];
  /** The subset carrying coordinates, in the same order. */
  mapBranches: DealerMapBranch[];
  zoom: number;
  flag: string;
  flagAlt: string;
  directionsText: string;
};

/**
 * Ties the map to the panel beside it: the head office is what both open on,
 * and opening any other pin's card — by hover or by click — moves the panel
 * onto that branch. The panel stays there once the card is closed, so the
 * branch a visitor just reached for is the one whose address and directions
 * button they end up with.
 */
export default function DealerLocationBody({
  branches,
  mapBranches,
  zoom,
  flag,
  flagAlt,
  directionsText,
}: DealerLocationBodyProps) {
  const defaultBranchId = (mapBranches[0] ?? branches[0])?.id;
  const [activeBranchId, setActiveBranchId] = useState(defaultBranchId);

  const active =
    branches.find(branch => branch.id === activeBranchId) ?? branches[0];

  if (!active) return null;

  return (
    <>
      {mapBranches.length > 0 && (
        <div className="hidden min-h-130 overflow-hidden shadow-[0.93px_16.66px_26.09px_rgba(0,0,0,0.14)] lg:block">
          <SingleDealerMap
            branches={mapBranches}
            zoom={zoom}
            defaultOpenBranchId={defaultBranchId}
            onBranchOpen={setActiveBranchId}
          />
        </div>
      )}

      <DealerDetailsPanel
        title={active.name}
        city={active.city}
        flag={flag}
        flagAlt={flagAlt}
        details={active.details}
        directionsUrl={active.directionsUrl}
        directionsText={directionsText}
      />
    </>
  );
}
