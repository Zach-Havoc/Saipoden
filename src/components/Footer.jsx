export default function Footer() {
  return (
    <footer className="py-8 text-center border-t border-slate-800/50">
      <p className="text-slate-500 font-mono text-xs md:text-sm transition-colors hover:text-brand-accent cursor-default">
        Designed & Built by <span className="text-white">Saipoden Banto</span> &copy; {new Date().getFullYear()}
      </p>
    </footer>
  );
}
