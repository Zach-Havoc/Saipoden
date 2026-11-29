import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSun, FiMoon, FiMonitor, FiMenu, FiX } from 'react-icons/fi';
import { useTheme } from '../ThemeContext';

const themes = ['system', 'light', 'dark'];
const themeIcons = { light: FiSun, dark: FiMoon, system: FiMonitor };

const navLinks = [
  { href: '#about',           label: 'About' },
  { href: '#projects',        label: 'Work' },
  { href: '#skills',          label: 'Stack' },
  { href: '#certifications',  label: 'Certs' },
  { href: '#labs',            label: 'Lab' },
];

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [menuOpen, setMenuOpen]       = useState(false);
  const [themeOpen, setThemeOpen]     = useState(false);
  const Icon = themeIcons[theme];

  const cycleTheme = () => {
    setTheme(themes[(themes.indexOf(theme) + 1) % themes.length]);
    setThemeOpen(false);
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
      className="fixed w-full z-50 top-0"
      style={{ backgroundColor: 'var(--bg)', borderBottom: '1px solid var(--line)' }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-14 flex items-center justify-between">

        {/* Logo */}
        <a
          href="#"
          className="font-display text-fire font-bold text-lg tracking-wider uppercase hover:text-fire-2 transition-colors duration-150"
        >
          Saipoden.
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center h-14">
          {navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="nav-link h-14 flex items-center px-5 text-sm font-medium text-ink-2 hover:text-ink transition-colors duration-150"
            >
              {label}
            </a>
          ))}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2">

          {/* Theme toggle */}
          <div className="relative">
            <button
              onClick={() => setThemeOpen(!themeOpen)}
              className="p-2 text-ink-3 hover:text-ink-2 transition-colors duration-150"
              aria-label="Change theme"
            >
              <Icon size={16} strokeWidth={1.75} />
            </button>

            {themeOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setThemeOpen(false)} />
                <div
                  className="absolute right-0 top-full mt-1 w-32 z-50 py-1"
                  style={{ background: 'var(--bg-surf)', border: '1px solid var(--line)' }}
                >
                  {themes.map((t) => {
                    const TIcon = themeIcons[t];
                    const label = t.charAt(0).toUpperCase() + t.slice(1);
                    return (
                      <button
                        key={t}
                        onClick={() => { setTheme(t); setThemeOpen(false); }}
                        className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-medium transition-colors duration-100"
                        style={{
                          color: theme === t ? 'var(--accent)' : 'var(--text-2)',
                          backgroundColor: theme === t ? 'var(--accent-muted)' : 'transparent',
                        }}
                      >
                        <TIcon size={13} />
                        {label}
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>

          <a
            href="#contact"
            className="hidden sm:flex btn-press items-center gap-1.5 bg-fire hover:bg-fire-2 text-white text-xs font-semibold tracking-wide px-5 py-2 uppercase"
          >
            Hire Me
          </a>

          {/* Mobile burger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 text-ink-2 hover:text-ink transition-colors duration-150"
            aria-label="Toggle menu"
          >
            {menuOpen ? <FiX size={18} /> : <FiMenu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div style={{ borderTop: '1px solid var(--line)', background: 'var(--bg)' }}>
          {navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="block px-6 py-3.5 text-sm font-medium text-ink-2 hover:text-ink hover:bg-surf transition-colors duration-100"
              style={{ borderBottom: '1px solid var(--line)' }}
            >
              {label}
            </a>
          ))}
          <div className="p-4">
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="btn-press flex justify-center bg-fire hover:bg-fire-2 text-white text-xs font-semibold tracking-wide py-3 uppercase"
            >
              Hire Me
            </a>
          </div>
        </div>
      )}
    </motion.nav>
  );
}
