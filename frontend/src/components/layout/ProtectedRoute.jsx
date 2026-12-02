import { Navigate } from 'react-router-dom';
import { useAuth } from '../../app/providers.jsx';
import { ROUTES } from '../../constants/routes.js';
import { Spinner } from '../ui/Spinner.jsx';

export function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner label="Checking session..." />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  return children;
}