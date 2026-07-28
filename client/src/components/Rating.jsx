export default function Rating({ value = 0, count }) {
  const stars = [1, 2, 3, 4, 5];
  return (
    <span className="inline-flex items-center gap-1 text-sm">
      <span className="text-[var(--color-accent)]">
        {stars.map((s) => (s <= Math.round(value) ? '\u2605' : '\u2606')).join('')}
      </span>
      {count !== undefined && <span className="text-slate-400">({count})</span>}
    </span>
  );
}
