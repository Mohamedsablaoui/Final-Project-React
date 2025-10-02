import { type ReactNode } from 'react';

type StatCardProps = {
  title: string;
  value: string;
  icon: ReactNode;
  subtitle?: string;
  change?: string;
  changePositive?: boolean;
};

export function StatCard({ title, value, icon, subtitle, change, changePositive }: StatCardProps) {
  return (
    <div className="bg-white p-5 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
      <div className="flex justify-between">
        <div>
          <p className="text-sm text-blue-600 font-medium">{title}</p>
          <p className="text-2xl font-bold mt-2 text-blue-900">{value}</p>
          {subtitle && <p className="text-xs text-blue-500 mt-1">{subtitle}</p>}
          {change && (
            <p className={`text-xs mt-1 font-medium ${changePositive ? 'text-green-600' : 'text-red-600'}`}>
              {change}
            </p>
          )}
        </div>
        <div className="p-3 bg-white rounded-full ">
          {icon}
        </div>
      </div>
    </div>
  );
};