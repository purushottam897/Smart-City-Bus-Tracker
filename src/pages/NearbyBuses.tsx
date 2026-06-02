import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import TransitMap from '../components/TransitMap';
import { transitApi } from '../services/api';

interface NearbyBusItem {
  id: number;
  busNumber: string;
  routeName?: string;
  status?: string;
  capacity?: number;
  active?: boolean;
}

export default function NearbyBuses() {
  const [buses, setBuses] = useState<NearbyBusItem[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadBuses = async () => {
      setError('');
      try {
        const data = await transitApi.getBuses();
        setBuses(data);
      } catch (err) {
        console.error('Failed to load nearby buses', err);
        setError('Unable to load nearby buses. Please refresh the page.');
      }
    };

    loadBuses();
  }, []);

  const nearby = buses.slice().sort((a, b) => (a.id ?? 0) - (b.id ?? 0));

  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
      <PageHeader title="Nearby Buses" description="Closest buses near your Vijayawada location with polished live cards and arrival context." />
      {error ? <div className="mb-6 rounded-3xl bg-danger/10 p-5 text-sm text-danger">{error}</div> : null}
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.1fr)_0.9fr]">
        <section className="rounded-[32px] border border-white/70 bg-white/60 p-3 shadow-glass backdrop-blur-xl">
          <TransitMap compact />
        </section>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-1">
          {nearby.length === 0 ? (
            <div className="rounded-3xl bg-slate-50 p-6 text-center text-sm text-slate-500">No nearby buses available right now.</div>
          ) : (
            nearby.map((bus) => (
              <motion.div key={bus.id} whileHover={{ y: -6 }} className="rounded-3xl bg-white/85 p-5 shadow-soft backdrop-blur">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-2xl font-black text-ink">{bus.busNumber}</p>
                    <p className="text-sm font-semibold text-slate-500">{bus.routeName ?? 'Unknown route'}</p>
                  </div>
                  <StatusBadge status={(bus.status ?? 'On time') as any} />
                </div>
                <div className="mt-5 grid grid-cols-3 gap-3 text-sm">
                  <div className="rounded-2xl bg-brand-50 p-3"><strong>{bus.capacity ?? '—'}</strong><br />capacity</div>
                  <div className="rounded-2xl bg-slate-50 p-3"><strong>{bus.active ? 'Active' : 'Inactive'}</strong><br />status</div>
                  <div className="rounded-2xl bg-slate-50 p-3"><strong>{bus.id}</strong><br />bus ID</div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </motion.div>
  );
}
