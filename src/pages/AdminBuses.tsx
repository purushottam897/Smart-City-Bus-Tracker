import { useEffect, useState } from 'react';
import { transitApi } from '../services/api';

export default function AdminBuses() {
  const [buses, setBuses] = useState<any[]>([]);
  const [busNumber, setBusNumber] = useState('');
  const [registrationNumber, setRegistrationNumber] = useState('');
  const [routeId, setRouteId] = useState('');
  const [status, setStatus] = useState('Active');
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  const loadBuses = async () => {
    try {
      setErrorMessage('');
      const data = await transitApi.getAdminBuses();
      setBuses(data);
    } catch (error) {
      setBuses([]);
      setErrorMessage('Unable to load buses. Please log in as admin and try again.');
      console.error('Admin buses load failed:', error);
    }
  };

  useEffect(() => {
    loadBuses();
  }, []);

  const saveBus = async () => {
    try {
      setErrorMessage('');
      await transitApi[selectedId ? 'updateAdminBus' : 'createAdminBus'](selectedId ?? '', {
        busNumber,
        registrationNumber,
        routeId: routeId ? Number(routeId) : undefined,
        capacity: 40,
        status,
        active: true,
      });
      await loadBuses();
      setSelectedId(null);
      setBusNumber('');
      setRegistrationNumber('');
      setRouteId('');
    } catch (error) {
      setErrorMessage('Unable to save bus. Check that the selected route exists and you are logged in as admin.');
      console.error('Admin save bus failed:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-slate-100 p-6 shadow-sm">
        <h2 className="text-2xl font-black text-ink">Bus fleet management</h2>
        <p className="mt-2 text-sm text-slate-600">Add, edit, and retire city buses in real time.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Bus number</label>
            <input value={busNumber} onChange={(e) => setBusNumber(e.target.value)} className="w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none" />
          </div>
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Registration</label>
            <input value={registrationNumber} onChange={(e) => setRegistrationNumber(e.target.value)} className="w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none" />
          </div>
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Route ID</label>
            <input value={routeId} onChange={(e) => setRouteId(e.target.value)} className="w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none" />
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          <button onClick={saveBus} className="rounded-3xl bg-brand-600 px-5 py-3 text-sm font-bold text-white hover:bg-brand-700">{selectedId ? 'Update bus' : 'Add bus'}</button>
          <button onClick={() => { setSelectedId(null); setBusNumber(''); setRegistrationNumber(''); setRouteId(''); }} className="rounded-3xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700">Reset</button>
        </div>
      </div>

      {errorMessage && (
        <div className="rounded-3xl bg-danger/10 p-4 text-sm text-danger">{errorMessage}</div>
      )}

      <section className="rounded-3xl bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-black text-ink">Fleet table</h2>
        <div className="mt-5 overflow-x-auto">
          <table className="min-w-full text-left text-sm text-slate-700">
            <thead className="border-b border-slate-200 text-slate-500">
              <tr>
                <th className="px-4 py-3">Bus</th>
                <th className="px-4 py-3">Registration</th>
                <th className="px-4 py-3">Route</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {buses.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-sm text-slate-500">No buses found. Please add a bus or log in as admin.</td>
                </tr>
              ) : (
                buses.map((bus) => (
                  <tr key={bus.id} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="px-4 py-4 font-semibold text-ink">{bus.busNumber}</td>
                    <td className="px-4 py-4">{bus.registrationNumber}</td>
                    <td className="px-4 py-4">{bus.routeNumber ?? '—'}</td>
                    <td className="px-4 py-4">{bus.status ?? 'Active'}</td>
                    <td className="px-4 py-4 space-x-2">
                      <button onClick={() => { setSelectedId(bus.id); setBusNumber(bus.busNumber); setRegistrationNumber(bus.registrationNumber); setRouteId(String(bus.routeId ?? '')); }} className="rounded-2xl bg-blue-500 px-3 py-2 text-xs font-bold text-white">Edit</button>
                      <button onClick={async () => { await transitApi.deleteAdminBus(bus.id); await loadBuses(); }} className="rounded-2xl bg-slate-200 px-3 py-2 text-xs font-bold text-slate-700">Delete</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
