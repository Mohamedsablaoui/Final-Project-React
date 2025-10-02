import { useState, useEffect } from 'react';
import SidebarToggle from '../components/SideBarToggle';
import TrackingMap from '../components/TrackingMap';
import OrderTimeline from '../components/OrderTimeline';
interface StoredOrder {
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
interface TrackingOrder {
  id: string;
  status: 'pending' | 'picked_up' | 'in_transit' | 'delivered';
  pickupLocation: {
    lat: number;
    lng: number;
    address: string;
  };
  deliveryLocation: {
    lat: number;
    lng: number;
    address: string;
  };
  currentLocation?: {
    lat: number;
    lng: number;
    address: string;
  };
  estimatedDeliveryTime: string;
  driverName: string;
  customerName: string;
  items: string[];
}

export function Tracking(){
  const [trackingNumber, setTrackingNumber] = useState('');
  const [currentOrder, setCurrentOrder] = useState<TrackingOrder | null>(null);
  const [searchAttempted, setSearchAttempted] = useState(false);
  const [storedOrders, setStoredOrders] = useState<StoredOrder[]>([]);
  useEffect(() => {
    const savedOrders = localStorage.getItem('orders');
    if (savedOrders) {
      setStoredOrders(JSON.parse(savedOrders));
    }
  }, []);
  const convertToTrackingOrder = async (storedOrder: StoredOrder): Promise<TrackingOrder | null> => {
    try {
      console.log('Converting order:', storedOrder);
      const { geocodeAddress } = await import('../services/geocoding');
      const defaultPickupCoords = { lat: 33.5731, lng: -7.5898 };
      const defaultDeliveryCoords = { lat: 33.5892, lng: -7.6031 };
      
      let pickupCoords = defaultPickupCoords;
      let deliveryCoords = defaultDeliveryCoords;
      try {
        const pickupResults = await geocodeAddress(storedOrder.pickupAddress);
        if (pickupResults.length > 0) {
          pickupCoords = { lat: pickupResults[0].lat, lng: pickupResults[0].lng };
          console.log('Geocoded pickup:', pickupCoords);
        }
      } catch (error) {
        console.warn('Failed to geocode pickup address:', error);
      }
      try {
        const deliveryResults = await geocodeAddress(storedOrder.deliveryAddress);
        if (deliveryResults.length > 0) {
          deliveryCoords = { lat: deliveryResults[0].lat, lng: deliveryResults[0].lng };
          console.log('Geocoded delivery:', deliveryCoords);
        }
      } catch (error) {
        console.warn('Failed to geocode delivery address:', error);
      }
      const statusMap: { [key: string]: 'pending' | 'picked_up' | 'in_transit' | 'delivered' } = {
        'Pending': 'pending',
        'In Transit': 'in_transit',
        'Delivered': 'delivered',
        'Cancelled': 'pending'
      };

      const trackingOrder: TrackingOrder = {
        id: storedOrder.id,
        status: statusMap[storedOrder.status] || 'pending',
        pickupLocation: {
          lat: pickupCoords.lat,
          lng: pickupCoords.lng,
          address: storedOrder.pickupAddress
        },
        deliveryLocation: {
          lat: deliveryCoords.lat,
          lng: deliveryCoords.lng,
          address: storedOrder.deliveryAddress
        },
        estimatedDeliveryTime: calculateETA(storedOrder.priority),
        driverName: getRandomDriver(),
        customerName: storedOrder.customerName,
        items: [storedOrder.packageType]
      };
      if (storedOrder.status === 'In Transit') {
        const midLat = (pickupCoords.lat + deliveryCoords.lat) / 2;
        const midLng = (pickupCoords.lng + deliveryCoords.lng) / 2;
        
        trackingOrder.currentLocation = {
          lat: midLat + (Math.random() - 0.5) * 0.01, 
          lng: midLng + (Math.random() - 0.5) * 0.01,
          address: "En route to delivery location"
        };
      }

      console.log('Converted tracking order:', trackingOrder);
      return trackingOrder;
    } catch (error) {
      console.error('Error converting order:', error);
      return null;
    }
  };

  const calculateETA = (priority: string): string => {
    switch (priority.toLowerCase()) {
      case 'urgent':
        return '30 minutes';
      case 'express':
        return '1 hour';
      case 'standard':
        return '2-3 hours';
      default:
        return '2-3 hours';
    }
  };

  const getRandomDriver = (): string => {
    const drivers = ['Ahmed Benali', 'Fatima Zahra', 'Youssef Alami', 'Aicha Bennani', 'Omar Tazi'];
    return drivers[Math.floor(Math.random() * drivers.length)];
  };
  const findOrderById = async (orderId: string): Promise<TrackingOrder | null> => {
    const storedOrder = storedOrders.find(order => order.id === orderId);
    if (storedOrder) {
      return await convertToTrackingOrder(storedOrder);
    }
    return null;
  };

  const handleTrack = async () => {
    setSearchAttempted(true);
    if (trackingNumber.trim()) {
      console.log('Searching for order:', trackingNumber.trim());
      console.log('Available orders:', storedOrders.map(o => o.id));
      
      const order = await findOrderById(trackingNumber.trim());
      console.log('Found order:', order);
      
      setCurrentOrder(order || null);
    } else {
      setCurrentOrder(null);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTrackingNumber(e.target.value);
    if (searchAttempted && !e.target.value.trim()) {
      setCurrentOrder(null);
      setSearchAttempted(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleTrack();
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <SidebarToggle />
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-sm z-10">
          <div className="px-4 py-3 flex items-center justify-between">
            <div className="flex-1 flex justify-between items-center">
              <h1 className="text-xl font-semibold text-gray-900">Tracking</h1>
              <div className="flex items-center space-x-4">
                <button className="p-1 rounded-full text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                  </svg>
                </button>
                <button className="p-1 rounded-full bg-gray-200 text-gray-700 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
                  <span className="sr-only">View profile</span>
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto bg-blue-50/30">
          <div className="p-6 space-y-6">
            <div className="flex items-center">
              <div className="flex-1 relative">
                <input
                  type="text"
                  placeholder="Enter your order ID (e.g., ORD-ABC123)..."
                  value={trackingNumber}
                  onChange={handleInputChange}
                  onKeyPress={handleKeyPress}
                  className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
              <button 
                onClick={handleTrack}
                className="ml-4 px-4 py-2 bg-blue-600 text-white rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                Track
              </button>
            </div>
            {searchAttempted && !currentOrder && trackingNumber.trim() && (
              <div className="bg-red-50 border border-red-200 rounded-md p-4">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-red-800">
                      Order not found
                    </h3>
                    <div className="mt-2 text-sm text-red-700">
                      <p>No order found with tracking number "{trackingNumber}". Please check the number and try again.</p>
                      <p className="mt-1">Make sure you're using the correct Order ID from your order confirmation.</p>
                      {storedOrders.length > 0 && (
                        <div className="mt-2">
                          <p className="font-medium">Available orders:</p>
                          <ul className="list-disc list-inside mt-1">
                            {storedOrders.slice(0, 5).map(order => (
                              <li key={order.id} className="text-xs">{order.id} - {order.customerName}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Live Tracking Map */}
            <div className="bg-white rounded-xl shadow-md p-5">
              <h2 className="text-lg font-semibold text-blue-800 mb-3">Live Tracking Map</h2>
              <TrackingMap order={currentOrder} />
            </div>
            <div className="bg-white rounded-xl shadow-md p-5">
              <h2 className="text-lg font-semibold text-blue-800 mb-3">Delivery Timeline</h2>
              <OrderTimeline order={currentOrder} />
            </div>
            {!searchAttempted && !currentOrder && (
              <div className="bg-white rounded-xl shadow-md p-5 text-center">
                <div className="mb-3 text-gray-400">
                  <svg className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <p className="text-gray-600">No delivery details to display. Please enter a tracking number above.</p>
                <p className="text-sm text-gray-500 mt-2">Try: ORD001, ORD002, ORD003, or ORD004</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Tracking;