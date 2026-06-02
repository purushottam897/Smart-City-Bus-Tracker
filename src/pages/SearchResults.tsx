import { motion } from 'framer-motion';
import { Navigation } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import { useAppSelector } from '../store/hooks';
import { transitApi } from '../services/api';

export default function SearchResults() {
  const search = useAppSelector((state) => state.preferences.search).trim();
  const [routes, setRoutes] = useState<any[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      setError('');
      try {
        const data = await transitApi.searchRoutes(search);
        setRoutes(data);
      } catch (err) {
        console.error('Search failed', err);
        setError('Unable to load routes. Please try again later.');
      }
    };
    load();
  }, [search]);

  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
      <PageHeader title="Search Results" description={`Instant matches for ${search ? `"${search}"` : 'all Vijayawada routes'}.`} />
      <div className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
        <section className="glass-panel rounded-3xl p-5">
          <h2 className="font-display text-2xl font-black text-ink">Matched routes</h2>
          <div className="mt-4 space-y-3">
            {error ? (
              <div className="rounded-3xl bg-danger/10 p-4 text-sm text-danger">{error}</div>
            ) : routes.length === 0 ? (
              <div className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-700">No matching routes found.</div>
            ) : (
              routes.map((route) => (
                <Link key={route.id} to={`/routes/${route.id}`} className="block rounded-3xl bg-white/80 p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
                  <p className="font-black text-brand-600">{route.routeName}</p>
                  <p className="mt-1 text-sm font-medium text-slate-500">{route.source ?? 'N/A'} to {route.destination ?? 'N/A'}</p>
                  <div className="mt-4 grid grid-cols-3 gap-2 text-sm">
                    <span className="rounded-2xl bg-slate-50 p-2"><strong>{route.estimatedDurationMin ?? '—'}</strong><br />min</span>
                    <span className="rounded-2xl bg-slate-50 p-2"><strong>{route.stopCount ?? '—'}</strong><br />stops</span>
                    <span className="rounded-2xl bg-slate-50 p-2"><strong>{route.routeNumber ?? '—'}</strong><br />route</span>
                  </div>
                </Link>
              ))
            )}
          </div>
        </section>

        <section className="glass-panel rounded-3xl p-5">
          <h2 className="font-display text-2xl font-black text-ink">Route preview cards</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {routes.slice(0, 6).map((route) => (
              <motion.div key={route.id} whileHover={{ y: -6 }} className="relative overflow-hidden rounded-3xl bg-white p-5 shadow-soft">
                <span className="absolute right-5 top-5 flex items-center gap-2 text-xs font-black text-success"><span className="h-2 w-2 rounded-full bg-success" /> Recommended</span>
                <p className="font-display text-2xl font-black text-ink">{route.routeNumber}</p>
                <p className="mt-2 pr-16 text-sm font-semibold text-slate-500">{route.routeName}</p>
                <div className="mt-5 grid grid-cols-3 gap-2 text-center text-sm">
                  <div className="rounded-2xl bg-brand-50 p-3"><strong>{route.estimatedDurationMin ?? '—'}</strong><br />min</div>
                  <div className="rounded-2xl bg-slate-50 p-3"><strong>{route.stopCount ?? '—'}</strong><br />stops</div>
                  <div className="rounded-2xl bg-slate-50 p-3"><strong>{route.source ?? '—'}</strong><br />from</div>
                </div>
                <div className="mt-5 flex items-center justify-between gap-3">
                  <StatusBadge status="Arriving" />
                  <Link to={`/routes/${route.id}`} className="inline-flex items-center gap-2 rounded-2xl bg-ink px-4 py-2 text-sm font-black text-white">
                    <Navigation size={16} /> Track
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </motion.div>
  );
}
