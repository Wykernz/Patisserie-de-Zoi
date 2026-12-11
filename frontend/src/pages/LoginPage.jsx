import { CakeSlice, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../app/providers.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Input } from '../components/ui/Input.jsx';
import { useToast } from '../components/ui/Toast.jsx';
import { ROUTES } from '../constants/routes.js';
import { apiClient } from '../lib/axios.js';

export default function LoginPage() {
  const { isAuthenticated, saveSession } = useAuth();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('zoie@patisseriedezoi.local');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (isAuthenticated) {
    return <Navigate to={ROUTES.DASHBOARD} replace />;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const endpoint = mode === 'login' ? '/auth/login' : '/auth/register';
      const payload =
        mode === 'login' ? { email, password } : { name, email, password };

      const res = await apiClient.post(endpoint, payload);
      saveSession(res.data.token, res.data.user);
      showToast(`Welcome back, ${res.data.user.name}!`);
      navigate(ROUTES.DASHBOARD, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-cream-50 p-4">
      {/* Ambient warm bakery glow */}
      <div
        className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-bakery-200/45 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-amber-200/35 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative w-full max-w-md animate-scale-in rounded-3xl border border-cream-200 bg-[#FFFDF9]/95 p-8 shadow-elevated backdrop-blur-md">
        <div className="mb-7 flex flex-col items-center text-center">
          <div className="flex h-14 w-14 animate-float items-center justify-center rounded-2xl bg-bakery-600 text-white shadow-bakery">
            <CakeSlice className="h-7 w-7" />
          </div>
          <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-bakery-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-bakery-700 ring-1 ring-inset ring-bakery-200">
            <Sparkles className="h-3 w-3" />
            Atelier Management
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-espresso-900">
            Patisserie de Zoi
          </h1>
          <p className="mt-1 text-xs text-espresso-600">
            {mode === 'login'
              ? 'Sign in to manage daily bakes, orders, and margins'
              : 'Create an owner account for your patisserie'}
          </p>
        </div>

        {error && (
          <div className="mb-4 animate-fade-in rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div className="animate-fade-up">
              <Input
                label="Full Name"
                placeholder="Zoie"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}

          <Input
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <Button
            type="submit"
            disabled={isLoading}
            size="lg"
            className="mt-2 w-full"
          >
            {isLoading
              ? 'Warming up...'
              : mode === 'login'
                ? 'Sign In to Atelier'
                : 'Create Account'}
          </Button>
        </form>

        <div className="mt-6 border-t border-cream-200 pt-5 text-center text-xs text-espresso-600">
          {mode === 'login' ? (
            <p>
              Need a new account?{' '}
              <button
                type="button"
                onClick={() => {
                  setMode('register');
                  setError('');
                }}
                className="font-semibold text-bakery-600 transition-colors hover:text-bakery-700 hover:underline"
              >
                Register here
              </button>
            </p>
          ) : (
            <p>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setError('');
                }}
                className="font-semibold text-bakery-600 transition-colors hover:text-bakery-700 hover:underline"
              >
                Sign in
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
