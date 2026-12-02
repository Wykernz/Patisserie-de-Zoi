import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button.jsx';
import { ROUTES } from '../constants/routes.js';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
      <p className="text-5xl font-bold text-bakery-600">404</p>
      <h1 className="mt-2 text-xl font-semibold text-stone-900">Page Not Found</h1>
      <p className="mt-1 text-sm text-stone-500">
        The page you are looking for does not exist.
      </p>
      <Link to={ROUTES.DASHBOARD} className="mt-5">
        <Button>Back to Dashboard</Button>
      </Link>
    </div>
  );
}