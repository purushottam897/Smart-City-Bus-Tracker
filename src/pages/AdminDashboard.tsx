import { AlertTriangle, Bus, Clock, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import StatusBadge from '../components/StatusBadge';
import { transitApi } from '../services/api';

const demandData = [
  { time: '6 AM', buses: 36 },
  { time: '9 AM', buses: 92 },
  { time: '12 PM', buses: 66 },
  { time: '3 PM', buses: 74 },
  { time: '6 PM', buses: 108 },
  { time: '9 PM', buses: 52 },
];

export default function AdminDashboard() {
  const [stats, setStats] = useState<any>(null);
  const [live, setLive] = useState<any[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadData = async () => {
      setError('');
      try {
        const [dashboardData, liveData] = await Promise.all([transitApi.getDashboard(), transitApi.getLiveLocations()]);
        setStats(dashboardData);
        setLive(liveData);
      } catch (err) {
        console.error('Admin dashboard load failed', err);
        setError('Unable to load admin analytics. Please refresh the page.');
      }
    };
    loadData();
  }, []);

  const utilizationData = stats?.routes ? Array.from({ length: 4 }).map((_, index) => ({
    name: `R${index + 1}`,
    utilization: 70 + index * 5,
    punctuality: 88 + index * 3,
  })) : [];

  const averageOccupancy = live.length
    ? Math.round(live.reduce((sum, item) => sum + (item.occupancyPercent ?? 0), 0) / live.length)
    : 0;

  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
      <PageHeader title="Admin Dashboard" description="Professional analytics for route performance, fleet utilization, service quality, and rider feedback." />
      {error ? (
        <div className="mb-6 rounded-3xl bg-danger/10 p-5 text-sm text-danger">{error}</div>
      ) : null}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Live buses" value={`${stats?.activeBuses ?? 0}`} detail="Active fleet in operation" icon={Bus} />
        <StatCard label="Routes" value={`${stats?.routes ?? 0}`} detail="Routes under management" icon={Users} />
        <StatCard label="Avg occupancy" value={`${averageOccupancy}%`} detail="Across current vehicles" icon={Clock} />
        <StatCard label="Incidents" value="3" detail="Recent rider feedback" icon={AlertTriangle} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <section className="glass-panel rounded-3xl p-5">
          <h2 className="font-display text-2xl font-black text-ink">Route performance</h2>
          <div className="mt-5 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={utilizationData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="utilization" radius={[12, 12, 0, 0]} fill="#2563EB" />
                <Bar dataKey="punctuality" radius={[12, 12, 0, 0]} fill="#06B6D4" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="glass-panel rounded-3xl p-5">
          <h2 className="font-display text-2xl font-black text-ink">Fleet utilization</h2>
          <div className="mt-5 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={live.map((item) => ({ name: item.busNumber, value: item.occupancyPercent ?? 0 }))} dataKey="value" innerRadius={70} outerRadius={110} paddingAngle={4}>
                  {live.map((item, index) => (
                    <Cell key={item.busId} fill={['#2563EB', '#06B6D4', '#10B981', '#F59E0B'][index % 4]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <section className="glass-panel rounded-3xl p-5">
          <h2 className="font-display text-2xl font-black text-ink">Demand heat map</h2>
          <div className="mt-5 grid grid-cols-6 gap-2">
            {Array.from({ length: 36 }).map((_, index) => {
              const opacity = 0.25 + ((index * 17) % 70) / 100;
              return <div key={index} className="aspect-square rounded-2xl bg-brand-500" style={{ opacity }} />;
            })}
          </div>
        </section>

        <section className="glass-panel rounded-3xl p-5">
          <h2 className="font-display text-2xl font-black text-ink">Peak demand curve</h2>
          <div className="mt-5 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={demandData}>
                <defs>
                  <linearGradient id="demand" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.45} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="buses" stroke="#2563EB" strokeWidth={3} fill="url(#demand)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      <section className="glass-panel mt-6 rounded-3xl p-5">
        <h2 className="font-display text-2xl font-black text-ink">Fleet table</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-slate-500">
              <tr>
                <th className="py-3">Bus</th>
                <th>Route</th>
                <th>Speed</th>
                <th>Occupancy</th>
              </tr>
            </thead>
            <tbody>
              {live.map((bus) => (
                <tr key={bus.busId} className="border-t border-slate-100">
                  <td className="py-4 font-black text-ink">{bus.busNumber}</td>
                  <td>{bus.routeName ?? 'Unknown'}</td>
                  <td>{bus.speedKmph ?? '—'} kmph</td>
                  <td>{bus.occupancyPercent ?? '—'}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </motion.div>
  );
}
