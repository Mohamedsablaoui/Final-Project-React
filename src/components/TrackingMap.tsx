import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L, { LatLngTuple } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { routingService } from '../services/routing';
import { DEFAULT_CENTER } from './tracking/constants';
import type { TrackingOrder, NavigationInfo, LegacyTrackingOrder } from './tracking/types';
import type { RouteResponse, RouteCoordinate, RouteStep } from '../services/routing';
import { useCustomIcons } from './tracking/hooks/useCustomIcons';
import TurnByTurnNavigation from './tracking/components/TurnByTurnNavigation';
import NavigationControls from './tracking/components/NavigationControls';
import RouteDisplay from './tracking/components/RouteDisplay';
import MapBoundsController from './tracking/components/MapBoundsController';

// Fix default Leaflet marker path issues
// @ts-ignore
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

function formatDuration(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = Math.round(minutes % 60);
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

function formatDistance(km: number) {
  if (km < 10) return `${km.toFixed(1)} km`;
  if (km < 100) return `${km.toFixed(1)} km`;
  return `${km.toFixed(0)} km`;
}

// Check if provider duration is plausible for car travel
function isDurationPlausible(distanceMeters: number, durationSeconds: number) {
  if (!distanceMeters || !durationSeconds) return false;
  const hours = durationSeconds / 3600;
  const km = distanceMeters / 1000;
  const speedKmh = km / Math.max(hours, 0.0001);
  return speedKmh >= 20 && speedKmh <= 130;
}

// Estimate car travel duration (minutes) using simple speed profiles
function estimateCarDurationMinutes(distanceMeters: number, steps?: RouteStep[]) {
  const km = distanceMeters / 1000;
  const hasHighway = (steps || []).some((s) => {
    const instr = (s.instruction || '').toLowerCase();
    return s.type === 2 || s.type === 3 || instr.includes('merge') || instr.includes('ramp');
  });

  let speedKmh = 60;
  if (hasHighway) {
    speedKmh = 95; // highway
  } else if (km <= 10) {
    speedKmh = 30; // urban
  } else if (km <= 50) {
    speedKmh = 45; // suburban
  } else {
    speedKmh = 65; // intercity
  }

  const minutes = (km / Math.max(speedKmh, 1)) * 60;
  return Math.max(minutes, 1);
}

// Prefer provider summary, otherwise sum steps, otherwise estimate by speed profile
function computeDurationMinutes(res: RouteResponse): number {
  const distanceMeters = res.distance ?? res.summary?.distance ?? 0;
  const rawSeconds = res.duration ?? res.summary?.duration ?? 0;
  if (isDurationPlausible(distanceMeters, rawSeconds)) {
    return rawSeconds / 60;
  }

  if (res.steps && res.steps.length) {
    const sumSeconds = res.steps.reduce((acc, s) => acc + (s.duration || 0), 0);
    if (isDurationPlausible(distanceMeters, sumSeconds)) {
      return sumSeconds / 60;
    }
  }

  return estimateCarDurationMinutes(distanceMeters, res.steps);
}

interface TrackingMapProps {
  order: TrackingOrder | LegacyTrackingOrder | null;
}

function normalizeOrder(order: TrackingOrder | LegacyTrackingOrder | null) {
  if (!order) return null;
  const isLegacy = (order as any).pickupLocation && (order as any).deliveryLocation;
  if (isLegacy) {
    const legacy = order as LegacyTrackingOrder;
    return {
      id: legacy.id,
      status: legacy.status,
      pickupAddress: legacy.pickupLocation.address,
      deliveryAddress: legacy.deliveryLocation.address,
      pickupCoords: [legacy.pickupLocation.lat, legacy.pickupLocation.lng] as [number, number],
      deliveryCoords: [legacy.deliveryLocation.lat, legacy.deliveryLocation.lng] as [number, number],
      driverName: legacy.driverName,
      estimatedArrival: legacy.estimatedDeliveryTime,
    } as TrackingOrder;
  }
  return order as TrackingOrder;
}

const TrackingMap: React.FC<TrackingMapProps> = ({ order }) => {
  const mapRef = useRef<L.Map | null>(null);
  const { pickupIcon, deliveryIcon } = useCustomIcons();

  const [route, setRoute] = useState<RouteResponse | null>(null);
  const [routeCoords, setRouteCoords] = useState<LatLngTuple[]>([]);
  const [navInfo, setNavInfo] = useState<NavigationInfo>({ distanceKm: 0, durationMin: 0, hasRoute: false });

  const normalized = useMemo(() => normalizeOrder(order), [order]);

  const computeRoute = useCallback(async () => {
    if (!normalized) return;
    try {
      const start: RouteCoordinate = { lat: normalized.pickupCoords[0], lng: normalized.pickupCoords[1] };
      const end: RouteCoordinate = { lat: normalized.deliveryCoords[0], lng: normalized.deliveryCoords[1] };
      const res = await routingService.getRoute(start, end);
      setRoute(res);
      const latLngs: LatLngTuple[] = (res.coordinates || []).map((c) => [c.lat, c.lng]);
      setRouteCoords(latLngs);

      const distanceMeters = res.distance ?? res.summary?.distance ?? 0;
      const durationMin = computeDurationMinutes(res);
      setNavInfo({
        distanceKm: distanceMeters / 1000,
        durationMin,
        hasRoute: (res.coordinates || []).length > 1,
      });
    } catch (e) {
      setRoute(null);
      setRouteCoords([]);
      setNavInfo({ distanceKm: 0, durationMin: 0, hasRoute: false });
    }
  }, [normalized]);

  useEffect(() => {
    computeRoute();
  }, [computeRoute]);

  const handleFitToRoute = () => {
    const map = mapRef.current;
    if (!map) return;
    const points: LatLngTuple[] = [];
    if (normalized?.pickupCoords) points.push(normalized.pickupCoords);
    if (normalized?.deliveryCoords) points.push(normalized.deliveryCoords);
    if (routeCoords?.length) points.push(...routeCoords);
    if (points.length) {
      const bounds = L.latLngBounds(points);
      map.fitBounds(bounds, { padding: [40, 40] });
    }
  };

  return (
    <div className="relative w-full h-[600px] bg-white rounded-lg shadow">
      <MapContainer
        center={(normalized?.pickupCoords || DEFAULT_CENTER) as LatLngTuple}
        style={{ height: '100%', width: '100%' }}
        whenCreated={(m) => (mapRef.current = m)}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {normalized && (
          <>
            <Marker position={normalized.pickupCoords} icon={pickupIcon}>
              <Popup>
                <div>
                  <div className="font-semibold">Pickup</div>
                  <div className="text-xs">{normalized.pickupAddress}</div>
                </div>
              </Popup>
            </Marker>

            <Marker position={normalized.deliveryCoords} icon={deliveryIcon}>
              <Popup>
                <div>
                  <div className="font-semibold">Delivery</div>
                  <div className="text-xs">{normalized.deliveryAddress}</div>
                </div>
              </Popup>
            </Marker>
          </>
        )}

        <RouteDisplay
          pickup={(normalized?.pickupCoords || DEFAULT_CENTER) as LatLngTuple}
          delivery={(normalized?.deliveryCoords || DEFAULT_CENTER) as LatLngTuple}
          routeCoords={routeCoords}
        />

        <MapBoundsController
          pickup={normalized?.pickupCoords}
          delivery={normalized?.deliveryCoords}
          routeCoords={routeCoords}
        />

        <NavigationControls 
          onFitToRoute={handleFitToRoute} 
          pickupCoords={normalized?.pickupCoords}
          deliveryCoords={normalized?.deliveryCoords}
        />

        {/* Info panel inside map for fullscreen compatibility */}
        <div className="absolute bottom-4 left-4 right-4 z-[1000] grid grid-cols-1 md:grid-cols-3 gap-4 pointer-events-auto">
          <div className="bg-white/80 backdrop-blur rounded-xl shadow-lg border border-gray-200 p-4">
            <div className="text-sm font-semibold text-gray-800">Order</div>
            {normalized ? (
              <div className="mt-1 text-sm text-gray-700">
                <div><span className="text-gray-500">ID:</span> {normalized.id}</div>
                <div><span className="text-gray-500">Status:</span> {normalized.status}</div>
                {normalized.driverName && <div><span className="text-gray-500">Driver:</span> {normalized.driverName}</div>}
                {normalized.vehicle && <div><span className="text-gray-500">Vehicle:</span> {normalized.vehicle}</div>}
              </div>
            ) : (
              <div className="text-sm text-gray-600">No order selected</div>
            )}
          </div>

          <div className="bg-white/80 backdrop-blur rounded-xl shadow-lg border border-gray-200 p-4">
            <div className="text-sm font-semibold text-gray-800">Navigation</div>
            {navInfo.hasRoute ? (
              <div className="mt-1 text-sm text-gray-700">
                <div><span className="text-gray-500">Distance:</span> {formatDistance(navInfo.distanceKm)}</div>
                <div><span className="text-gray-500">ETA:</span> {formatDuration(navInfo.durationMin)}</div>
              </div>
            ) : (
              <div className="text-sm text-gray-600">Route not available</div>
            )}
            <TurnByTurnNavigation route={route} />
          </div>

          <div className="bg-white/80 backdrop-blur rounded-xl shadow-lg border border-gray-200 p-4">
            <div className="text-sm font-semibold text-gray-800">Addresses</div>
            {normalized ? (
              <div className="mt-1 text-sm text-gray-700">
                <div><span className="text-gray-500">Pickup:</span> {normalized.pickupAddress}</div>
                <div><span className="text-gray-500">Delivery:</span> {normalized.deliveryAddress}</div>
                {normalized.estimatedArrival && <div><span className="text-gray-500">ETA:</span> {normalized.estimatedArrival}</div>}
              </div>
            ) : (
              <div className="text-sm text-gray-600">—</div>
            )}
          </div>
        </div>
      </MapContainer>
    </div>
  );
};

export default TrackingMap;