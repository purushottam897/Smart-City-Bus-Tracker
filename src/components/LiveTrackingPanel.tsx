import { motion } from 'framer-motion';
import { Gauge, MapPin, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import StatusBadge from './StatusBadge';
import { transitApi } from '../services/api';

interface LiveLocationItem {
  busId: number;
  busNumber: string;
  routeName?: string;
  speedKmph?: number;
  occupancyPercent?: number;
  recordedAt?: string;
}

export default function LiveTrackingPanel() {
  const [locations, setLocations] = useState<LiveLocationItem[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const loadLocations = async () => {
      try {
        const data = await transitApi.getLiveLocations();
        setLocations(data.map((item: any) => ({
          busId: item.busId,
          busNumber: item.busNumber,
          routeName: item.routeName,
          speedKmph: item.speedKmph,
          occupancyPercent: item.occupancyPercent,
          recordedAt: item.recordedAt,
        })));
      } catch (err) {
        console.error('Failed to load live locations', err);
      }
    };

    loadLocations();
    const interval = window.setInterval(loadLocations, 15000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => setActiveIndex((value) => value + 1), 3500);
    return () => window.clearInterval(timer);
  }, []);

  const activeLocation = locations.length > 0 ? locations[activeIndex % locations.length] : null;

  if (!activeLocation) {
    return (
      <motion.aside initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} className="glass-panel rounded-3xl p-5">
        <h2 className="font-display text-2xl font-black text-ink">Live route preview</h2>
        <p className="mt-4 text-sm text-slate-500">Fetching the latest live vehicles from Vijayawada.</p>
      </motion.aside>
    );
  }

  return (
    <motion.aside
      key={activeLocation.busId}
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      className="glass-panel rounded-3xl p-5"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-widest text-brand-600">Floating live panel</p>
          <h2 className="mt-1 font-display text-2xl font-black text-ink">{activeLocation.busNumber}</h2>
        </div>
        <StatusBadge status="On time" />
      </div>

      <div className="mt-5 rounded-3xl bg-ink p-4 text-white">
        <p className="text-sm font-bold text-slate-300">Current route</p>
        <p className="mt-1 text-lg font-black">{activeLocation.routeName ?? 'Unknown route'}</p>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center text-sm">
          <div className="rounded-2xl bg-white/10 p-3"><strong>{activeLocation.speedKmph ?? '—'}</strong><br />kmph</div>
          <div className="rounded-2xl bg-white/10 p-3"><strong>{activeLocation.occupancyPercent ?? '—'}%</strong><br />occupancy</div>
          <div className="rounded-2xl bg-white/10 p-3"><strong>{new Date(activeLocation.recordedAt ?? '').toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</strong><br />updated</div>
        </div>
      </div>

      <div className="mt-5 space-y-3 text-sm">
        <div className="flex items-center gap-3 rounded-2xl bg-white/70 p-3">
          <MapPin className="text-brand-600" size={18} />
          <span><strong>{activeLocation.routeName ?? 'Route'}</strong><br /><span className="text-slate-500">Live vehicle</span></span>
        </div>
        <div className="flex items-center gap-3 rounded-2xl bg-white/70 p-3">
          <Gauge className="text-aqua" size={18} />
          <span><strong>{activeLocation.speedKmph ?? '—'}</strong><br /><span className="text-slate-500">Speed</span></span>
        </div>
        <div className="flex items-center gap-3 rounded-2xl bg-white/70 p-3">
          <Users className="text-warning" size={18} />
          <span><strong>{activeLocation.occupancyPercent && activeLocation.occupancyPercent < 70 ? 'Comfortable' : 'High demand'}</strong><br /><span className="text-slate-500">Occupancy level</span></span>
        </div>
      </div>
    </motion.aside>
  );
}
