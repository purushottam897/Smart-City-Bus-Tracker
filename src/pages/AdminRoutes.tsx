import { useEffect, useState } from 'react';
import { transitApi } from '../services/api';

export default function AdminRoutes() {
  const [routes, setRoutes] = useState<any[]>([]);
  const [routeNumber, setRouteNumber] = useState('');
  const [routeName, setRouteName] = useState('');
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [message, setMessage] = useState('');

  const loadRoutes = async () => {
    const data = await transitApi.getAdminRoutes();
    setRoutes(data);
  };

  useEffect(() => {
    loadRoutes();
  }, []);

  const reset = () => {
    setRouteNumber('');
    setRouteName('');
    setSelectedId(null);
    setMessage('');
  };

  const handleSave = async () => {
    try {
      const payload = { routeNumber, routeName, active: true };
      if (selectedId) {
        await transitApi.updateAdminRoute(selectedId, payload);
        setMessage('Route updated successfully.');
      } else {
        await transitApi.createAdminRoute(payload);
        setMessage('Route added successfully.');
      }
      await loadRoutes();
      reset();
    } catch (error) {
      setMessage('Unable to save route.');
    }
  };

  const handleEdit = (route: any) => {
    setSelectedId(route.id);
    setRouteNumber(route.routeNumber);
    setRouteName(route.routeName);
    setMessage('Editing route.');
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-slate-100 p-6 shadow-sm">
        <h2 className="text-2xl font-black text-ink">Route management</h2>
        <p className="mt-2 text-sm text-slate-600">Create and update bus routes with a single admin workflow.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Route number</label>
            <input value={routeNumber} onChange={(e) => setRouteNumber(e.target.value)} className="w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none" />
          </div>
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Route name</label>
            <input value={routeName} onChange={(e) => setRouteName(e.target.value)} className="w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none" />
          </div>
        </div>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <button onClick={handleSave} className="rounded-3xl bg-brand-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-700">{selectedId ? 'Update route' : 'Add route'}</button>
          <button onClick={reset} className="rounded-3xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700">Clear</button>
        </div>
        {message && <div className="mt-4 rounded-3xl bg-brand-50 p-3 text-sm text-brand-700">{message}</div>}
      </div>

      <section className="rounded-3xl bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-black text-ink">Route list</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-left text-sm text-slate-700">
            <thead className="border-b border-slate-200 text-slate-500">
              <tr>
                <th className="px-4 py-3">Number</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Active</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {routes.map((route) => (
                <tr key={route.id} className="border-b border-slate-100">
                  <td className="px-4 py-4 font-semibold text-ink">{route.routeNumber}</td>
                  <td className="px-4 py-4">{route.routeName}</td>
                  <td className="px-4 py-4">{route.active ? 'Yes' : 'No'}</td>
                  <td className="px-4 py-4 space-x-2">
                    <button onClick={() => handleEdit(route)} className="rounded-2xl bg-blue-500 px-3 py-2 text-xs font-bold text-white">Edit</button>
                    <button onClick={async () => { await transitApi.deleteAdminRoute(route.id); await loadRoutes(); }} className="rounded-2xl bg-slate-200 px-3 py-2 text-xs font-bold text-slate-700">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
