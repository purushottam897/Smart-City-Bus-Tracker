import { Bell, Bus, MapPinned, Route, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import LiveTrackingPanel from '../components/LiveTrackingPanel';
import StatCard from '../components/StatCard';
import StatusBadge from '../components/StatusBadge';
import TransitMap from '../components/TransitMap';
import { transitApi } from '../services/api';

export default function Dashboard() {
  const [stats, setStats] = useState<any>(null);
  const [buses, setBuses] = useState<any[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      setError('');
      try {
        const [dashboardData, live] = await Promise.all([transitApi.getDashboard(), transitApi.getLiveLocations()]);
        setStats(dashboardData);
        setBuses(live.slice(0, 8));
      } catch (err) {
        console.error('Dashboard load failed', err);
        setError('Unable to load dashboard data. Please refresh the page.');
      }
    };

    fetchData();
  }, []);

  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
      <section className="relative mb-7 overflow-hidden rounded-[32px] bg-gradient-to-br from-ink via-brand-900 to-brand-600 p-6 text-white shadow-glass md:p-8">
        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-aqua/30 blur-3xl" />
        <div className="absolute bottom-0 right-10 h-28 w-72 rounded-full bg-white/10 blur-2xl" />
        <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="flex items-center gap-2 text-sm font-black uppercase tracking-[0.22em] text-blue-100">
              <Sparkles size={16} /> Vijayawada Command Center
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-black leading-tight md:text-[64px]">
              Live city mobility, tuned for every route.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-8 text-blue-100">
              Track buses, analyze headways, monitor alerts, and guide riders across Vijayawada from a single premium transit cockpit.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/tracking" className="rounded-2xl bg-white px-5 py-3 font-black text-ink shadow-glow transition hover:-translate-y-0.5">Open live map</Link>
              <Link to="/search" className="rounded-2xl border border-white/25 bg-white/10 px-5 py-3 font-black text-white backdrop-blur transition hover:bg-white/20">Search buses</Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-3xl border border-white/15 bg-white/10 p-4 backdrop-blur">
              <p className="text-xs font-black uppercase tracking-widest text-blue-100">Current City</p>
              <p className="mt-2 font-display text-2xl font-black">Vijayawada</p>
            </div>
            <div className="rounded-3xl border border-white/15 bg-white/10 p-4 backdrop-blur">
              <p className="text-xs font-black uppercase tracking-widest text-blue-100">Live Fleet</p>
              <p className="mt-2 font-display text-2xl font-black">{stats?.activeBuses ?? '–'} buses</p>
            </div>
            <div className="rounded-3xl border border-white/15 bg-white/10 p-4 backdrop-blur">
              <p className="text-xs font-black uppercase tracking-widest text-blue-100">Active Routes</p>
              <p className="mt-2 font-display text-2xl font-black">{stats?.routes ?? '–'}</p>
            </div>
            <div className="rounded-3xl border border-white/15 bg-white/10 p-4 backdrop-blur">
              <p className="text-xs font-black uppercase tracking-widest text-blue-100">Network Status</p>
              <p className="mt-2 font-display text-2xl font-black">Stable</p>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Active buses" value={String(stats?.activeBuses ?? 0)} detail="Live fleet online" icon={Bus} />
        <StatCard label="Routes" value={String(stats?.routes ?? 0)} detail="Route network count" icon={Route} />
        <StatCard label="Stops" value={String(stats?.stops ?? 0)} detail="Mapped stop locations" icon={MapPinned} />
        <StatCard label="Current alerts" value="3" detail="Service updates" icon={Bell} />
      </div>

      {error ? (
        <div className="mb-6 rounded-3xl bg-danger/10 p-5 text-sm text-danger">{error}</div>
      ) : null}
      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.5fr)_380px]">
        <section className="overflow-hidden rounded-[32px] border border-white/70 bg-white/60 p-3 shadow-glass backdrop-blur-xl">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3 px-2 pt-2">
            <div>
              <h2 className="font-display text-2xl font-black text-ink">Live Vijayawada map</h2>
              <p className="text-sm font-medium text-slate-500">Animated buses, stops, routes, and user location.</p>
            </div>
            <Link to="/tracking" className="rounded-2xl bg-ink px-4 py-2 text-sm font-black text-white">Open tracking</Link>
          </div>
          <TransitMap />
        </section>

        <div className="space-y-6">
          <LiveTrackingPanel />
          <section className="glass-panel rounded-3xl p-5">
            <h2 className="font-display text-2xl font-black text-ink">Fleet status</h2>
            <div className="mt-4 space-y-3">
              {buses.map((bus) => (
                <motion.div key={bus.busId} whileHover={{ x: 4 }} className="rounded-3xl border border-white/70 bg-white/80 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-black text-ink">{bus.busNumber}</p>
                      <p className="text-sm font-medium text-slate-500">{bus.routeName ?? 'Unknown route'}</p>
                    </div>
                    <StatusBadge status="On time" />
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2 text-center text-sm">
                    <div className="rounded-2xl bg-slate-50 p-2"><strong>{bus.speedKmph ?? '—'}</strong><br />kmph</div>
                    <div className="rounded-2xl bg-slate-50 p-2"><strong>{bus.occupancyPercent ?? '—'}%</strong><br />occupancy</div>
                    <div className="rounded-2xl bg-slate-50 p-2"><strong>{new Date(bus.recordedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</strong><br />updated</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </motion.div>
  );
}
