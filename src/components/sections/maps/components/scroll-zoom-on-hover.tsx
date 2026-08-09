import { useEffect } from 'react';
import { useMap } from 'react-leaflet';

export default function ScrollZoomOnHover() {
  const map = useMap();

  useEffect(() => {
    map.on('mouseover', () => map.scrollWheelZoom.enable());
    map.on('mouseout', () => map.scrollWheelZoom.disable());

    return () => {
      map.scrollWheelZoom.disable();
    };
  }, [map]);

  return null;
}
