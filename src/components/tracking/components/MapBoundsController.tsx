import { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import L, { LatLngTuple } from 'leaflet';
import { GEOGRAPHIC_BOUNDS } from '../constants';

interface MapBoundsControllerProps {
  pickup?: LatLngTuple;
  delivery?: LatLngTuple;
  routeCoords?: LatLngTuple[];
}

const MapBoundsController: React.FC<MapBoundsControllerProps> = ({ pickup, delivery, routeCoords }) => {
  const map = useMap();

  useEffect(() => {
    const boundsList: LatLngTuple[] = [];
    if (pickup) boundsList.push(pickup);
    if (delivery) boundsList.push(delivery);
    if (routeCoords && routeCoords.length) boundsList.push(...routeCoords);

    if (boundsList.length) {
      const bounds = L.latLngBounds(boundsList);
      map.fitBounds(bounds, { padding: [40, 40] });
    } else {
      map.fitBounds(GEOGRAPHIC_BOUNDS, { padding: [20, 20] });
    }
  }, [map, pickup, delivery, routeCoords]);

  return null;
};

export default MapBoundsController;