export interface RouteCoordinate {
  lat: number;
  lng: number;
}

export interface RouteStep {
  instruction: string;
  distance: number;
  duration: number;
  type: number;
  name: string;
  way_points: [number, number];
  exit_number?: number;
  modifier?: string;
  street_name?: string;
  destination?: string;
}

export interface RouteResponse {
  coordinates: RouteCoordinate[];
  distance: number;
  duration: number;
  instructions?: string[];
  steps?: RouteStep[];
  summary?: {
    distance: number;
    duration: number;
  };
}

export interface RouteOptions {
  profile?: 'driving-car' | 'foot-walking' | 'cycling-regular';
  avoidHighways?: boolean;
  avoidTolls?: boolean;
}

class SimplifiedRoutingService {
  private cache = new Map<string, RouteResponse>();
  


  async getRoute(
    start: RouteCoordinate,
    end: RouteCoordinate,
    options: RouteOptions = {}
  ): Promise<RouteResponse> {
    const cacheKey = `${start.lat},${start.lng}-${end.lat},${end.lng}-${JSON.stringify(options)}`;
    
    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey)!;
    }
    try {
      const osrmResult = await this.getOSRMRoute(start, end);
      this.cache.set(cacheKey, osrmResult);
      return osrmResult;
    } catch (error) {
      console.warn('OSRM routing failed, trying fallback:', error);
    }
    try {
      const orsResult = await this.getOpenRouteServiceRoute(start, end, options);
      this.cache.set(cacheKey, orsResult);
      return orsResult;
    } catch (error) {
      console.warn('OpenRouteService routing failed:', error);
    }
    return this.getEnhancedFallbackRoute(start, end);
  }

  private async getOSRMRoute(start: RouteCoordinate, end: RouteCoordinate): Promise<RouteResponse> {
    const url = `https://router.project-osrm.org/route/v1/driving/${start.lng},${start.lat};${end.lng},${end.lat}?overview=full&geometries=geojson&steps=true&annotations=true`;
    
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Accept': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error(`OSRM API error: ${response.status}`);
    }

    const data = await response.json();
    
    if (!data.routes || data.routes.length === 0) {
      throw new Error('No routes found');
    }

    const route = data.routes[0];
    const coordinates: RouteCoordinate[] = route.geometry.coordinates.map((coord: [number, number]) => ({
      lng: coord[0],
      lat: coord[1]
    }));
    const steps: RouteStep[] = route.legs[0].steps.map((step: any, index: number) => {
      const maneuver = step.maneuver;
      const instruction = this.generateInstruction(maneuver, step.name || '');
      
      return {
        instruction,
        distance: step.distance,
        duration: step.duration,
        type: this.getManeuverType(maneuver.type),
        name: step.name || `Step ${index + 1}`,
        way_points: [step.maneuver.location[1], step.maneuver.location[0]],
        modifier: maneuver.modifier,
        street_name: step.name,
        destination: step.destinations ? step.destinations[0] : undefined
      };
    });

    return {
      coordinates,
      distance: route.distance,
      duration: route.duration,
      instructions: steps.map(step => step.instruction),
      steps,
      summary: {
        distance: route.distance,
        duration: route.duration
      }
    };
  }

  private async getOpenRouteServiceRoute(
    start: RouteCoordinate,
    end: RouteCoordinate,
    options: RouteOptions
  ): Promise<RouteResponse> {
    const apiKey = (import.meta as any).env?.VITE_OPENROUTESERVICE_API_KEY as string | undefined;
    if (!apiKey) {
      throw new Error('OpenRouteService API key missing (VITE_OPENROUTESERVICE_API_KEY)');
    }
    const profile = options.profile || 'driving-car';
    const url = `https://api.openrouteservice.org/v2/directions/${profile}`;
    
    const requestBody = {
      coordinates: [[start.lng, start.lat], [end.lng, end.lat]],
      format: 'json',
      instructions: true,
      geometry: true,
      elevation: false
    };

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': apiKey,
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      throw new Error(`OpenRouteService API error: ${response.status}`);
    }

    const data = await response.json();
    const route = data.routes[0];
    
    const coordinates: RouteCoordinate[] = route.geometry.coordinates.map((coord: [number, number]) => ({
      lng: coord[0],
      lat: coord[1]
    }));

    const steps: RouteStep[] = route.segments[0].steps.map((step: any, index: number) => ({
      instruction: step.instruction,
      distance: step.distance,
      duration: step.duration,
      type: step.type,
      name: step.name || `Step ${index + 1}`,
      way_points: step.way_points
    }));

    return {
      coordinates,
      distance: route.summary.distance,
      duration: route.summary.duration,
      instructions: steps.map(step => step.instruction),
      steps,
      summary: {
        distance: route.summary.distance,
        duration: route.summary.duration
      }
    };
  }

  private getEnhancedFallbackRoute(start: RouteCoordinate, end: RouteCoordinate): RouteResponse {
    const coordinates: RouteCoordinate[] = [];
    const steps = 20; 
    
    for (let i = 0; i <= steps; i++) {
      const ratio = i / steps;
      const lat = start.lat + (end.lat - start.lat) * ratio;
      const lng = start.lng + (end.lng - start.lng) * ratio;
      const curve = Math.sin(ratio * Math.PI) * 0.001;
      coordinates.push({
        lat: lat + curve,
        lng: lng + curve
      });
    }

    const distance = this.calculateDistance(start, end);
    const duration = distance * 0.06; 

    return {
      coordinates,
      distance,
      duration,
      instructions: [
        'Head towards destination',
        `Continue for ${(distance/1000).toFixed(1)} km`,
        'Arrive at destination'
      ],
      summary: {
        distance,
        duration
      }
    };
  }

  private generateInstruction(maneuver: any, streetName: string): string {
    const type = maneuver.type;
    const modifier = maneuver.modifier;
    
    switch (type) {
      case 'depart':
        return `Head ${this.getDirection(maneuver.bearing_after)}${streetName ? ` on ${streetName}` : ''}`;
      case 'turn':
        return `Turn ${modifier}${streetName ? ` onto ${streetName}` : ''}`;
      case 'merge':
        return `Merge ${modifier}${streetName ? ` onto ${streetName}` : ''}`;
      case 'ramp':
        return `Take the ramp${streetName ? ` to ${streetName}` : ''}`;
      case 'roundabout':
        return `Enter the roundabout and take the ${modifier} exit${streetName ? ` onto ${streetName}` : ''}`;
      case 'arrive':
        return 'Arrive at destination';
      default:
        return `Continue${streetName ? ` on ${streetName}` : ''}`;
    }
  }

  private getDirection(bearing: number): string {
    if (bearing >= 337.5 || bearing < 22.5) return 'north';
    if (bearing >= 22.5 && bearing < 67.5) return 'northeast';
    if (bearing >= 67.5 && bearing < 112.5) return 'east';
    if (bearing >= 112.5 && bearing < 157.5) return 'southeast';
    if (bearing >= 157.5 && bearing < 202.5) return 'south';
    if (bearing >= 202.5 && bearing < 247.5) return 'southwest';
    if (bearing >= 247.5 && bearing < 292.5) return 'west';
    return 'northwest';
  }

  private getManeuverType(type: string): number {
    const typeMap: { [key: string]: number } = {
      'depart': 0,
      'turn': 1,
      'merge': 2,
      'ramp': 3,
      'roundabout': 4,
      'arrive': 5
    };
    return typeMap[type] || 1;
  }

  private calculateDistance(coord1: RouteCoordinate, coord2: RouteCoordinate): number {
    const R = 6371000; 
    const dLat = (coord2.lat - coord1.lat) * Math.PI / 180;
    const dLng = (coord2.lng - coord1.lng) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(coord1.lat * Math.PI / 180) * Math.cos(coord2.lat * Math.PI / 180) *
              Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  }

  clearCache(): void {
    this.cache.clear();
  }
}

export const routingService = new SimplifiedRoutingService();