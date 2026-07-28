export default function Loader({ full = false }) {
  return (
    <div className={full ? 'min-h-[60vh] flex items-center justify-center' : 'flex items-center justify-center py-10'}>
      <div className="h-8 w-8 rounded-full border-2 border-[var(--color-line)] border-t-[var(--color-primary)] animate-spin" />
    </div>
  );
}
