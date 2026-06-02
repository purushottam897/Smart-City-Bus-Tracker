import type { BusStatus } from '../types/transit';

const styles: Record<BusStatus, string> = {
  'On time': 'bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200',
  Delayed: 'bg-red-100 text-red-700 ring-1 ring-red-200',
  Crowded: 'bg-amber-100 text-amber-700 ring-1 ring-amber-200',
  Arriving: 'bg-blue-100 text-blue-700 ring-1 ring-blue-200',
};

export default function StatusBadge({ status }: { status: BusStatus }) {
  return <span className={`rounded-full px-3 py-1 text-xs font-extrabold ${styles[status]}`}>{status}</span>;
}
