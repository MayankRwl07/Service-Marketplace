import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function ServiceCard({ service }) {
  const image = service.images?.[0]?.url;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="rounded-2xl border border-[var(--color-line)] bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow"
    >
      <Link to={`/services/${service._id}`}>
        <div className="h-40 bg-slate-100 flex items-center justify-center overflow-hidden">
          {image ? (
            <img src={image} alt={service.title} className="w-full h-full object-cover" />
          ) : (
            <span className="text-slate-400 text-sm">No image</span>
          )}
        </div>
        <div className="p-4">
          <span className="text-xs uppercase tracking-wide text-[var(--color-primary)] font-semibold">
            {service.category}
          </span>
          <h3 className="font-display text-lg mt-1 mb-1 text-[var(--color-ink)]">{service.title}</h3>
          <p className="text-sm text-slate-500 line-clamp-2 mb-3">{service.description}</p>
          <div className="flex items-center justify-between">
            <span className="font-semibold text-[var(--color-ink)]">${service.price?.toFixed(2)}</span>
            <span className="text-xs text-slate-400">
              &#9733; {service.rating?.toFixed(1) || 'New'} {service.numReviews ? `(${service.numReviews})` : ''}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
