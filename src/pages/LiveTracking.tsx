import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import LiveTrackingPanel from '../components/LiveTrackingPanel';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import TransitMap from '../components/TransitMap';
import { transitApi } from '../services/api';

interface BusItem {
  id: number;
  busNumber: string;
  routeName?: string;
  status?: string;
  capacity?: number;
  active?: boolean;
}

export default function LiveTracking() {
  const [buses, setBuses] = useState<BusItem[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadBuses = async () => {
      setError('');
      try {
        const data = await transitApi.getBuses();
        setBuses(data);
      } catch (err) {
        console.error('Failed to load buses', err);
        setError('Unable to load current buses. Please refresh the page.');
      }
    };

    loadBuses();
  }, []);

  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
      <PageHeader title="Live Tracking" description="A premium live map for active Vijayawada city buses with animated markers, route overlays, and operational telemetry." />
      {error ? <div className="mb-6 rounded-3xl bg-danger/10 p-5 text-sm text-danger">{error}</div> : null}
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.6fr)_380px]">
        <section className="rounded-[32px] border border-white/70 bg-white/60 p-3 shadow-glass backdrop-blur-xl">
          <TransitMap />
        </section>
        <div className="space-y-6">
          <LiveTrackingPanel />
          <div className="glass-panel rounded-3xl p-5">
            <h2 className="font-display text-2xl font-black text-ink">Active buses</h2>
            <div className="mt-4 space-y-3">
              {buses.length === 0 ? (
                <div className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-700">No buses available right now.</div>
              ) : (
                buses.map((bus) => (
                  <motion.div key={bus.id} whileHover={{ y: -3 }} className="rounded-3xl bg-white/75 p-4 shadow-sm">
                    <div className="flex items-center justify-between">
                      <p className="font-black text-ink">{bus.busNumber}</p>
                      <StatusBadge status={(bus.status ?? 'On time') as any} />
                    </div>
                    <p className="mt-2 text-sm font-medium text-slate-500">{bus.routeName ?? 'Unknown route'}</p>
                    <div className="mt-4 grid grid-cols-3 gap-2 text-center text-sm">
                      <div className="rounded-2xl bg-slate-50 p-2"><strong>{bus.capacity ?? '—'}</strong><br />seats</div>
                      <div className="rounded-2xl bg-slate-50 p-2"><strong>{bus.active ? 'Active' : 'Inactive'}</strong><br />status</div>
                      <div className="rounded-2xl bg-slate-50 p-2"><strong>{bus.id}</strong><br />bus ID</div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
