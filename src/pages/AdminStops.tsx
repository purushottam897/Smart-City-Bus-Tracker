import { useEffect, useState } from 'react';
import { transitApi } from '../services/api';

export default function AdminStops() {
  const [stops, setStops] = useState<any[]>([]);
  const [stopName, setStopName] = useState('');
  const [normalizedName, setNormalizedName] = useState('');
  const [area, setArea] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const loadStops = async () => {
    const data = await transitApi.getAdminStops();
    setStops(data);
  };

  useEffect(() => {
    loadStops();
  }, []);

  const saveStop = async () => {
    await transitApi[selectedId ? 'updateAdminStop' : 'createAdminStop'](selectedId ?? '', {
      stopName,
      normalizedName,
      area,
      latitude: Number(latitude),
      longitude: Number(longitude),
      active: true,
    });
    await loadStops();
    setSelectedId(null);
    setStopName('');
    setNormalizedName('');
    setArea('');
    setLatitude('');
    setLongitude('');
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-slate-100 p-6 shadow-sm">
        <h2 className="text-2xl font-black text-ink">Stop management</h2>
        <p className="mt-2 text-sm text-slate-600">Maintain stop names, geo-coordinates, and active service status.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Stop name</label>
            <input value={stopName} onChange={(e) => setStopName(e.target.value)} className="w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none" />
          </div>
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Normalized name</label>
            <input value={normalizedName} onChange={(e) => setNormalizedName(e.target.value)} className="w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none" />
          </div>
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Area</label>
            <input value={area} onChange={(e) => setArea(e.target.value)} className="w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none" />
          </div>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Latitude</label>
            <input value={latitude} onChange={(e) => setLatitude(e.target.value)} className="w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none" />
          </div>
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Longitude</label>
            <input value={longitude} onChange={(e) => setLongitude(e.target.value)} className="w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none" />
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          <button onClick={saveStop} className="rounded-3xl bg-brand-600 px-5 py-3 text-sm font-bold text-white hover:bg-brand-700">{selectedId ? 'Update stop' : 'Add stop'}</button>
          <button onClick={() => { setSelectedId(null); setStopName(''); setNormalizedName(''); setArea(''); setLatitude(''); setLongitude(''); }} className="rounded-3xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700">Reset</button>
        </div>
      </div>

      <section className="rounded-3xl bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-black text-ink">Stops directory</h2>
        <div className="mt-5 overflow-x-auto">
          <table className="min-w-full text-left text-sm text-slate-700">
            <thead className="border-b border-slate-200 text-slate-500">
              <tr>
                <th className="px-4 py-3">Stop name</th>
                <th className="px-4 py-3">Area</th>
                <th className="px-4 py-3">Coordinates</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {stops.map((stop) => (
                <tr key={stop.id} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="px-4 py-4 font-semibold text-ink">{stop.stopName}</td>
                  <td className="px-4 py-4">{stop.area}</td>
                  <td className="px-4 py-4">{stop.latitude}, {stop.longitude}</td>
                  <td className="px-4 py-4 space-x-2">
                    <button onClick={() => {
                      setSelectedId(stop.id);
                      setStopName(stop.stopName);
                      setNormalizedName(stop.normalizedName);
                      setArea(stop.area);
                      setLatitude(String(stop.latitude));
                      setLongitude(String(stop.longitude));
                    }} className="rounded-2xl bg-blue-500 px-3 py-2 text-xs font-bold text-white">Edit</button>
                    <button onClick={async () => { await transitApi.deleteAdminStop(stop.id); await loadStops(); }} className="rounded-2xl bg-slate-200 px-3 py-2 text-xs font-bold text-slate-700">Delete</button>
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
