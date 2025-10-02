import { StatCard } from './StatCard';
import { DeliveryItem } from './DeliveryItems';
import { TopDrivers } from './TopDriverss';
import { Chart } from './chart';
import { Map } from './Map';
import { OrderService } from '../services/orderService';
import { HiShoppingBag, HiTruck, HiCheckCircle, HiClock} from 'react-icons/hi';

export function DashboardContent() {
  const userOrders = OrderService.getUpcomingUserOrdersByProximity();
  const activeOrders = OrderService.getActiveUserOrders();
  const pendingOrders = OrderService.getUserOrdersByStatus('pending');
  const inTransitOrders = OrderService.getUserOrdersByStatus('in_transit');
  const deliveredOrders = OrderService.getUserOrdersByStatus('delivered');

  console.log('DashboardContent component rendering...');
  
  return (
    <div className="p-6 space-y-8 bg-blue-50/30">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <StatCard 
          title="Total Orders" 
          value={activeOrders.length.toString()} 
          icon={<HiShoppingBag className="w-6 h-6 text-blue-600" />} 
        />
        <StatCard 
          title="In Transit" 
          value={inTransitOrders.length.toString()} 
          icon={<HiTruck className="w-6 h-6 text-orange-500" />} 
        />
        <StatCard 
          title="Delivered" 
          value={deliveredOrders.length.toString()} 
          icon={<HiCheckCircle className="w-6 h-6 text-green-500" />} 
        />
        <StatCard 
          title="Pending" 
          value={pendingOrders.length.toString()} 
          icon={<HiClock className="w-6 h-6 text-amber-500" />} 
        />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Map/>
        <Chart/>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition-shadow duration-300">
          <h2 className="text-lg font-semibold text-blue-800 mb-3">Upcoming Deliveries</h2>
          <p className="text-sm text-blue-600 mb-4">Orders sorted by proximity</p>
          
          <div className="space-y-3">
            {userOrders.length > 0 ? (
              userOrders.slice(0, 3).map((order) => (
                <DeliveryItem 
                  key={order.id}
                  orderId={order.id} 
                  address={order.deliveryLocation.address} 
                  time={order.estimatedDelivery.toLocaleTimeString('en-US', { 
                    hour: 'numeric', 
                    minute: '2-digit',
                    hour12: true 
                  })}
                  distance={order.distanceFromReference}
                  status={order.status}
                />
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                <p className="text-sm">No orders created yet</p>
                <p className="text-xs mt-1">Create your first order to see it here</p>
              </div>
            )}
          </div>
        </div>
        <TopDrivers/>
      </div>
    </div>
  );
};
export default DashboardContent;