import { useEffect, useState } from 'react';
import { transitApi } from '../services/api';

export default function AdminFeedback() {
  const [feedback, setFeedback] = useState<any[]>([]);
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    const load = async () => {
      setFeedback(await transitApi.getAdminFeedback());
    };
    load();
  }, []);

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-slate-100 p-6 shadow-sm">
        <h2 className="text-2xl font-black text-ink">Feedback review</h2>
        <p className="mt-2 text-sm text-slate-600">View open reports submitted by riders and prioritize incidents.</p>
        {statusMessage && <div className="mt-4 rounded-3xl bg-brand-50 p-3 text-sm text-brand-700">{statusMessage}</div>}
      </div>

      <section className="rounded-3xl bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-black text-ink">Rider reports</h2>
        <div className="mt-5 overflow-x-auto">
          <table className="min-w-full text-left text-sm text-slate-700">
            <thead className="border-b border-slate-200 text-slate-500">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Route</th>
                <th className="px-4 py-3">Message</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {feedback.map((item) => (
                <tr key={item.id} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="px-4 py-4 font-semibold text-ink">{item.name}</td>
                  <td className="px-4 py-4">{item.email}</td>
                  <td className="px-4 py-4">{item.routeName ?? 'General'}</td>
                  <td className="px-4 py-4">{item.message}</td>
                  <td className="px-4 py-4 text-sm font-bold text-brand-600">{item.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
