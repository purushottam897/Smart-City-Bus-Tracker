import { Bell, CheckCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import PageHeader from '../components/PageHeader';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { markAllRead } from '../store/store';

export default function Notifications() {
  const dispatch = useAppDispatch();
  const notifications = useAppSelector((state) => state.notifications);

  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
      <PageHeader
        title="Notifications"
        description="The primary notification experience now lives in the floating navbar drawer; this page remains a full archive."
        action={
          <button onClick={() => dispatch(markAllRead())} className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-brand-500 to-aqua px-5 py-3 font-black text-white shadow-glow">
            <CheckCheck size={18} /> Mark all read
          </button>
        }
      />
      <div className="grid gap-4 lg:grid-cols-3">
        {notifications.map((notification) => (
          <motion.div key={notification.id} whileHover={{ y: -6 }} className="rounded-3xl bg-white/85 p-5 shadow-soft backdrop-blur">
            <span className={`grid h-12 w-12 place-items-center rounded-2xl ${notification.unread ? 'bg-brand-50 text-brand-600' : 'bg-slate-100 text-slate-500'}`}>
              <Bell size={20} />
            </span>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <h2 className="font-display text-xl font-black text-ink">{notification.title}</h2>
              {notification.unread && <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-black text-red-700">Unread</span>}
            </div>
            <p className="mt-2 text-sm leading-6 text-slate-500">{notification.body}</p>
            <p className="mt-4 text-xs font-black uppercase tracking-widest text-brand-600">{notification.time}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
