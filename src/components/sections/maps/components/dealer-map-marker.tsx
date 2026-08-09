/* eslint-disable @typescript-eslint/ban-ts-comment */
'use client';

import { ReactNode, useEffect, useRef } from 'react';
import { Marker, Popup, useMapEvent } from 'react-leaflet';
// @ts-ignore
import L from 'leaflet';
import { toyotaMapIcon } from './map-marker';

/** Room leaflet keeps around a card while panning it fully into the frame. */
const PAN_PADDING: [number, number] = [24, 24];

type DealerMapMarkerProps = {
  position: [number, number];
  /** Accessible name of the pin — the branch name. */
  label: string;
  /** Whether this pin is the one showing its card — the map owns that choice. */
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  /** The card the popup carries. */
  children: ReactNode;
};

/**
 * A dealer pin whose card opens on hover or click and closes on a second click,
 * on a click anywhere off the pin and card, or on Escape — the same behaviour
 * the country-wide map's `ToyotaBranch` gives its pins. Leaflet's own anchoring
 * is left alone, so the card sits above the pin head with the tip pointing back
 * down at it, and `autoPan` slides it fully into the frame when it opens.
 *
 * Which pin is open is the map's state, not the marker's: leaflet would
 * otherwise close a card behind React's back the moment another one opens
 * (`autoClose`), leaving a pin that believes it is still open and swallows the
 * next hover.
 */
export default function DealerMapMarker({
  position,
  label,
  isOpen,
  onOpen,
  onClose,
  children,
}: DealerMapMarkerProps) {
  const markerRef = useRef<L.Marker>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const popupRef = useRef<any>(null);

  // Moving the pointer from the pin onto the card must not close it.
  useEffect(() => {
    const container = popupRef.current?._container;
    if (!container || !isOpen) return;

    container.addEventListener('mouseenter', onOpen);

    return () => container.removeEventListener('mouseenter', onOpen);
  }, [isOpen, onOpen]);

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
        onClose();
      }
    };

    document.addEventListener('mousedown', handleDocumentClick);

    return () => document.removeEventListener('mousedown', handleDocumentClick);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    const marker = markerRef.current;
    if (!marker || !popupRef.current) return;

    if (isOpen) marker.openPopup();
    else marker.closePopup();
  }, [isOpen]);

  useMapEvent('click', () => {
    if (isOpen) onClose();
  });

  useEffect(() => {
    const element = markerRef.current?.getElement();
    if (!element) return;

    element.setAttribute('role', 'button');
    element.setAttribute('aria-label', label);
    element.setAttribute('title', label);
  }, [label]);

  const toggle = (event: unknown) => {
    // @ts-ignore
    event?.originalEvent?.stopPropagation();

    if (isOpen) onClose();
    else onOpen();
  };

  return (
    <Marker
      position={position}
      // @ts-ignore
      icon={toyotaMapIcon}
      ref={markerRef}
      eventHandlers={{ click: toggle, touchend: toggle, mouseover: onOpen }}
      keyboard={true}
    >
      <Popup
        ref={popupRef}
        // @ts-ignore
        closeButton={false}
        closeOnClick={false}
        autoPan={true}
        autoPanPadding={PAN_PADDING}
        maxWidth={400}
        minWidth={308}
      >
        <div className="pointer-events-auto">{children}</div>
      </Popup>
    </Marker>
  );
}
