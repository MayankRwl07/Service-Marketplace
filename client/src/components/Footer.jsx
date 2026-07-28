export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-line)] bg-white mt-24">
      <div className="max-w-6xl mx-auto px-5 py-10 flex flex-col md:flex-row justify-between gap-6 text-sm text-slate-500">
        <p className="font-display text-lg text-[var(--color-ink)]">ServiceHub</p>
        <p>Built for the UCT internship program &mdash; a multi-merchant service marketplace.</p>
        <p>&copy; {new Date().getFullYear()} ServiceHub. All rights reserved.</p>
      </div>
    </footer>
  );
}
