import { ArrowRight, BusFront, Clock, MapPinned, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import TransitMap from '../components/TransitMap';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-ink text-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5">
        <Link to="/" className="flex items-center gap-3 font-display text-lg font-black">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-aqua shadow-glow">
            <BusFront size={23} />
          </span>
          Smart City Bus Tracker
        </Link>
        <Link to="/dashboard" className="rounded-2xl bg-white px-5 py-3 text-sm font-black text-ink shadow-glow">
          Open Dashboard
        </Link>
      </nav>

      <section className="relative mx-auto grid max-w-7xl gap-10 px-4 py-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-brand-500/25 blur-3xl" />
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="relative">
          <p className="font-black uppercase tracking-[0.22em] text-blue-100">Vijayawada transit platform</p>
          <h1 className="mt-4 font-display text-5xl font-black leading-tight md:text-[64px]">Premium live bus intelligence for the city.</h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-300">
            Search routes, track moving buses, monitor arrivals, and operate a modern transport dashboard powered by Vijayawada mock data.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/dashboard" className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-brand-500 to-aqua px-6 py-4 font-black text-white shadow-glow">
              Launch platform <ArrowRight size={18} />
            </Link>
            <Link to="/tracking" className="rounded-2xl border border-white/20 bg-white/10 px-6 py-4 font-black text-white backdrop-blur">
              View live map
            </Link>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {[
              { icon: Clock, label: 'ETA intelligence' },
              { icon: MapPinned, label: 'Animated map' },
              { icon: ShieldCheck, label: 'Admin analytics' },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="rounded-3xl border border-white/10 bg-white/10 p-4 backdrop-blur">
                <Icon className="text-aqua" />
                <p className="mt-3 font-black">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="relative overflow-hidden rounded-[36px] border border-white/10 bg-white/10 p-3 shadow-glass">
          <TransitMap compact />
        </motion.div>
      </section>
    </div>
  );
}
