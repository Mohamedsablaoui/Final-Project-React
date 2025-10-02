export interface GeocodingResult {
  lat: number;
  lng: number;
  display_name: string;
  address?: {
    house_number?: string;
    road?: string;
    city?: string;
    state?: string;
    country?: string;
    postcode?: string;
  };
}

export interface NominatimResponse {
  lat: string;
  lon: string;
  display_name: string;
  address?: {
    house_number?: string;
    road?: string;
    city?: string;
    state?: string;
    country?: string;
    postcode?: string;
  };
}

/**
 * Geocode an address using Nominatim (OpenStreetMap) API
 * @param address The address to geocode
 * @returns Promise with geocoding results
 */
export async function geocodeAddress(address: string): Promise<GeocodingResult[]> {
  if (!address.trim()) {
    throw new Error('Address cannot be empty');
  }

  const encodedAddress = encodeURIComponent(address.trim());
  const url = `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&limit=5&q=${encodedAddress}`;

  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'DeliveryTrackingApp/1.0'
      }
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: NominatimResponse[] = await response.json();

    if (!data || data.length === 0) {
      throw new Error('No results found for the given address');
    }

    return data.map(item => ({
      lat: parseFloat(item.lat),
      lng: parseFloat(item.lon),
      display_name: item.display_name,
      address: item.address
    }));

  } catch (error) {
    console.error('Geocoding error:', error);
    throw new Error(`Failed to geocode address: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

/**
 * Reverse geocode coordinates to get address
 * @param lat Latitude
 * @param lng Longitude
 * @returns Promise with address information
 */
export async function reverseGeocode(lat: number, lng: number): Promise<GeocodingResult> {
  if (!lat || !lng) {
    throw new Error('Latitude and longitude are required');
  }

  const url = `https://nominatim.openstreetmap.org/reverse?format=json&addressdetails=1&lat=${lat}&lon=${lng}`;

  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'DeliveryTrackingApp/1.0'
      }
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: NominatimResponse = await response.json();

    if (!data) {
      throw new Error('No address found for the given coordinates');
    }

    return {
      lat: parseFloat(data.lat),
      lng: parseFloat(data.lon),
      display_name: data.display_name,
      address: data.address
    };

  } catch (error) {
    console.error('Reverse geocoding error:', error);
    throw new Error(`Failed to reverse geocode coordinates: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

/**
 * Calculate distance between two points using Haversine formula
 * @param lat1 Latitude of first point
 * @param lng1 Longitude of first point
 * @param lat2 Latitude of second point
 * @param lng2 Longitude of second point
 * @returns Distance in kilometers
 */
export function calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371; // Earth's radius in kilometers
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Format address for display
 * @param result Geocoding result
 * @returns Formatted address string
 */
export function formatAddress(result: GeocodingResult): string {
  if (result.address) {
    const parts = [];
    if (result.address.house_number) parts.push(result.address.house_number);
    if (result.address.road) parts.push(result.address.road);
    if (result.address.city) parts.push(result.address.city);
    if (result.address.state) parts.push(result.address.state);
    if (result.address.country) parts.push(result.address.country);
    
    return parts.join(', ');
  }
  
  return result.display_name;
}