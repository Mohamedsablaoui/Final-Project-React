export interface UserOrder {
  id: string;
  customerName: string;
  phoneNumber: string;
  email: string;
  pickupAddress: string;
  deliveryAddress: string;
  packageType: string;
  priority: string;
  specialInstructions: string;
  status: 'Pending' | 'In Transit' | 'Delivered' | 'Cancelled';
  createdAt: string;
  estimatedDelivery: string;
}

export interface OrderLocation {
  address: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface ProcessedUserOrder {
  id: string;
  trackingNumber: string;
  status: 'pending' | 'in_transit' | 'delivered' | 'cancelled';
  pickupLocation: OrderLocation;
  deliveryLocation: OrderLocation;
  currentLocation?: OrderLocation;
  estimatedDelivery: Date;
  items: Array<{
    name: string;
    quantity: number;
    weight: number;
  }>;
  totalWeight: number;
  priority: 'urgent' | 'standard' | 'economy';
  createdAt: Date;
  updatedAt: Date;
  distanceFromReference?: number;
}
export class OrderService {
  private static readonly STORAGE_KEY = 'orders';
  static getUserOrders(): UserOrder[] {
    try {
      const orders = localStorage.getItem(this.STORAGE_KEY);
      return orders ? JSON.parse(orders) : [];
    } catch (error) {
      console.error('Error retrieving orders from localStorage:', error);
      return [];
    }
  }
  static convertToProcessedOrder(userOrder: UserOrder): ProcessedUserOrder {
    return {
      id: userOrder.id,
      trackingNumber: userOrder.id,
      status: userOrder.status.toLowerCase().replace(' ', '_') as 'pending' | 'in_transit' | 'delivered' | 'cancelled',
      pickupLocation: {
        address: userOrder.pickupAddress,
        coordinates: this.getDefaultCoordinates(userOrder.pickupAddress)
      },
      deliveryLocation: {
        address: userOrder.deliveryAddress,
        coordinates: this.getDefaultCoordinates(userOrder.deliveryAddress)
      },
      currentLocation: {
        address: userOrder.pickupAddress,
        coordinates: this.getDefaultCoordinates(userOrder.pickupAddress)
      },
      estimatedDelivery: new Date(userOrder.estimatedDelivery),
      items: [{
        name: userOrder.packageType || 'Package',
        quantity: 1,
        weight: this.getWeightByPackageType(userOrder.packageType)
      }],
      totalWeight: this.getWeightByPackageType(userOrder.packageType),
      priority: userOrder.priority as 'urgent' | 'standard' | 'economy',
      createdAt: new Date(userOrder.createdAt),
      updatedAt: new Date(userOrder.createdAt)
    };
  }
  private static getDefaultCoordinates(address: string): { lat: number; lng: number } {
    const cityCoordinates: { [key: string]: { lat: number; lng: number } } = {
      'tunis': { lat: 36.8065, lng: 10.1815 },
      'sfax': { lat: 34.7406, lng: 10.7603 },
      'sousse': { lat: 35.8256, lng: 10.6369 },
      'kairouan': { lat: 35.6781, lng: 10.0963 },
      'bizerte': { lat: 37.2744, lng: 9.8739 },
      'gabes': { lat: 33.8815, lng: 10.0982 },
      'ariana': { lat: 36.8625, lng: 10.1647 },
      'gafsa': { lat: 34.425, lng: 8.7842 },
      'monastir': { lat: 35.7643, lng: 10.8113 },
      'ben arous': { lat: 36.7539, lng: 10.2189 }
    };
    const addressLower = address.toLowerCase();
    for (const [city, coords] of Object.entries(cityCoordinates)) {
      if (addressLower.includes(city)) {
        return coords;
      }
    }
    return { lat: 36.8065, lng: 10.1815 };
  }
  private static getWeightByPackageType(packageType: string): number {
    const weights: { [key: string]: number } = {
      'document': 0.5,
      'small_package': 2.0,
      'medium_package': 5.0,
      'large_package': 10.0,
      'fragile': 3.0,
      'electronics': 4.0,
      'clothing': 1.5,
      'food': 2.5
    };

    return weights[packageType?.toLowerCase()] || 2.0;
  }
  static calculateDistanceFromPoint(
    order: ProcessedUserOrder, 
    referencePoint: { lat: number; lng: number } = { lat: 36.8065, lng: 10.1815 }
  ): number {
    if (!order.deliveryLocation.coordinates) {
      return 999;
    }

    const { lat: lat1, lng: lng1 } = referencePoint;
    const { lat: lat2, lng: lng2 } = order.deliveryLocation.coordinates;

    const R = 6371; 
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = 
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }
  static getUpcomingUserOrdersByProximity(
    referencePoint: { lat: number; lng: number } = { lat: 36.8065, lng: 10.1815 }
  ): ProcessedUserOrder[] {
    const userOrders = this.getUserOrders();
    const processedOrders = userOrders
      .map(order => this.convertToProcessedOrder(order))
      .filter(order => order.status === 'pending' || order.status === 'in_transit');
    return processedOrders
      .map(order => ({
        ...order,
        distanceFromReference: this.calculateDistanceFromPoint(order, referencePoint)
      }))
      .sort((a, b) => (a.distanceFromReference || 999) - (b.distanceFromReference || 999));
  }
  static getActiveUserOrders(): ProcessedUserOrder[] {
    const userOrders = this.getUserOrders();
    return userOrders
      .map(order => this.convertToProcessedOrder(order))
      .filter(order => order.status !== 'delivered' && order.status !== 'cancelled');
  }
  static getUserOrdersByStatus(status: 'pending' | 'in_transit' | 'delivered' | 'cancelled'): ProcessedUserOrder[] {
    const userOrders = this.getUserOrders();
    return userOrders
      .map(order => this.convertToProcessedOrder(order))
      .filter(order => order.status === status);
  }
}