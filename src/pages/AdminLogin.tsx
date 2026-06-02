import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { transitApi } from '../services/api';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { loginSuccess } from '../store/store';

export default function AdminLogin() {
  const auth = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@smartcitybus.com');
  const [password, setPassword] = useState('Admin@123');
  const [error, setError] = useState('');

  if (auth.token && auth.user?.role === 'ADMIN') {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    try {
      const response = await transitApi.login(email, password);
      if (response.role !== 'ADMIN') {
        setError('Please use the rider login for this account.');
        return;
      }
      dispatch(loginSuccess({ token: response.token, user: { id: response.userId, name: response.name, email: response.email, role: response.role } }));
      navigate('/admin/dashboard');
    } catch (ex) {
      setError('Login failed. Check credentials and try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-ink via-slate-900 to-slate-800 text-white">
      <div className="mx-auto flex min-h-screen max-w-6xl items-center justify-center px-4 py-10">
        <div className="w-full rounded-[32px] bg-slate-950/90 p-8 shadow-2xl backdrop-blur-xl sm:p-10">
          <div className="mb-8 max-w-xl">
            <p className="text-sm uppercase tracking-[0.32em] text-brand-300">Admin login</p>
            <h1 className="mt-4 text-4xl font-black tracking-tight text-white">Secure access to route control, fleet updates, and issue management.</h1>
            <p className="mt-4 text-slate-300">Use your admin credentials to add buses, manage schedules, and review rider feedback.</p>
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
              Admin sign in
            </button>
          </form>

          <div className="mt-8 text-sm text-slate-400">
            Use <span className="font-semibold text-white">admin@smartcitybus.com</span> / <span className="font-semibold text-white">Admin@123</span>.
          </div>
        </div>
      </div>
    </div>
  );
}
