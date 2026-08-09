/* eslint-disable @typescript-eslint/ban-ts-comment */
import { CompanyBranch } from '@/lib/cms/types';
import { useEffect, useRef, useState } from 'react';

import { Marker, Popup, useMapEvent } from 'react-leaflet';
// @ts-ignore
import L from 'leaflet';
import BranchCard from '@/components/sections/collections/components/branch-card';
import { toyotaMapIcon } from './map-marker';

type Props = {
  branch: CompanyBranch;
  position: [number, number];
};
export default function ToyotaBranch({ branch, position }: Props) {
  const markerRef = useRef<L.Marker>(null);
  const popupRef = useRef<L.Popup | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setIsOpen(true);
  };

  useEffect(() => {
    const popup = popupRef.current?._container;
    if (!popup || !isOpen) return;

    popup.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      popup.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleDocumentClick = (event: MouseEvent) => {
      const markerNode = markerRef.current?.getElement();
      const popupNode = popupRef.current?._container;
      if (
        markerNode &&
        !markerNode.contains(event.target as Node) &&
        popupNode &&
        !popupNode.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleDocumentClick);
    return () => {
      document.removeEventListener('mousedown', handleDocumentClick);
    };
  }, [isOpen]);

  useEffect(() => {
    const marker = markerRef.current;
    const popup = popupRef.current;
    if (!marker || !popup) return;
    if (isOpen) {
      marker.openPopup();
    } else {
      marker.closePopup();
    }
  }, [isOpen]);

  useMapEvent('click', () => {
    if (isOpen) setIsOpen(false);
  });

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleMarkerClick = (e: unknown) => {
    // @ts-ignore
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    e?.originalEvent && e?.originalEvent?.stopPropagation();
    setIsOpen(prev => !prev);
  };

  useEffect(() => {
    const el = markerRef.current?.getElement();
    if (!el) return;

    const label = branch?.Name || 'Dealer location';
    el.setAttribute('role', 'button');
    el.setAttribute('aria-label', label);
    el.setAttribute('title', label);
  }, [branch]);

  return (
    <Marker
      position={position}
      // @ts-ignore
      icon={toyotaMapIcon}
      ref={markerRef}
      eventHandlers={{
        click: handleMarkerClick,
        touchend: handleMarkerClick,
        mouseover: handleMouseEnter,
      }}
      keyboard={true}
    >
      <Popup
        ref={ref => {
          popupRef.current = ref;
        }}
        // @ts-ignore
        className="custom-popup"
        closeOnClick={false}
        closeButton={true}
        autoPan={true}
        onClose={() => setIsOpen(false)}
        open={isOpen}
      >
        <BranchCard
          branch={branch}
          className="pointer-events-auto origin-bottom scale-75 [&_.content-box]:p-4!"
        />
      </Popup>
    </Marker>
  );
}
