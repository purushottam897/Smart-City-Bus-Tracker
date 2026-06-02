import { BarChart3, Bus, ChevronLeft, ChevronRight, Heart, LayoutDashboard, MapPinned, Search, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';

const defaultLinks = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/search', label: 'Search', icon: Search },
  { to: '/tracking', label: 'Live Tracking', icon: Bus },
  { to: '/nearby', label: 'Nearby Buses', icon: MapPinned },
  { to: '/favorites', label: 'Favorites', icon: Heart },
];

const adminLink = { to: '/admin', label: 'Admin', icon: ShieldCheck };

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const user = useAppSelector((state) => state.auth.user);
  const links = user?.role === 'ADMIN' ? [...defaultLinks, adminLink] : defaultLinks;

  return (
    <motion.aside
      animate={{ width: collapsed ? 92 : 284 }}
      transition={{ type: 'spring', stiffness: 240, damping: 26 }}
      className="sticky top-20 hidden h-[calc(100vh-6rem)] shrink-0 rounded-3xl border border-white/70 bg-white/75 p-4 shadow-glass backdrop-blur-2xl lg:block"
    >
      <button
        onClick={() => setCollapsed((value) => !value)}
        className="absolute -right-3 top-8 grid h-8 w-8 place-items-center rounded-full bg-ink text-white shadow-glass transition hover:scale-105"
        aria-label="Toggle sidebar"
      >
        {collapsed ? <ChevronRight size={17} /> : <ChevronLeft size={17} />}
      </button>

      <div className="mb-7 rounded-2xl bg-gradient-to-br from-ink to-brand-900 p-4 text-white">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/15">
            <Bus size={22} />
          </span>
          {!collapsed && (
            <div>
              <p className="text-sm font-black">Transit Command</p>
              <p className="text-xs text-blue-100">Live fleet console</p>
            </div>
          )}
        </div>
      </div>

      <nav className="space-y-2">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} title={collapsed ? label : undefined}>
            {({ isActive }) => (
              <motion.div
                whileHover={{ x: collapsed ? 0 : 4 }}
                className={`relative flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-extrabold transition ${
                  isActive ? 'text-white shadow-glow' : 'text-slate-600 hover:bg-white hover:text-ink'
                }`}
              >
                {isActive && <motion.span layoutId="active-sidebar" className="absolute inset-0 rounded-2xl bg-gradient-to-r from-brand-500 to-aqua" />}
                <span className={`relative grid h-10 w-10 shrink-0 place-items-center rounded-xl ${isActive ? 'bg-white/20' : 'bg-slate-100 text-brand-600'}`}>
                  <Icon size={19} />
                </span>
                {!collapsed && <span className="relative">{label}</span>}
              </motion.div>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="absolute inset-x-4 bottom-4 overflow-hidden rounded-2xl bg-ink p-4 text-white">
        <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-aqua/30 blur-2xl" />
        <BarChart3 size={22} className="relative" />
        {!collapsed && (
          <>
            <p className="relative mt-3 text-sm font-black">Fleet health</p>
            <p className="relative mt-1 text-xs text-slate-300">98% tracking accuracy in Vijayawada.</p>
          </>
        )}
      </div>
    </motion.aside>
  );
}
