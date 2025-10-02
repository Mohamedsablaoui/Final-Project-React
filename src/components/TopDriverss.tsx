import { DriverItem } from "./DriverItems"
export function TopDrivers() {
  return (
    <div className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition-shadow duration-300">
      <h2 className="text-lg font-semibold text-blue-800 mb-3">Top Performing Drivers</h2>
      <p className="text-sm text-blue-600 mb-4">Drivers with most successful deliveries</p>
      
      <div className="space-y-3">
        <DriverItem 
          name="Ahmed Ben Salem" 
          deliveries={52} 
        />
        <DriverItem 
          name="Aymen Trabelsi" 
          deliveries={48} 
        />
        <DriverItem 
          name="Mohamed Khelifi" 
          deliveries={43} 
        />
      </div>
    </div>
  );
}
export default TopDrivers;