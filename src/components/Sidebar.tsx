import { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import NavItem from './SideBarItems';
import { HiHome, HiTruck, HiShoppingBag, HiCalendar, HiUserGroup, HiCog, HiInformationCircle, HiMenuAlt2, HiX, HiPlus, HiChevronDown, HiChevronRight } from 'react-icons/hi';

type SidebarProps = {
  isMobile?: boolean;
};

export function Sidebar({ isMobile = false }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(isMobile);
  const [orderNavExpanded, setOrderNavExpanded] = useState(false);
  const location = useLocation();
  const currentPath = location.pathname;
  const isOnCreateOrderPage = currentPath === '/create-order';
  const [currentStep] = useState(1);
  const completedSteps: number[] = [];
  useEffect(() => {
    if (isOnCreateOrderPage) {
      setOrderNavExpanded(true);
    }
  }, [isOnCreateOrderPage]);

  const toggleSidebar = () => {
    setCollapsed(!collapsed);
  };

  const toggleOrderNav = () => {
    setOrderNavExpanded(!orderNavExpanded);
  };
  const getStepIndicatorStyle = (stepNumber: number) => {
    if (completedSteps.includes(stepNumber)) {
      return 'bg-green-500'; 
    } else if (currentStep === stepNumber) {
      return 'bg-blue-500'; 
    } else {
      return 'bg-gray-300'; 
    }
  };
  useEffect(() => {
    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
      sidebar.classList.add('sidebar-transition');
      setTimeout(() => {
        sidebar.classList.remove('sidebar-transition');
      }, 500);
    }
  }, [collapsed]);

  return (
    <div 
      id="sidebar"
      className={`bg-blue-50 text-blue-900 h-screen transition-all duration-500 ease-in-out ${collapsed ? 'w-16' : 'w-64'} flex flex-col shadow-lg`}
    >
      <div className="flex items-center justify-between p-4 border-b border-blue-200 bg-blue-100">
        {!collapsed && (
          <div className="flex items-center">
            <span className="font-bold text-xl text-blue-800">SmartX Delivery</span>
          </div>
        )}
        <button 
          onClick={toggleSidebar} 
          className="p-2 rounded-full hover:bg-blue-200 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-300"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <HiMenuAlt2 size={20} className="text-blue-700" /> : <HiX size={20} className="text-blue-700" />}
        </button>
      </div>

      <div className="flex-1 py-4">
        <nav>
          <ul className="space-y-2 px-2">
            <NavItem 
              icon={<HiHome size={20} />} 
              label="Dashboard" 
              active={currentPath === '/' || currentPath === '/dashboard'} 
              collapsed={collapsed} 
              to="/dashboard" 
            />
            <NavItem 
              icon={<HiTruck size={20} />} 
              label="Tracking" 
              active={currentPath === '/tracking'} 
              collapsed={collapsed} 
              to="/tracking" 
            />
            <NavItem 
              icon={<HiShoppingBag size={20} />} 
              label="Orders" 
              active={currentPath === '/orders'} 
              collapsed={collapsed} 
              to="/orders" 
            />
            <li className="relative">
              <div className="flex items-center">
                <Link
                  to="/create-order"
                  className={`flex items-center p-3 ${
                    collapsed ? 'justify-center' : 'space-x-3'
                  } rounded-md ${
                    isOnCreateOrderPage ? 'bg-blue-600 text-white shadow-md' : 'hover:bg-blue-200 text-blue-800'
                  } transition-all duration-300 transform hover:translate-x-1 flex-1`}
                >
                  <span className={isOnCreateOrderPage ? "text-white" : "text-blue-700"}>
                    <HiPlus size={20} />
                  </span>
                  {!collapsed && <span className="font-medium">Create Order</span>}
                </Link>
                {!collapsed && (
                  <button
                    onClick={toggleOrderNav}
                    className="ml-2 p-1 rounded hover:bg-blue-200 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-300"
                    aria-label={orderNavExpanded ? "Collapse order steps" : "Expand order steps"}
                  >
                    {orderNavExpanded ? 
                      <HiChevronDown size={16} className="text-blue-600" /> : 
                      <HiChevronRight size={16} className="text-blue-600" />
                    }
                  </button>
                )}
              </div>
              {!collapsed && orderNavExpanded && (
                <div className="ml-6 mt-2 space-y-1 border-l-2 border-blue-200 pl-4 max-h-48 overflow-y-auto">
                  <div className={`text-xs py-1 px-2 rounded transition-colors cursor-pointer ${
                    isOnCreateOrderPage && currentStep === 1 ? 'text-blue-700 bg-blue-100' : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                  }`}>
                    <div className="flex items-center space-x-2">
                      <div className={`w-2 h-2 rounded-full transition-colors ${getStepIndicatorStyle(1)}`}></div>
                      <span className="truncate">Customer Info</span>
                    </div>
                  </div>
                  <div className={`text-xs py-1 px-2 rounded transition-colors cursor-pointer ${
                    isOnCreateOrderPage && currentStep === 2 ? 'text-blue-700 bg-blue-100' : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                  }`}>
                    <div className="flex items-center space-x-2">
                      <div className={`w-2 h-2 rounded-full transition-colors ${getStepIndicatorStyle(2)}`}></div>
                      <span className="truncate">Addresses</span>
                    </div>
                  </div>
                  <div className={`text-xs py-1 px-2 rounded transition-colors cursor-pointer ${
                    isOnCreateOrderPage && currentStep === 3 ? 'text-blue-700 bg-blue-100' : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                  }`}>
                    <div className="flex items-center space-x-2">
                      <div className={`w-2 h-2 rounded-full transition-colors ${getStepIndicatorStyle(3)}`}></div>
                      <span className="truncate">Package Details</span>
                    </div>
                  </div>
                  <div className={`text-xs py-1 px-2 rounded transition-colors cursor-pointer ${
                    isOnCreateOrderPage && currentStep === 4 ? 'text-blue-700 bg-blue-100' : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                  }`}>
                    <div className="flex items-center space-x-2">
                      <div className={`w-2 h-2 rounded-full transition-colors ${getStepIndicatorStyle(4)}`}></div>
                      <span className="truncate">Review & Submit</span>
                    </div>
                  </div>
                </div>
              )}
            </li>
            <NavItem 
              icon={<HiUserGroup size={20} />} 
              label="Deliveries" 
              active={currentPath === '/deliveries'} 
              collapsed={collapsed} 
              to="/deliveries" 
            />
            <NavItem 
              icon={<HiCalendar size={20} />} 
              label="Calendar" 
              active={currentPath === '/calendar'} 
              collapsed={collapsed} 
              to="/calendar" 
            />
            <NavItem 
              icon={<HiInformationCircle size={20} />} 
              label="About Us" 
              active={currentPath === '/about-us'} 
              collapsed={collapsed} 
              to="/about-us" 
            />
          </ul>
        </nav>
      </div>

      <div className="p-4 border-t border-blue-200">
        <NavItem 
          icon={<HiCog size={20} />} 
          label="Settings" 
          active={currentPath === '/settings'} 
          collapsed={collapsed} 
          to="/settings" 
        />
      </div>
    </div>
  );
};

export default Sidebar;