export default function StatCard({ label, value, accent = false }) {
  return (
    <div className="rounded-2xl border border-[var(--color-line)] bg-white p-5">
      <p className="text-xs uppercase tracking-wide text-slate-400 mb-2">{label}</p>
      <p className={`font-display text-3xl ${accent ? 'text-[var(--color-accent)]' : 'text-[var(--color-ink)]'}`}>{value}</p>
    </div>
  );
}
