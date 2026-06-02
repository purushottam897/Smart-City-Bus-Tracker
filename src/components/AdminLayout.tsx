import { Outlet, useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import AdminSidebar from './AdminSidebar';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { logout } from '../store/store';

export default function AdminLayout() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 px-4 py-4 shadow-sm backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Admin portal</p>
            <h1 className="text-2xl font-black text-ink">City Bus Management</h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700">
              {user ? `${user.name} • ${user.role}` : 'Admin'}
            </div>
            <button
              onClick={() => {
                dispatch(logout());
                navigate('/admin/login');
              }}
              className="inline-flex items-center gap-2 rounded-2xl bg-ink px-4 py-3 text-sm font-bold text-white transition hover:bg-slate-900"
            >
              <LogOut size={16} /> Log out
            </button>
          </div>
        </div>
      </header>
      <div className="flex gap-4 p-4 lg:p-6">
        <AdminSidebar />
        <main className="flex-1 rounded-3xl bg-white/90 p-4 shadow-glass lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
