import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import TransitMap from '../components/TransitMap';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { toggleFavorite } from '../store/store';
import { transitApi } from '../services/api';

export default function RouteDetails() {
  const { routeId = '' } = useParams();
  const dispatch = useAppDispatch();
  const favoriteIds = useAppSelector((state) => state.favorites);
  const [route, setRoute] = useState<any>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!routeId) return;

    const loadRoute = async () => {
      setError('');
      try {
        const data = await transitApi.getRouteDetails(routeId);
        setRoute(data);
      } catch (err) {
        console.error('Route detail load failed', err);
        setError('Unable to load route details. Please try again later.');
      }
    };

    loadRoute();
  }, [routeId]);

  if (error) {
    return <div className="text-center rounded-3xl bg-danger/10 p-6 text-danger">{error}</div>;
  }

  if (!route) {
    return <div className="text-center text-slate-600">Loading route details...</div>;
  }

  const isFavorite = favoriteIds.includes(route.id);

  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
      <PageHeader
        title={route.routeName}
        description={`${route.source ?? 'Unknown'} to ${route.destination ?? 'Unknown'}. Estimated ${route.estimatedDurationMin ?? '—'} minutes.`}
        action={
          <button onClick={() => dispatch(toggleFavorite(route.id))} className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-brand-500 to-aqua px-5 py-3 font-black text-white shadow-glow">
            <Heart size={18} fill={isFavorite ? 'white' : 'none'} /> {isFavorite ? 'Saved' : 'Save route'}
          </button>
        }
      />
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.35fr)_420px]">
        <section className="rounded-[32px] border border-white/70 bg-white/60 p-3 shadow-glass backdrop-blur-xl">
          <TransitMap routeId={String(route.id)} />
        </section>
        <div className="space-y-6">
          <section className="glass-panel rounded-3xl p-5">
            <h2 className="font-display text-2xl font-black text-ink">Route summary</h2>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-3xl bg-white/80 p-4"><strong className="text-xl">{route.estimatedDurationMin ?? '—'} min</strong><br />Estimated time</div>
              <div className="rounded-3xl bg-white/80 p-4"><strong className="text-xl">{route.totalDistanceKm ?? '—'} km</strong><br />Distance</div>
              <div className="rounded-3xl bg-white/80 p-4"><strong className="text-xl">{route.routeType ?? 'Local'}</strong><br />Route type</div>
              <div className="rounded-3xl bg-white/80 p-4"><strong className="text-xl">{route.direction ?? 'N/A'}</strong><br />Direction</div>
            </div>
          </section>

          <section className="glass-panel rounded-3xl p-5">
            <h2 className="font-display text-2xl font-black text-ink">Route timeline</h2>
            <ol className="relative mt-5 space-y-0">
              {route.stops.map((stop: any, index: number) => (
                <li key={stop.stopId} className="relative flex gap-4 pb-7 last:pb-0">
                  {index < route.stops.length - 1 && <span className="absolute left-[17px] top-9 h-full w-1 rounded-full bg-gradient-to-b from-brand-500 to-aqua" />}
                  <span className="relative z-10 grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-aqua text-sm font-black text-white shadow-glow">{index + 1}</span>
                  <div className="rounded-3xl bg-white/80 p-4 shadow-sm">
                    <p className="font-black text-ink">{stop.stopName}</p>
                    <p className="text-sm font-medium text-slate-500">{stop.area ?? 'Unknown area'}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </motion.div>
  );
}
