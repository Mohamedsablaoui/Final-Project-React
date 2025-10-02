interface Order {
  id: string;
  status: 'pending' | 'picked_up' | 'in_transit' | 'delivered';
  driverName?: string;
  items: string[];
  customerName?: string;
  estimatedDeliveryTime?: string;
}

interface OrderTimelineProps {
  order: Order | null;
  className?: string;
}

const OrderTimeline = ({ order, className = '' }: OrderTimelineProps) => {
  if (!order) {
    return (
      <div className={`bg-blue-50 rounded-lg h-64 flex items-center justify-center ${className}`}>
        <div className="text-center">
          <div className="mb-2 text-blue-500">
            <svg className="h-10 w-10 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-gray-600">Enter a tracking number to see the timeline</p>
        </div>
      </div>
    );
  }

  const timelineSteps = [
    {
      id: 'order_placed',
      title: 'Order Placed',
      description: 'Your order has been confirmed',
      completed: true,
      time: '10:30 AM'
    },
    {
      id: 'preparing',
      title: 'Preparing',
      description: 'Restaurant is preparing your order',
      completed: true,
      time: '10:35 AM'
    },
    {
      id: 'picked_up',
      title: 'Picked Up',
      description: `Order picked up by ${order.driverName}`,
      completed: order.status === 'picked_up' || order.status === 'in_transit' || order.status === 'delivered',
      time: order.status === 'picked_up' || order.status === 'in_transit' || order.status === 'delivered' ? '10:45 AM' : undefined
    },
    {
      id: 'in_transit',
      title: 'On the Way',
      description: 'Your order is on its way to you',
      completed: order.status === 'in_transit' || order.status === 'delivered',
      time: order.status === 'in_transit' || order.status === 'delivered' ? '10:50 AM' : undefined
    },
    {
      id: 'delivered',
      title: 'Delivered',
      description: 'Order delivered successfully',
      completed: order.status === 'delivered',
      time: order.status === 'delivered' ? '11:15 AM' : undefined
    }
  ];

  return (
    <div className={`bg-white p-4 ${className}`}>
      <div className="space-y-4">
        {timelineSteps.map((step, index) => (
          <div key={step.id} className="flex items-start">
            {/* Timeline dot and line */}
            <div className="flex flex-col items-center mr-4">
              <div className={`w-4 h-4 rounded-full border-2 ${
                step.completed 
                  ? 'bg-green-500 border-green-500' 
                  : 'bg-white border-gray-300'
              }`}>
                {step.completed && (
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
              {index < timelineSteps.length - 1 && (
                <div className={`w-0.5 h-8 ${
                  step.completed ? 'bg-green-500' : 'bg-gray-300'
                }`} />
              )}
            </div>
            <div className="flex-1 pb-4">
              <div className="flex items-center justify-between">
                <h3 className={`font-medium ${
                  step.completed ? 'text-gray-900' : 'text-gray-500'
                }`}>
                  {step.title}
                </h3>
                {step.time && (
                  <span className="text-sm text-gray-500">{step.time}</span>
                )}
              </div>
              <p className={`text-sm mt-1 ${
                step.completed ? 'text-gray-600' : 'text-gray-400'
              }`}>
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-gray-200">
        <h4 className="font-medium text-gray-900 mb-2">Order Details</h4>
        <div className="space-y-1 text-sm text-gray-600">
          <p><span className="font-medium">Order ID:</span> {order.id}</p>
          <p><span className="font-medium">Customer:</span> {order.customerName}</p>
          <p><span className="font-medium">Driver:</span> {order.driverName}</p>
          <p><span className="font-medium">ETA:</span> {order.estimatedDeliveryTime}</p>
        </div>
        
        <div className="mt-3">
          <h5 className="font-medium text-gray-900 mb-1">Items:</h5>
          <ul className="text-sm text-gray-600 space-y-1">
            {order.items.map((item, index) => (
              <li key={index} className="flex items-center">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default OrderTimeline;