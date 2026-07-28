import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import * as serviceService from '../../services/serviceService';
import ServiceCard from '../../components/ServiceCard';
import SkeletonCard from '../../components/SkeletonCard';

const categories = [
  { name: 'Home Cleaning', icon: '🧹' },
  { name: 'Plumbing', icon: '🔧' },
  { name: 'Electrical', icon: '💡' },
  { name: 'Salon & Spa', icon: '💇' },
  { name: 'Appliance Repair', icon: '🛠️' },
];

export default function Landing() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    serviceService
      .getServices({ limit: 6, sort: '-rating' })
      .then((data) => setServices(data.services))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <section className="bg-[var(--color-ink)] text-white">
        <div className="max-w-6xl mx-auto px-5 py-24 grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-block bg-white/10 text-xs font-medium px-3 py-1 rounded-full mb-4 tracking-wide uppercase">
              Trusted local professionals
            </span>
            <h1 className="font-display text-4xl md:text-5xl leading-tight mb-5">
              Book vetted home services from merchants near you.
            </h1>
            <p className="text-slate-300 mb-8 max-w-md">
              Cleaning, repairs, salon visits and more &mdash; browse real merchant listings,
              compare ratings, and pay securely in a few taps.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/services" className="bg-[var(--color-accent)] px-6 py-3 rounded-full font-medium hover:opacity-90 transition-opacity">
                Browse services
              </Link>
              <Link to="/register" className="border border-white/30 px-6 py-3 rounded-full font-medium hover:bg-white/10 transition-colors">
                Become a merchant
              </Link>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="grid grid-cols-2 gap-4"
          >
            {categories.slice(0, 4).map((c) => (
              <div key={c.name} className="bg-white/5 border border-white/10 rounded-2xl p-5">
                <span className="text-3xl">{c.icon}</span>
                <p className="mt-3 font-medium text-sm">{c.name}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 py-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl">Top rated services</h2>
          <Link to="/services" className="text-sm text-[var(--color-primary)] font-medium">View all &rarr;</Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
            : services.map((s) => <ServiceCard key={s._id} service={s} />)}
        </div>
      </section>

      <section className="bg-white border-y border-[var(--color-line)]">
        <div className="max-w-6xl mx-auto px-5 py-16">
          <h2 className="font-display text-2xl mb-8">Popular categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {categories.map((c) => (
              <Link
                key={c.name}
                to={`/services?category=${encodeURIComponent(c.name)}`}
                className="border border-[var(--color-line)] rounded-2xl p-5 text-center hover:border-[var(--color-primary)] transition-colors"
              >
                <span className="text-3xl">{c.icon}</span>
                <p className="mt-2 text-sm font-medium">{c.name}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
