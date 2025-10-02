import { HiTruck } from "react-icons/hi";
type DriverItemProps = {
name: string;
deliveries: number;
};

export function DriverItem({ name, deliveries }: DriverItemProps) {
  return (
    <div className="flex items-center p-4 border border-blue-100 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 bg-white">
      <div className="p-2 bg-blue-100 rounded-lg mr-3">
        <HiTruck className="text-blue-600" size={20} />
      </div>
      <div className="flex-1">
        <p className="font-medium text-blue-800">{name}</p>
        <p className="text-sm text-blue-500">{deliveries} deliveries this week</p>
      </div>
    </div>
  );
};
export default DriverItem;