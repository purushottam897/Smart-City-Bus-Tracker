import { Bell, BusFront, ChevronDown, MapPin, Search, UserCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { routes, stops } from '../data/mockData';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { logout, setSearch } from '../store/store';

export default function TopNavbar() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const auth = useAppSelector((state) => state.auth);
  const search = useAppSelector((state) => state.preferences.search);
  const notifications = useAppSelector((state) => state.notifications);
  const unreadCount = notifications.filter((item) => item.unread).length;
  const user = auth.user;

  const suggestions = useMemo(() => {
    const query = search.trim().toLowerCase();
    const values = [
      ...routes.map((route) => ({ label: route.name, meta: `${route.from} to ${route.to}` })),
      ...stops.map((stop) => ({ label: stop.name, meta: stop.area })),
    ];
    return values.filter((item) => !query || `${item.label} ${item.meta}`.toLowerCase().includes(query)).slice(0, 6);
  }, [search]);

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 md:px-4">
      <div className="glass-panel flex min-h-16 items-center gap-3 rounded-3xl px-4 py-3">
        <Link to="/dashboard" className="flex items-center gap-3 font-display font-black text-ink">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-aqua text-white shadow-glow">
            <BusFront size={23} />
          </span>
          <span className="hidden text-lg xl:block">Smart City Bus Tracker</span>
        </Link>

        <form
          className="relative ml-auto hidden max-w-2xl flex-1 md:block"
          onSubmit={(event) => {
            event.preventDefault();
            setSearchOpen(false);
            navigate('/search/results');
          }}
        >
          <div className="flex h-12 items-center rounded-2xl border border-white/80 bg-white/80 px-4 shadow-sm">
            <Search size={18} className="text-brand-600" />
            <input
              className="h-full flex-1 bg-transparent px-3 text-sm font-semibold outline-none placeholder:text-slate-400"
              placeholder="Search routes, stops, bus numbers"
              value={search}
              onFocus={() => setSearchOpen(true)}
              onChange={(event) => dispatch(setSearch(event.target.value))}
            />
          </div>
          <AnimatePresence>
            {searchOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                className="absolute left-0 right-0 top-14 overflow-hidden rounded-3xl border border-white/70 bg-white/95 p-3 shadow-glass backdrop-blur-xl"
              >
                <p className="px-3 pb-2 text-xs font-black uppercase tracking-widest text-slate-400">Live suggestions</p>
                {suggestions.map((item) => (
                  <button
                    key={`${item.label}-${item.meta}`}
                    type="button"
                    onClick={() => {
                      dispatch(setSearch(item.label));
                      setSearchOpen(false);
                      navigate('/search/results');
                    }}
                    className="flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left transition hover:bg-brand-50"
                  >
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-aqua text-white">
                      <MapPin size={18} />
                    </span>
                    <span>
                      <span className="block font-bold text-ink">{item.label}</span>
                      <span className="text-sm text-slate-500">{item.meta}</span>
                    </span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </form>

        <button className="hidden items-center gap-2 rounded-2xl border border-white/80 bg-white/75 px-4 py-3 text-sm font-extrabold text-slate-700 shadow-sm sm:flex">
          Vijayawada <ChevronDown size={16} />
        </button>

        <button
          onClick={() => setNotificationsOpen(true)}
          className="relative grid h-12 w-12 place-items-center rounded-2xl border border-white/80 bg-white/75 text-slate-700 shadow-sm transition hover:scale-105"
        >
          <Bell size={20} />
          {unreadCount > 0 && <span className="absolute -right-1 -top-1 rounded-full bg-danger px-1.5 text-xs font-black text-white">{unreadCount}</span>}
        </button>

        <div className="relative">
          <button
            onClick={() => setProfileOpen((value) => !value)}
            className="flex h-12 items-center gap-2 rounded-2xl border border-white/80 bg-white/75 px-3 text-sm font-extrabold text-slate-700 shadow-sm"
          >
            <UserCircle size={22} />
            <span className="hidden lg:block">{user ? user.name : 'Transit User'}</span>
          </button>
          <AnimatePresence>
            {profileOpen && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} className="absolute right-0 top-14 w-56 rounded-3xl bg-white p-3 shadow-glass">
                <div className="rounded-2xl bg-slate-50 p-3 text-sm font-bold text-ink">
                {user ? (
                  <>
                    {user.name}<br />
                    <span className="font-medium text-slate-500">{user.role === 'ADMIN' ? 'Admin portal' : 'Vijayawada rider'}</span>
                  </>
                ) : (
                  <>
                    Transit User<br />
                    <span className="font-medium text-slate-500">Vijayawada rider</span>
                  </>
                )}
              </div>
              {user && (
                <button
                  type="button"
                  onClick={() => {
                    dispatch(logout());
                    navigate(user.role === 'ADMIN' ? '/admin/login' : '/login');
                    setProfileOpen(false);
                  }}
                  className="mt-3 w-full rounded-2xl bg-ink px-4 py-3 text-sm font-bold text-white transition hover:bg-slate-900"
                >
                  Log out
                </button>
              )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {notificationsOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-ink/20 backdrop-blur-sm" onClick={() => setNotificationsOpen(false)} />
            <motion.aside
              initial={{ x: 420 }}
              animate={{ x: 0 }}
              exit={{ x: 420 }}
              transition={{ type: 'spring', stiffness: 260, damping: 28 }}
              className="fixed bottom-0 right-0 top-0 z-50 w-full max-w-md bg-white p-5 shadow-glass"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-black uppercase tracking-widest text-brand-600">Live alerts</p>
                  <h2 className="font-display text-2xl font-black text-ink">Notifications</h2>
                </div>
                <button onClick={() => setNotificationsOpen(false)} className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-100">
                  <X size={18} />
                </button>
              </div>
              <div className="mt-6 space-y-3">
                {notifications.map((notification) => (
                  <div key={notification.id} className="rounded-3xl border border-slate-100 bg-slate-50 p-4">
                    <p className="font-black text-ink">{notification.title}</p>
                    <p className="mt-1 text-sm leading-6 text-slate-500">{notification.body}</p>
                    <p className="mt-3 text-xs font-bold text-brand-600">{notification.time}</p>
                  </div>
                ))}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
