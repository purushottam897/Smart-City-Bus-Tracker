import { Clock, MapPin, Search, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setSearch } from '../store/store';
import { transitApi } from '../services/api';

export default function SearchBus() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const search = useAppSelector((state) => state.preferences.search);
  const [routes, setRoutes] = useState<any[]>([]);

  useEffect(() => {
    const loadRoutes = async () => {
      try {
        const data = await transitApi.getRoutes();
        setRoutes(data);
      } catch (err) {
        console.error('Failed to load route suggestions', err);
      }
    };

    loadRoutes();
  }, []);

  const suggestions = useMemo(() => {
    const query = search.toLowerCase();
    return routes
      .map((route) => ({ label: route.routeName ?? route.routeNumber, meta: `${route.source ?? 'Unknown'} to ${route.destination ?? 'Unknown'}`, type: 'Route' }))
      .filter((item) => !query || `${item.label} ${item.meta}`.toLowerCase().includes(query))
      .slice(0, 8);
  }, [routes, search]);

  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
      <PageHeader title="Search Bus" description="A Google Maps-style search experience for Vijayawada routes, stops, and bus numbers." />
      <section className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-ink via-brand-900 to-brand-600 p-6 text-white shadow-glass md:p-8">
        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-aqua/30 blur-3xl" />
        <form
          className="relative"
          onSubmit={(event) => {
            event.preventDefault();
            navigate('/search/results');
          }}
        >
          <label className="text-sm font-black uppercase tracking-[0.22em] text-blue-100">Transit search</label>
          <div className="mt-4 flex flex-col gap-3 rounded-3xl bg-white p-3 shadow-glow md:flex-row">
            <div className="flex flex-1 items-center gap-3 px-2">
              <Search className="text-brand-600" size={24} />
              <input
                value={search}
                onChange={(event) => dispatch(setSearch(event.target.value))}
                className="h-14 flex-1 bg-transparent text-lg font-bold text-ink outline-none placeholder:text-slate-400"
                placeholder="Search PNBS, Benz Circle, 101, Poranki"
              />
            </div>
            <button className="rounded-2xl bg-gradient-to-r from-brand-500 to-aqua px-7 py-4 font-black text-white shadow-glow">Search</button>
          </div>
        </form>

        <div className="relative mt-5 grid gap-3 md:grid-cols-2">
          {suggestions.map((item) => (
            <button
              key={`${item.type}-${item.label}`}
              onClick={() => {
                dispatch(setSearch(item.label));
                navigate('/search/results');
              }}
              className="flex items-center gap-3 rounded-3xl border border-white/15 bg-white/10 p-4 text-left backdrop-blur transition hover:-translate-y-1 hover:bg-white/20"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-brand-600">
                <MapPin size={20} />
              </span>
              <span>
                <span className="block font-black">{item.label}</span>
                <span className="text-sm text-blue-100">{item.type} / {item.meta}</span>
              </span>
            </button>
          ))}
        </div>
      </section>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <section className="glass-panel rounded-3xl p-5 lg:col-span-2">
          <h2 className="flex items-center gap-2 font-display text-2xl font-black text-ink"><Star className="text-warning" /> Popular routes</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {routes.slice(0, 8).map((route) => (
              <button key={route.id} onClick={() => dispatch(setSearch(route.routeName ?? route.routeNumber ?? ''))} className="rounded-3xl bg-white/75 p-4 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
                <p className="font-black text-ink">{route.routeName ?? route.routeNumber}</p>
                <p className="text-sm font-medium text-slate-500">{route.source ?? 'Unknown'} to {route.destination ?? 'Unknown'}</p>
              </button>
            ))}
          </div>
        </section>
        <section className="glass-panel rounded-3xl p-5">
          <h2 className="flex items-center gap-2 font-display text-2xl font-black text-ink"><Clock className="text-brand-600" /> Recent</h2>
          <div className="mt-4 space-y-3">
            {['PNBS to Kanuru', 'Benz Circle', 'Railway Station'].map((item) => (
              <button key={item} onClick={() => dispatch(setSearch(item))} className="w-full rounded-2xl bg-white/75 p-3 text-left font-bold text-slate-700 transition hover:bg-brand-50">
                {item}
              </button>
            ))}
          </div>
        </section>
      </div>
    </motion.div>
  );
}
