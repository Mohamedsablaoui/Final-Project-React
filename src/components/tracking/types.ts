export interface TrackingOrder {
  id: string;
  pickupAddress: string;
  pickupCoords: [number, number];
  deliveryAddress: string;
  deliveryCoords: [number, number];
  driverName?: string;
  vehicle?: string;
  estimatedArrival?: string;
  status: 'pending' | 'picked_up' | 'in_transit' | 'delivered';
}

export interface Step {
  type: string;
  distance: number;
  duration: number;
  way_points: number[];
  instruction?: string;
}

export interface Leg {
  steps?: Step[];
  summary?: string;
  distance?: number;
  duration?: number;
}

export interface Route {
  legs?: Leg[];
  summary?: string;
  distance?: number;
  duration?: number;
}

export interface RouteResponse {
  routes: Route[];
}

export interface NavigationInfo {
  distanceKm: number;
  durationMin: number;
  hasRoute: boolean;
}

// Compatibility type matching src/pages/Tracking.tsx shape
export interface LegacyTrackingOrder {
  id: string;
  status: 'pending' | 'picked_up' | 'in_transit' | 'delivered';
  pickupLocation: { lat: number; lng: number; address: string };
  deliveryLocation: { lat: number; lng: number; address: string };
  currentLocation?: { lat: number; lng: number; address: string };
  estimatedDeliveryTime: string;
  driverName: string;
  customerName: string;
  items: string[];
}