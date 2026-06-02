import type { LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';

interface StatCardProps {
  label: string;
  value: string;
  detail: string;
  icon: LucideIcon;
}

export default function StatCard({ label, value, detail, icon: Icon }: StatCardProps) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className="group relative overflow-hidden rounded-2xl border border-white/70 bg-white/80 p-5 shadow-soft backdrop-blur-xl"
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-500 via-aqua to-success" />
      <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-brand-500/10 blur-2xl transition group-hover:bg-aqua/20" />
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-bold text-slate-500">{label}</p>
          <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-2 font-display text-4xl font-black text-ink">
            {value}
          </motion.p>
        </div>
        <span className="rounded-2xl bg-gradient-to-br from-brand-500 to-aqua p-3 text-white shadow-glow">
          <Icon size={22} />
        </span>
      </div>
      <div className="mt-5 flex h-9 items-end gap-1">
        {[36, 58, 44, 72, 62, 88, 76].map((height, index) => (
          <span key={index} className="flex-1 rounded-t bg-gradient-to-t from-brand-500 to-aqua opacity-80" style={{ height: `${height}%` }} />
        ))}
      </div>
      <p className="mt-4 text-sm font-medium text-slate-500">{detail}</p>
    </motion.div>
  );
}
