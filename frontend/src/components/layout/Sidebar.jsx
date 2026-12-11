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
  {
    to: ROUTES.DASHBOARD,
    label: 'Dashboard',
    icon: LayoutDashboard,
    end: true,
  },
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
        <button
          type="button"
          className="fixed inset-0 z-30 animate-fade-in cursor-default bg-espresso-900/40 backdrop-blur-xs lg:hidden"
          onClick={onClose}
          aria-label="Close navigation menu"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-cream-200 bg-[#FFFDF9] transition-transform duration-300 ease-out lg:static lg:translate-x-0 ${
          isOpen ? 'translate-x-0 shadow-elevated' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center gap-3 border-b border-cream-200 px-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-bakery-600 text-white shadow-bakery transition-transform duration-300 hover:scale-105">
            <CakeSlice className="h-5 w-5" />
          </div>
          <div>
            <p className="font-display text-lg font-bold leading-tight tracking-tight text-espresso-900">
              Patisserie de Zoi
            </p>
            <p className="text-[11px] font-medium uppercase tracking-wider text-bakery-600">
              Atelier Admin
            </p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 p-3" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={onClose}
                className={({ isActive }) =>
                  `group relative flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-bakery-100/90 text-bakery-800 shadow-soft'
                      : 'text-espresso-600 hover:translate-x-0.5 hover:bg-cream-100 hover:text-espresso-900'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <span
                        className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-bakery-600"
                        aria-hidden="true"
                      />
                    )}
                    <Icon
                      className={`h-4 w-4 transition-transform duration-200 group-hover:scale-110 ${
                        isActive ? 'text-bakery-700' : 'text-espresso-600/80'
                      }`}
                    />
                    <span>{item.label}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-cream-200 p-4">
          <div className="rounded-xl bg-cream-100/70 px-3.5 py-2.5 text-xs text-espresso-600">
            <p className="font-semibold text-espresso-800">
              Artisanal Bakery Ledger
            </p>
            <p className="mt-0.5 text-[11px] text-espresso-600/80">
              Crafted for daily bake &amp; margin clarity
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
