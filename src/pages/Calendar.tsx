import SidebarToggle from '../components/SideBarToggle';

export function Calendar(){
  return (
    <div className="flex h-screen bg-gray-100">
      <SidebarToggle />
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-sm z-10">
          <div className="px-4 py-3 flex items-center justify-between">
            <div className="flex-1 flex justify-between items-center">
              <h1 className="text-xl font-semibold text-gray-900">Calendar</h1>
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
          <div className="p-6">
            <div className="bg-white rounded-xl shadow-md p-5">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-lg font-semibold text-blue-800">June 2023</h2>
                </div>
                <div className="flex space-x-2">
                  <button className="p-1 rounded-md hover:bg-gray-100">
                    <svg className="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button className="px-3 py-1 text-sm bg-blue-600 text-white rounded-md">Today</button>
                  <button className="p-1 rounded-md hover:bg-gray-100">
                    <svg className="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="border rounded-lg overflow-hidden">
                <div className="grid grid-cols-7 bg-gray-50 border-b">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, i) => (
                    <div key={i} className="py-2 text-center text-sm font-medium text-gray-500">
                      {day}
                    </div>
                  ))}
                </div>
                
                {/* Calendar Days */}
                <div className="grid grid-cols-7 grid-rows-5">
                  {/* Week 1 */}
                  <div className="min-h-[100px] p-1 border-r border-b text-gray-400">28</div>
                  <div className="min-h-[100px] p-1 border-r border-b text-gray-400">29</div>
                  <div className="min-h-[100px] p-1 border-r border-b text-gray-400">30</div>
                  <div className="min-h-[100px] p-1 border-r border-b text-gray-400">31</div>
                  <div className="min-h-[100px] p-1 border-r border-b">
                    <div className="font-medium">1</div>
                    <div className="mt-1 text-xs p-1 bg-blue-100 text-blue-800 rounded">3 Deliveries</div>
                  </div>
                  <div className="min-h-[100px] p-1 border-r border-b">
                    <div className="font-medium">2</div>
                  </div>
                  <div className="min-h-[100px] p-1 border-b">
                    <div className="font-medium">3</div>
                  </div>
                  
                  {/* Week 2 */}
                  <div className="min-h-[100px] p-1 border-r border-b">
                    <div className="font-medium">4</div>
                  </div>
                  <div className="min-h-[100px] p-1 border-r border-b">
                    <div className="font-medium">5</div>
                    <div className="mt-1 text-xs p-1 bg-green-100 text-green-800 rounded">2 Deliveries</div>
                  </div>
                  <div className="min-h-[100px] p-1 border-r border-b">
                    <div className="font-medium">6</div>
                  </div>
                  <div className="min-h-[100px] p-1 border-r border-b">
                    <div className="font-medium">7</div>
                    <div className="mt-1 text-xs p-1 bg-yellow-100 text-yellow-800 rounded">1 Delivery</div>
                  </div>
                  <div className="min-h-[100px] p-1 border-r border-b">
                    <div className="font-medium">8</div>
                  </div>
                  <div className="min-h-[100px] p-1 border-r border-b">
                    <div className="font-medium">9</div>
                  </div>
                  <div className="min-h-[100px] p-1 border-b">
                    <div className="font-medium">10</div>
                  </div>
                  
                  {/* Week 3 */}
                  <div className="min-h-[100px] p-1 border-r border-b">
                    <div className="font-medium">11</div>
                  </div>
                  <div className="min-h-[100px] p-1 border-r border-b">
                    <div className="font-medium">12</div>
                  </div>
                  <div className="min-h-[100px] p-1 border-r border-b">
                    <div className="font-medium">13</div>
                    <div className="mt-1 text-xs p-1 bg-blue-100 text-blue-800 rounded">5 Deliveries</div>
                  </div>
                  <div className="min-h-[100px] p-1 border-r border-b">
                    <div className="font-medium">14</div>
                  </div>
                  <div className="min-h-[100px] p-1 border-r border-b bg-blue-50">
                    <div className="font-medium">15</div>
                    <div className="mt-1 text-xs p-1 bg-purple-100 text-purple-800 rounded">4 Deliveries</div>
                  </div>
                  <div className="min-h-[100px] p-1 border-r border-b">
                    <div className="font-medium">16</div>
                  </div>
                  <div className="min-h-[100px] p-1 border-b">
                    <div className="font-medium">17</div>
                  </div>
                  
                  {/* Week 4 */}
                  <div className="min-h-[100px] p-1 border-r border-b">
                    <div className="font-medium">18</div>
                  </div>
                  <div className="min-h-[100px] p-1 border-r border-b">
                    <div className="font-medium">19</div>
                    <div className="mt-1 text-xs p-1 bg-green-100 text-green-800 rounded">2 Deliveries</div>
                  </div>
                  <div className="min-h-[100px] p-1 border-r border-b">
                    <div className="font-medium">20</div>
                  </div>
                  <div className="min-h-[100px] p-1 border-r border-b">
                    <div className="font-medium">21</div>
                  </div>
                  <div className="min-h-[100px] p-1 border-r border-b">
                    <div className="font-medium">22</div>
                    <div className="mt-1 text-xs p-1 bg-blue-100 text-blue-800 rounded">3 Deliveries</div>
                  </div>
                  <div className="min-h-[100px] p-1 border-r border-b">
                    <div className="font-medium">23</div>
                  </div>
                  <div className="min-h-[100px] p-1 border-b">
                    <div className="font-medium">24</div>
                  </div>
                  
                  {/* Week 5 */}
                  <div className="min-h-[100px] p-1 border-r">
                    <div className="font-medium">25</div>
                  </div>
                  <div className="min-h-[100px] p-1 border-r">
                    <div className="font-medium">26</div>
                  </div>
                  <div className="min-h-[100px] p-1 border-r">
                    <div className="font-medium">27</div>
                    <div className="mt-1 text-xs p-1 bg-yellow-100 text-yellow-800 rounded">1 Delivery</div>
                  </div>
                  <div className="min-h-[100px] p-1 border-r">
                    <div className="font-medium">28</div>
                  </div>
                  <div className="min-h-[100px] p-1 border-r">
                    <div className="font-medium">29</div>
                  </div>
                  <div className="min-h-[100px] p-1 border-r">
                    <div className="font-medium">30</div>
                    <div className="mt-1 text-xs p-1 bg-blue-100 text-blue-800 rounded">2 Deliveries</div>
                  </div>
                  <div className="min-h-[100px] p-1 text-gray-400">1</div>
                </div>
              </div>
              
              {/* Upcoming Deliveries */}
              <div className="mt-6">
                <h3 className="text-md font-semibold text-blue-800 mb-3">Upcoming Deliveries</h3>
                <div className="space-y-3">
                  <div className="flex items-center p-3 border border-gray-200 rounded-lg">
                    <div className="flex-shrink-0 h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                      <svg className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <h4 className="font-medium">DEL004 - Emily White</h4>
                        <span className="text-sm text-gray-500">Today, 1:00 PM</span>
                      </div>
                      <p className="text-sm text-gray-600">321 River Rd, Bronx, NY</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center p-3 border border-gray-200 rounded-lg">
                    <div className="flex-shrink-0 h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                      <svg className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <h4 className="font-medium">DEL005 - Michael Green</h4>
                        <span className="text-sm text-gray-500">Tomorrow, 10:30 AM</span>
                      </div>
                      <p className="text-sm text-gray-600">987 Hill St, Staten Island, NY</p>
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

export default Calendar;