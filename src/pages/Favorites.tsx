import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { routes } from '../data/mockData';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { toggleFavorite } from '../store/store';

export default function Favorites() {
  const dispatch = useAppDispatch();
  const favoriteIds = useAppSelector((state) => state.favorites);
  const favorites = routes.filter((route) => favoriteIds.includes(route.id));

  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
      <PageHeader title="Favorites" description="Saved Vijayawada routes presented as quick-access transit cards." />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {favorites.map((route) => (
          <motion.div key={route.id} whileHover={{ y: -6 }} className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-white to-brand-50 p-5 shadow-soft">
            <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-aqua/20 blur-2xl" />
            <p className="relative font-display text-2xl font-black text-ink">{route.name}</p>
            <p className="relative mt-2 text-sm font-semibold text-slate-500">{route.from} to {route.to}</p>
            <div className="relative mt-5 grid grid-cols-3 gap-2 text-sm">
              <div className="rounded-2xl bg-white/80 p-3"><strong>{route.durationMinutes}</strong><br />min</div>
              <div className="rounded-2xl bg-white/80 p-3"><strong>INR {route.fare}</strong><br />fare</div>
              <div className="rounded-2xl bg-white/80 p-3"><strong>{route.frequencyMinutes}</strong><br />freq</div>
            </div>
            <div className="relative mt-5 flex gap-3">
              <Link to={`/routes/${route.id}`} className="flex-1 rounded-2xl bg-brand-500 px-4 py-3 text-center text-sm font-black text-white shadow-glow">View route</Link>
              <button onClick={() => dispatch(toggleFavorite(route.id))} className="rounded-2xl bg-white px-4 py-3 text-sm font-black text-slate-700 shadow-sm">Remove</button>
            </div>
          </motion.div>
        ))}
      </div>
      {favorites.length === 0 && <div className="glass-panel rounded-3xl p-8 text-center font-bold text-slate-500">No favorite routes saved yet.</div>}
    </motion.div>
  );
}
