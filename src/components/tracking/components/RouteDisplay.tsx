import React from 'react';
import { Polyline } from 'react-leaflet';
import type { LatLngTuple } from 'leaflet';

interface RouteDisplayProps {
  pickup: LatLngTuple;
  delivery: LatLngTuple;
  routeCoords: LatLngTuple[];
}

const RouteDisplay: React.FC<RouteDisplayProps> = ({ pickup, delivery, routeCoords }) => {
  const showRoute = routeCoords && routeCoords.length > 1;

  return (
    <>
      <Polyline positions={[pickup, delivery]} pathOptions={{ color: '#999', weight: 2, dashArray: '4 6' }} />
      {showRoute && (
        <Polyline positions={routeCoords} pathOptions={{ color: '#2563eb', weight: 4 }} />
      )}
    </>
  );
};

export default RouteDisplay;