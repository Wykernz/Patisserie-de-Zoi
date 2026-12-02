import { LogOut, Menu } from 'lucide-react';
import { useAuth } from '../../app/providers.jsx';
import { Button } from '../ui/Button.jsx';

export function Header({ title, onMenuClick }) {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-stone-200 bg-white px-4 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-lg p-2 text-stone-600 hover:bg-stone-100 lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <h1 className="text-lg font-semibold text-stone-900">{title}</h1>
      </div>

      <div className="flex items-center gap-3">
        {user && (
          <span className="hidden text-sm text-stone-600 sm:inline">
            Signed in as <strong>{user.name}</strong>
          </span>
        )}
        <Button variant="outline" size="sm" onClick={logout}>
          <LogOut className="h-4 w-4" />
          <span>Logout</span>
        </Button>
      </div>
    </header>
  );
}