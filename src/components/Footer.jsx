export default function Footer() {
  return (
    <footer
      className="py-6 px-6 md:px-12"
      style={{ background: 'var(--bg-surf)', borderTop: '1px solid var(--line)' }}
    >
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
        <span className="text-xs text-ink-3">
          &copy; {new Date().getFullYear()} Saipoden Banto. All rights reserved.
        </span>
        <a
          href="#"
          className="font-display text-sm font-bold text-fire hover:text-fire-2 tracking-wider uppercase transition-colors duration-150"
        >
          Saipoden.
        </a>
      </div>
    </footer>
  );
}
