import React, { useState } from 'react';
import { useMap } from 'react-leaflet';
import type { LatLngTuple } from 'leaflet';

interface NavigationControlsProps {
  onFitToRoute?: () => void;
  pickupCoords?: LatLngTuple;
  deliveryCoords?: LatLngTuple;
}

const NavigationControls: React.FC<NavigationControlsProps> = ({ onFitToRoute, pickupCoords, deliveryCoords }) => {
  const map = useMap();
  const [isFullscreen, setIsFullscreen] = useState(false);

  const toggleFullscreen = () => {
    setIsFullscreen((prev) => !prev);
    const container = map.getContainer();
    container.classList.toggle('leaflet-fullscreen');
    setTimeout(() => map.invalidateSize(), 200);
  };

  const centerOn = (coords?: LatLngTuple) => {
    if (!coords) return;
    map.panTo(coords);
  };

  return (
    <div className="absolute top-4 right-4 z-[1000] flex gap-2 pointer-events-auto">
      <button
        className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/80 backdrop-blur rounded-lg shadow border border-gray-200 text-sm text-gray-700 hover:bg-white hover:shadow-md transition"
        onClick={toggleFullscreen}
        aria-label={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="currentColor" className="opacity-80">
          <path d="M7 3h4v2H9v2H7V3zm10 0v4h-2V5h-2V3h4zM7 17h2v2h2v2H7v-4zm10 0v4h-4v-2h2v-2h2z"/>
        </svg>
        {isFullscreen ? 'Exit' : 'Fullscreen'}
      </button>
      {onFitToRoute && (
        <button
          className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/80 backdrop-blur rounded-lg shadow border border-gray-200 text-sm text-gray-700 hover:bg-white hover:shadow-md transition"
          onClick={onFitToRoute}
          aria-label="Fit map to route"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="currentColor" className="opacity-80">
            <path d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z"/>
          </svg>
          Fit to Route
        </button>
      )}
      <button
        className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/80 backdrop-blur rounded-lg shadow border border-gray-200 text-sm text-gray-700 hover:bg-white hover:shadow-md transition"
        onClick={() => centerOn(pickupCoords)}
        title="Center Pickup"
        aria-label="Center map on pickup"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="currentColor" className="opacity-80">
          <path d="M12 2a6 6 0 016 6c0 4.5-6 12-6 12S6 12.5 6 8a6 6 0 016-6zm0 8a2 2 0 100-4 2 2 0 000 4z"/>
        </svg>
        Pickup
      </button>
      <button
        className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/80 backdrop-blur rounded-lg shadow border border-gray-200 text-sm text-gray-700 hover:bg-white hover:shadow-md transition"
        onClick={() => centerOn(deliveryCoords)}
        title="Center Delivery"
        aria-label="Center map on delivery"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="currentColor" className="opacity-80">
          <path d="M12 2a6 6 0 016 6c0 4.5-6 12-6 12S6 12.5 6 8a6 6 0 016-6zm0 8a2 2 0 100-4 2 2 0 000 4z"/>
        </svg>
        Delivery
      </button>
    </div>
  );
};

export default NavigationControls;