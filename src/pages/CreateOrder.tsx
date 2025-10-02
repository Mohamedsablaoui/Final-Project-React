import { useState } from 'react';
import SidebarToggle from '../components/SideBarToggle';

interface Order {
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

const CreateOrder = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [formData, setFormData] = useState({
    customerName: '',
    phoneNumber: '',
    email: '',
    pickupAddress: '',
    deliveryAddress: '',
    packageType: '',
    priority: '',
    specialInstructions: ''
  });

  const steps = [
    { id: 1, name: 'Customer Info', description: 'Basic customer details' },
    { id: 2, name: 'Addresses', description: 'Pickup and delivery locations' },
    { id: 3, name: 'Package Details', description: 'Package type and priority' },
    { id: 4, name: 'Review & Submit', description: 'Confirm order details' }
  ];

  const quickActions = [
    { name: 'Recent Orders', icon: 'clock', action: () => console.log('Recent orders') },
    { name: 'Templates', icon: 'template', action: () => console.log('Templates') },
    { name: 'Bulk Import', icon: 'upload', action: () => console.log('Bulk import') },
    { name: 'Address Book', icon: 'book', action: () => console.log('Address book') }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const goToStep = (stepId: number) => {
    setCurrentStep(stepId);
  };

  // Local storage functions
  const saveOrderToLocalStorage = (order: Order) => {
    const existingOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    const updatedOrders = [...existingOrders, order];
    localStorage.setItem('orders', JSON.stringify(updatedOrders));
  };

  const generateOrderId = () => {
    return 'ORD-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substr(2, 5).toUpperCase();
  };

  const calculateEstimatedDelivery = (priority: string) => {
    const now = new Date();
    const deliveryDate = new Date(now);
    
    switch (priority) {
      case 'urgent':
        deliveryDate.setHours(now.getHours() + 2);
        break;
      case 'standard':
        deliveryDate.setDate(now.getDate() + 1);
        break;
      case 'economy':
        deliveryDate.setDate(now.getDate() + 3);
        break;
      default:
        deliveryDate.setDate(now.getDate() + 1);
    }
    
    return deliveryDate.toISOString();
  };

  const handleCreateOrder = () => {
    // Validate required fields
    const requiredFields = ['customerName', 'phoneNumber', 'email', 'pickupAddress', 'deliveryAddress', 'packageType', 'priority'];
    const missingFields = requiredFields.filter(field => !formData[field as keyof typeof formData]);
    
    if (missingFields.length > 0) {
      alert(`Please fill in all required fields: ${missingFields.join(', ')}`);
      return;
    }

    // Create new order
    const newOrder: Order = {
      id: generateOrderId(),
      ...formData,
      status: 'Pending',
      createdAt: new Date().toISOString(),
      estimatedDelivery: calculateEstimatedDelivery(formData.priority)
    };

    // Save to local storage
    saveOrderToLocalStorage(newOrder);

    // Show confirmation message
    setShowConfirmation(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setShowConfirmation(false);
      setFormData({
        customerName: '',
        phoneNumber: '',
        email: '',
        pickupAddress: '',
        deliveryAddress: '',
        packageType: '',
        priority: '',
        specialInstructions: ''
      });
      setCurrentStep(1);
    }, 3000);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Customer Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="customerName" className="block text-sm font-medium text-gray-700 mb-1">
                    Customer Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="customerName"
                    value={formData.customerName}
                    onChange={(e) => handleInputChange('customerName', e.target.value)}
                    placeholder="Enter customer name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                    placeholder="Enter phone number"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div className="md:col-span-2">
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="Enter email address"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Pickup & Delivery Addresses</h3>
              <div className="space-y-6">
                <div>
                  <label htmlFor="pickupAddress" className="block text-sm font-medium text-gray-700 mb-1">
                    Pickup Address <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="pickupAddress"
                    rows={3}
                    value={formData.pickupAddress}
                    onChange={(e) => handleInputChange('pickupAddress', e.target.value)}
                    placeholder="Enter pickup address"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  ></textarea>
                </div>
                <div>
                  <label htmlFor="deliveryAddress" className="block text-sm font-medium text-gray-700 mb-1">
                    Delivery Address <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="deliveryAddress"
                    rows={3}
                    value={formData.deliveryAddress}
                    onChange={(e) => handleInputChange('deliveryAddress', e.target.value)}
                    placeholder="Enter delivery address"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  ></textarea>
                </div>
              </div>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Package Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="packageType" className="block text-sm font-medium text-gray-700 mb-1">
                    Package Type <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="packageType"
                    value={formData.packageType}
                    onChange={(e) => handleInputChange('packageType', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Select package type</option>
                    <option value="small">Small Package</option>
                    <option value="medium">Medium Package</option>
                    <option value="large">Large Package</option>
                    <option value="document">Document</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="priority" className="block text-sm font-medium text-gray-700 mb-1">
                    Priority <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="priority"
                    value={formData.priority}
                    onChange={(e) => handleInputChange('priority', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Select priority</option>
                    <option value="standard">Standard</option>
                    <option value="express">Express</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>
              </div>
              <div className="mt-6">
                <label htmlFor="specialInstructions" className="block text-sm font-medium text-gray-700 mb-1">
                  Special Instructions
                </label>
                <textarea
                  id="specialInstructions"
                  rows={3}
                  value={formData.specialInstructions}
                  onChange={(e) => handleInputChange('specialInstructions', e.target.value)}
                  placeholder="Any special delivery instructions..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                ></textarea>
              </div>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Review Order Details</h3>
              <div className="bg-gray-50 rounded-lg p-4 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <span className="text-sm font-medium text-gray-600">Customer:</span>
                    <p className="text-gray-900">{formData.customerName || 'Not specified'}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-600">Phone:</span>
                    <p className="text-gray-900">{formData.phoneNumber || 'Not specified'}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-600">Email:</span>
                    <p className="text-gray-900">{formData.email || 'Not specified'}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-600">Package Type:</span>
                    <p className="text-gray-900">{formData.packageType || 'Not specified'}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-600">Priority:</span>
                    <p className="text-gray-900">{formData.priority || 'Not specified'}</p>
                  </div>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-600">Pickup Address:</span>
                  <p className="text-gray-900">{formData.pickupAddress || 'Not specified'}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-600">Delivery Address:</span>
                  <p className="text-gray-900">{formData.deliveryAddress || 'Not specified'}</p>
                </div>
                {formData.specialInstructions && (
                  <div>
                    <span className="text-sm font-medium text-gray-600">Special Instructions:</span>
                    <p className="text-gray-900">{formData.specialInstructions}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <SidebarToggle />

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top header */}
        <header className="bg-white shadow-sm z-10">
          <div className="px-4 py-3 flex items-center justify-between">
            <div className="flex-1 flex justify-between items-center">
              <div className="flex items-center space-x-4">
                <h1 className="text-xl font-semibold text-gray-900">Create Order</h1>
                
                {/* Breadcrumb Navigation - Hidden on mobile */}
                <nav className="hidden md:flex" aria-label="Breadcrumb">
                  <ol className="flex items-center space-x-2">
                    <li>
                      <button 
                        onClick={() => console.log('Navigate to Orders')}
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded"
                        aria-label="Navigate to Orders page"
                      >
                        Orders
                      </button>
                    </li>
                    <li aria-hidden="true">
                      <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                    </li>
                    <li>
                      <span className="text-gray-500 text-sm font-medium">Create New</span>
                    </li>
                    <li aria-hidden="true">
                      <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                    </li>
                    <li>
                      <span className="text-gray-900 text-sm font-medium">{steps[currentStep - 1]?.name}</span>
                    </li>
                  </ol>
                </nav>
              </div>
              
              {/* Right side header elements */}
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

        {/* Main content area */}
        <main className="flex-1 overflow-y-auto bg-blue-50/30">
          {/* Confirmation Message */}
          {showConfirmation && (
            <div className="fixed top-4 right-4 z-50 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg shadow-lg max-w-sm">
              <div className="flex items-center">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="font-medium">Order Created Successfully!</span>
              </div>
            </div>
          )}

          <div className="max-w-6xl mx-auto p-6">
            <div className="flex gap-6">
              {/* Quick Actions Sidebar - Hidden on mobile, shown as dropdown on tablet */}
               <div className="hidden lg:block w-64 flex-shrink-0">
                 <div className="bg-white rounded-xl shadow-md p-4 mb-6">
                   <h3 className="text-sm font-semibold text-gray-900 mb-3">Quick Actions</h3>
                   <div className="space-y-2">
                     {quickActions.map((action, index) => (
                       <button
                         key={index}
                         onClick={action.action}
                         className="w-full flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
                         aria-label={`Quick action: ${action.name}`}
                       >
                         <div className="w-5 h-5 mr-3 flex items-center justify-center" aria-hidden="true">
                           {action.icon === 'clock' && (
                             <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                             </svg>
                           )}
                           {action.icon === 'template' && (
                             <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                             </svg>
                           )}
                           {action.icon === 'upload' && (
                             <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                             </svg>
                           )}
                           {action.icon === 'book' && (
                             <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                             </svg>
                           )}
                         </div>
                         {action.name}
                       </button>
                     ))}
                   </div>
                 </div>

                 {/* Order Summary - Hidden on mobile */}
                 <div className="bg-white rounded-xl shadow-md p-4">
                   <h3 className="text-sm font-semibold text-gray-900 mb-3">Order Summary</h3>
                   <div className="space-y-2 text-sm">
                     <div className="flex justify-between">
                       <span className="text-gray-600">Customer:</span>
                       <span className="text-gray-900 truncate ml-2" title={formData.customerName || 'Not specified'}>
                         {formData.customerName || '-'}
                       </span>
                     </div>
                     <div className="flex justify-between">
                       <span className="text-gray-600">Package:</span>
                       <span className="text-gray-900 truncate ml-2" title={formData.packageType || 'Not specified'}>
                         {formData.packageType || '-'}
                       </span>
                     </div>
                     <div className="flex justify-between">
                       <span className="text-gray-600">Priority:</span>
                       <span className="text-gray-900 truncate ml-2" title={formData.priority || 'Not specified'}>
                         {formData.priority || '-'}
                       </span>
                     </div>
                   </div>
                 </div>
               </div>

              {/* Main Form Area */}
              <div className="flex-1">
                {/* Progress Indicator */}
                <div className="bg-white rounded-xl shadow-md p-6 mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold text-gray-900">Order Creation Progress</h2>
                    <span className="text-sm text-gray-500">Step {currentStep} of {steps.length}</span>
                  </div>
                  
                  {/* Step Indicators - Responsive design */}
                   <div className="flex items-center justify-between overflow-x-auto pb-2">
                     {steps.map((step, index) => (
                       <div key={step.id} className="flex items-center min-w-0 flex-shrink-0">
                         <button
                           onClick={() => goToStep(step.id)}
                           className={`flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                             currentStep === step.id
                               ? 'bg-blue-600 border-blue-600 text-white focus:ring-blue-500'
                               : currentStep > step.id
                               ? 'bg-green-600 border-green-600 text-white focus:ring-green-500'
                               : 'bg-white border-gray-300 text-gray-500 hover:border-blue-300 focus:ring-blue-500'
                           }`}
                           aria-label={`Go to step ${step.id}: ${step.name}`}
                           aria-current={currentStep === step.id ? 'step' : undefined}
                         >
                           {currentStep > step.id ? (
                             <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                             </svg>
                           ) : (
                             <span className="text-xs sm:text-sm font-medium">{step.id}</span>
                           )}
                         </button>
                         
                         <div className="ml-2 sm:ml-3 flex-1 min-w-0">
                           <p className={`text-xs sm:text-sm font-medium truncate ${
                             currentStep === step.id ? 'text-blue-600' : 'text-gray-900'
                           }`}>
                             {step.name}
                           </p>
                           <p className="text-xs text-gray-500 truncate hidden sm:block">{step.description}</p>
                         </div>
                         
                         {index < steps.length - 1 && (
                           <div className={`flex-1 h-0.5 mx-2 sm:mx-4 min-w-[20px] ${
                             currentStep > step.id ? 'bg-green-600' : 'bg-gray-300'
                           }`} aria-hidden="true" />
                         )}
                       </div>
                     ))}
                   </div>
                </div>

                {/* Form Content */}
                <div className="bg-white rounded-xl shadow-md p-6">
                  {renderStepContent()}
                  
                  {/* Navigation Buttons */}
                  <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
                    <button
                      onClick={prevStep}
                      disabled={currentStep === 1}
                      className={`px-4 py-2 border rounded-md shadow-sm text-sm font-medium transition-colors ${
                        currentStep === 1
                          ? 'border-gray-300 text-gray-400 cursor-not-allowed'
                          : 'border-gray-300 text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500'
                      }`}
                    >
                      Previous
                    </button>
                    
                    <div className="flex space-x-3">
                      <button
                        type="button"
                        className="px-4 py-2 border border-blue-300 text-blue-700 rounded-md shadow-sm hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium"
                      >
                        Save as Draft
                      </button>
                      
                      {currentStep === steps.length ? (
                        <button
                          type="button"
                          onClick={handleCreateOrder}
                          className="px-6 py-2 bg-green-600 text-white rounded-md shadow-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm font-medium"
                        >
                          Create Order
                        </button>
                      ) : (
                        <button
                          onClick={nextStep}
                          className="px-4 py-2 bg-blue-600 text-white rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium"
                        >
                          Next
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default CreateOrder;