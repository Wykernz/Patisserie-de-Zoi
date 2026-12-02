import {
  CakeSlice,
  ClipboardList,
  LayoutDashboard,
  Package,
  Receipt,
  Users,
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { ROUTES } from '../../constants/routes.js';

const NAV_ITEMS = [
  { to: ROUTES.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: ROUTES.ORDERS, label: 'Orders', icon: ClipboardList },
  { to: ROUTES.PRODUCTS, label: 'Products & Menu', icon: CakeSlice },
  { to: ROUTES.INVENTORY, label: 'Inventory', icon: Package },
  { to: ROUTES.EXPENSES, label: 'Expenses', icon: Receipt },
  { to: ROUTES.CUSTOMERS, label: 'Customers', icon: Users },
];

export function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-stone-200 bg-white transition-transform lg:static lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center gap-3 border-b border-stone-200 px-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-bakery-600 text-white">
            <CakeSlice className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-stone-900">Patisserie de Zoi</p>
            <p className="text-xs text-stone-500">Bakery Admin</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-bakery-100 text-bakery-700'
                      : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </aside>
    </>
  );
}