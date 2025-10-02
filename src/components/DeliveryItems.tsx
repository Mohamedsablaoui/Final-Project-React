import { HiShoppingBag, HiLocationMarker } from 'react-icons/hi';

type DeliveryItemProps = {
  orderId: string;
  address: string;
  time: string;
  distance?: number;
  status?: string;
};

export function DeliveryItem({ orderId, address, time, distance, status }: DeliveryItemProps) {
  const formatDistance = (distanceInMeters?: number): string => {
    if (!distanceInMeters) return '';
    if (distanceInMeters < 1000) {
      return `${Math.round(distanceInMeters)}m away`;
    }
    return `${(distanceInMeters / 1000).toFixed(1)}km away`;
  };

  const getStatusColor = (status?: string): string => {
    switch (status) {
      case 'pending': return 'text-amber-600 bg-amber-100';
      case 'picked_up': return 'text-blue-600 bg-blue-100';
      case 'in_transit': return 'text-purple-600 bg-purple-100';
      case 'out_for_delivery': return 'text-green-600 bg-green-100';
      default: return 'text-blue-600 bg-blue-100';
    }
  };

  return (
    <div className="flex items-center p-4 border border-blue-100 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 bg-white">
      <div className="p-2 bg-blue-100 rounded-lg mr-3">
        <HiShoppingBag className="text-blue-600" size={20} />
      </div>
      <div className="flex-1">
        <div className="flex items-center justify-between">
          <p className="font-medium text-blue-800">Order {orderId}</p>
          {status && (
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(status)}`}>
              {status.replace('_', ' ').toUpperCase()}
            </span>
          )}
        </div>
        <p className="text-sm text-gray-600 mt-1">{address}</p>
        <div className="flex items-center justify-between mt-2">
          <p className="text-sm text-blue-500">Scheduled: {time}</p>
          {distance && (
            <div className="flex items-center text-xs text-gray-500">
              <HiLocationMarker className="mr-1" size={12} />
              {formatDistance(distance)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default DeliveryItem;