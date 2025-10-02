import { Link } from 'react-router-dom';
import { type ReactNode } from 'react';

type NavItemProps = {
  icon: ReactNode;
  label: string;
  active?: boolean;
  collapsed: boolean;
  to: string;
};

export function NavItem ({ icon, label, active = false, collapsed, to }: NavItemProps) {
  return (
    <li>
      <Link
        to={to}
        className={`flex items-center p-3 ${
          collapsed ? 'justify-center' : 'space-x-3'
        } rounded-md ${
          active ? 'bg-blue-600 text-white shadow-md' : 'hover:bg-blue-200 text-blue-800'
        } transition-all duration-300 transform hover:translate-x-1`}
      >
        <span className={active ? "text-white" : "text-blue-700"}>{icon}</span>
        {!collapsed && <span className="font-medium">{label}</span>}
      </Link>
    </li>
  );
};
export default NavItem;