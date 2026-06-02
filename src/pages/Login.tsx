import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { transitApi } from '../services/api';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { loginSuccess } from '../store/store';

export default function Login() {
  const auth = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (auth.token && auth.user?.role === 'USER') {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    try {
      const response = await transitApi.login(email, password);
      if (response.role !== 'USER') {
        setError('Please use the admin login for this account.');
        return;
      }
      dispatch(loginSuccess({ token: response.token, user: { id: response.userId, name: response.name, email: response.email, role: response.role } }));
      navigate('/dashboard');
    } catch (ex) {
      setError('Login failed. Check credentials and try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-ink text-white">
      <div className="mx-auto flex min-h-screen max-w-6xl items-center justify-center px-4 py-10">
        <div className="w-full rounded-[32px] bg-slate-950/90 p-8 shadow-2xl backdrop-blur-xl sm:p-10">
          <div className="mb-8 max-w-xl">
            <p className="text-sm uppercase tracking-[0.32em] text-brand-300">City Bus Rider Portal</p>
            <h1 className="mt-4 text-4xl font-black tracking-tight text-white">Rider login for route search and live tracking.</h1>
            <p className="mt-4 text-slate-300">Access personalized route planning, bus arrival times, and submit feedback or issue reports.</p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-200">Email</label>
              <input
                className="w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-brand-500"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-200">Password</label>
              <input
                className="w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-brand-500"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </div>
            {error && <div className="rounded-3xl bg-danger/10 p-3 text-sm text-danger">{error}</div>}
            <button className="w-full rounded-3xl bg-brand-500 px-6 py-3 text-sm font-black uppercase tracking-[0.2em] text-white transition hover:bg-brand-600">
              Sign in
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-slate-400">
            Don’t have an account?{' '}
            <a href="/register" className="font-semibold text-white underline hover:text-brand-300">
              Sign up here
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
