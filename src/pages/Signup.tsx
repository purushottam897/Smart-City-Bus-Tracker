import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { transitApi } from '../services/api';

export default function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    try {
      await transitApi.register(name, email, password);
      setSuccess('Registration complete. Redirecting to login...');
      setTimeout(() => navigate('/login'), 1200);
    } catch (err) {
      setError('Registration failed. Check your input and try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-ink text-white">
      <div className="mx-auto flex min-h-screen max-w-6xl items-center justify-center px-4 py-10">
        <div className="w-full rounded-[32px] bg-slate-950/90 p-8 shadow-2xl backdrop-blur-xl sm:p-10">
          <div className="mb-8 max-w-xl">
            <p className="text-sm uppercase tracking-[0.32em] text-brand-300">City Bus Rider Portal</p>
            <h1 className="mt-4 text-4xl font-black tracking-tight text-white">Create an account to start tracking buses.</h1>
            <p className="mt-4 text-slate-300">Register to save favorite routes, book trips, and get live bus arrival updates.</p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-200">Full Name</label>
              <input
                className="w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-brand-500"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
            </div>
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
                minLength={6}
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-200">Confirm Password</label>
              <input
                className="w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-brand-500"
                type="password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                required
                minLength={6}
              />
            </div>
            {error && <div className="rounded-3xl bg-danger/10 p-3 text-sm text-danger">{error}</div>}
            {success && <div className="rounded-3xl bg-emerald-500/10 p-3 text-sm text-emerald-300">{success}</div>}
            <button className="w-full rounded-3xl bg-brand-500 px-6 py-3 text-sm font-black uppercase tracking-[0.2em] text-white transition hover:bg-brand-600">
              Create account
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-slate-400">
            Already registered?{' '}
            <a href="/login" className="font-semibold text-white underline hover:text-brand-300">
              Sign in here
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
