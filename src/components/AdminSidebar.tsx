import { BarChart3, Bus, MapPin, MessageCircle, Route, Settings2 } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const links = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: BarChart3 },
  { to: '/admin/routes', label: 'Routes', icon: Route },
  { to: '/admin/buses', label: 'Buses', icon: Bus },
  { to: '/admin/stops', label: 'Stops', icon: MapPin },
  { to: '/admin/feedback', label: 'Feedback', icon: MessageCircle },
  { to: '/admin/schedules', label: 'Schedules', icon: Settings2 },
];

export default function AdminSidebar() {
  return (
    <aside className="sticky top-20 hidden w-72 shrink-0 rounded-3xl border border-white/70 bg-white/80 p-4 shadow-glass backdrop-blur-xl lg:block">
      <div className="mb-6 rounded-3xl bg-gradient-to-br from-ink to-brand-900 p-4 text-white">
        <p className="text-sm font-black uppercase tracking-[0.24em] text-blue-100">Admin Console</p>
        <p className="mt-3 font-display text-xl font-black">Fleet & Route Control</p>
      </div>
      <nav className="space-y-3">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} className={({ isActive }) =>
            `flex items-center gap-3 rounded-3xl px-4 py-3 text-sm font-bold transition ${isActive ? 'bg-brand-50 text-ink shadow-glow' : 'text-slate-600 hover:bg-slate-100'}`
          }>
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-slate-100 text-brand-600">
              <Icon size={18} />
            </span>
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
