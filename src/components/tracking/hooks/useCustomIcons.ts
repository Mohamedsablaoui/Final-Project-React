import { useMemo } from 'react';
import L from 'leaflet';

export function useCustomIcons() {
  return useMemo(() => {
    const pickupIcon = L.icon({
      iconUrl: new URL('../../../assets/icons/pickup-icon.svg', import.meta.url).href,
      iconSize: [32, 32],
      iconAnchor: [16, 32],
      popupAnchor: [0, -32],
    });

    const deliveryIcon = L.icon({
      iconUrl: new URL('../../../assets/icons/home-icon.svg', import.meta.url).href,
      iconSize: [32, 32],
      iconAnchor: [16, 32],
      popupAnchor: [0, -32],
    });

    const vehicleIcon = L.icon({
      iconUrl: new URL('../../../assets/icons/car-icon.svg', import.meta.url).href,
      iconSize: [36, 36],
      iconAnchor: [18, 36],
      popupAnchor: [0, -36],
    });

    return { pickupIcon, deliveryIcon, vehicleIcon };
  }, []);
}