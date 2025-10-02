import SidebarToggle from '../components/SideBarToggle';
export function AboutUs(){
  return (
    <div className="flex h-screen bg-gray-100">
      <SidebarToggle />
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-sm z-10">
          <div className="px-4 py-3 flex items-center justify-between">
            <h1 className="text-xl font-semibold text-gray-900">About Us</h1>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto bg-blue-50/30">
          <div className="p-6 space-y-6">
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-semibold text-blue-800 mb-3">About SmartX Delivery</h2>
              <p className="text-gray-600 mb-4">Learn more about our mission and values.</p>
              
              <div className="prose max-w-none">
                <p className="mb-4">
                  SmartX Delivery is dedicated to revolutionizing the logistics industry with cutting-edge
                  technology and unparalleled service. Our platform empowers businesses to manage
                  their deliveries efficiently, providing real-time tracking, optimized routes, and
                  seamless communication between customers and drivers.
                </p>
                
                <p className="mb-4">
                  Founded in 2023, our mission is to make delivery simple, fast, and reliable for
                  everyone. We believe in leveraging innovation to solve complex logistical challenges
                  and contribute to a more connected world.
                </p>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-semibold text-blue-800 mb-4">Our Values</h2>
              
              <ul className="space-y-4">
                <li className="flex">
                  <div className="flex-shrink-0 h-6 w-6 text-blue-600 mr-3">
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">Customer Focus</h3>
                    <p className="mt-1 text-gray-600">Prioritizing the needs and satisfaction of our users.</p>
                  </div>
                </li>
                
                <li className="flex">
                  <div className="flex-shrink-0 h-6 w-6 text-blue-600 mr-3">
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">Innovation</h3>
                    <p className="mt-1 text-gray-600">Continuously improving and developing new solutions.</p>
                  </div>
                </li>
                
                <li className="flex">
                  <div className="flex-shrink-0 h-6 w-6 text-blue-600 mr-3">
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">Reliability</h3>
                    <p className="mt-1 text-gray-600">Ensuring consistent and dependable service.</p>
                  </div>
                </li>
                
                <li className="flex">
                  <div className="flex-shrink-0 h-6 w-6 text-blue-600 mr-3">
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">Efficiency</h3>
                    <p className="mt-1 text-gray-600">Optimizing processes for speed and cost-effectiveness.</p>
                  </div>
                </li>
                
                <li className="flex">
                  <div className="flex-shrink-0 h-6 w-6 text-blue-600 mr-3">
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">Transparency</h3>
                    <p className="mt-1 text-gray-600">Providing clear and honest communication.</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-semibold text-blue-800 mb-3">Contact Us</h2>
              <p className="text-gray-600 mb-4">Get in touch with our team.</p>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 text-blue-600 mr-3">
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">Phone</h3>
                    <p className="mt-1 text-gray-600">+216 20 107 202</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 text-blue-600 mr-3">
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">Email</h3>
                    <p className="mt-1 text-gray-600">support@SmartXDelivery.com</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 text-blue-600 mr-3">
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">Address</h3>
                    <p className="mt-1 text-gray-600">Tunisia, Ben Arous, El Mourouj 6</p>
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

export default AboutUs;