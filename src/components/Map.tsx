import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
delete (L.Icon.Default.prototype as L.Icon.Default & { _getIconUrl?: unknown })._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});
const GEOGRAPHIC_BOUNDS: L.LatLngBoundsExpression = [
  [30.2, 7.5],
  [37.5, 11.8]
];
const DEFAULT_CENTER: [number, number] = [36.8065, 10.1815];

interface MapProps {
  className?: string;
}

export const Map: React.FC<MapProps> = ({ className = '' }) => {
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (mapRef.current) {
        mapRef.current.invalidateSize();
      }
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition-shadow duration-300">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-blue-800">Live Delivery Map</h2>
      </div>
      <div className={`rounded-lg overflow-hidden ${className}`}>
        <MapContainer
          center={DEFAULT_CENTER}
          zoom={7}
          style={{ height: '300px', width: '100%' }}
          maxBounds={GEOGRAPHIC_BOUNDS}
          maxBoundsViscosity={1.0}
          minZoom={6}
          maxZoom={18}
          ref={mapRef}
          whenReady={() => {
            setTimeout(() => {
              if (mapRef.current) {
                mapRef.current.invalidateSize();
              }
            }, 50);
          }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
            maxZoom={19}
          />
          <Marker position={DEFAULT_CENTER}>
            <Popup>
              <div className="p-2">
                <h4 className="font-semibold text-blue-600 mb-1">📍 Tunis, Tunisia</h4>
                <p className="text-sm text-gray-700">Capital city and main delivery hub</p>
              </div>
            </Popup>
          </Marker>
        </MapContainer>
      </div>
      <p className="text-sm text-blue-600 mt-3">Real-time overview of active deliveries</p>
    </div>
  );
};
export default Map;