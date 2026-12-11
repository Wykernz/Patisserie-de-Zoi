import { LogOut, Menu } from 'lucide-react';
import { useAuth } from '../../app/providers.jsx';
import { Button } from '../ui/Button.jsx';

export function Header({ title, onMenuClick }) {
  const { user, logout } = useAuth();
  const initials = user?.name
    ? user.name
        .split(' ')
        .map((part) => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'PZ';

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-cream-200 bg-[#FFFDF9]/85 px-4 backdrop-blur-md lg:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-xl p-2 text-espresso-700 transition-colors hover:bg-cream-100 lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <h1 className="font-display text-2xl font-bold tracking-tight text-espresso-900">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-3">
        {user && (
          <div className="hidden items-center gap-2.5 rounded-full border border-cream-200 bg-cream-50/80 py-1 pl-1.5 pr-3 sm:flex">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-bakery-600 text-xs font-bold text-white">
              {initials}
            </span>
            <span className="text-xs font-medium text-espresso-700">
              {user.name}
            </span>
          </div>
        )}
        <Button variant="outline" size="sm" onClick={logout}>
          <LogOut className="h-3.5 w-3.5" />
          <span>Logout</span>
        </Button>
      </div>
    </header>
  );
}
