import { useEffect, useState } from 'react';
import { transitApi } from '../services/api';

export default function AdminSchedules() {
  const [routeId, setRouteId] = useState('');
  const [firstBusTime, setFirstBusTime] = useState('06:00');
  const [lastBusTime, setLastBusTime] = useState('22:00');
  const [frequencyMinutes, setFrequencyMinutes] = useState('15');
  const [serviceDayType, setServiceDayType] = useState('Weekday');
  const [message, setMessage] = useState('');

  const saveSchedule = async () => {
    try {
      await transitApi.updateAdminSchedule(routeId, {
        firstBusTime,
        lastBusTime,
        frequencyMinutes: Number(frequencyMinutes),
        serviceDayType,
      });
      setMessage('Schedule saved successfully');
    } catch (error) {
      setMessage('Failed to save schedule. Please verify route ID and try again.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-slate-100 p-6 shadow-sm">
        <h2 className="text-2xl font-black text-ink">Schedule management</h2>
        <p className="mt-2 text-sm text-slate-600">Update bus headways, start/end times, and service day information.</p>
      </div>

      <section className="rounded-3xl bg-white p-6 shadow-sm">
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Route ID</label>
            <input value={routeId} onChange={(e) => setRouteId(e.target.value)} className="w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none" />
          </div>
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">First bus</label>
            <input type="time" value={firstBusTime} onChange={(e) => setFirstBusTime(e.target.value)} className="w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none" />
          </div>
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Last bus</label>
            <input type="time" value={lastBusTime} onChange={(e) => setLastBusTime(e.target.value)} className="w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none" />
          </div>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Frequency (min)</label>
            <input value={frequencyMinutes} onChange={(e) => setFrequencyMinutes(e.target.value)} className="w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none" />
          </div>
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Service day</label>
            <input value={serviceDayType} onChange={(e) => setServiceDayType(e.target.value)} className="w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none" />
          </div>
          <div className="flex items-end">
            <button onClick={saveSchedule} className="w-full rounded-3xl bg-brand-600 px-5 py-3 text-sm font-bold text-white hover:bg-brand-700">Save schedule</button>
          </div>
        </div>

        {message && <div className="mt-5 rounded-3xl bg-brand-50 p-4 text-sm font-semibold text-brand-700">{message}</div>}
      </section>
    </div>
  );
}
