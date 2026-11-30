import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import ResumeModal from './ResumeModal';

const skills = [
  'React', 'Next.js', 'Tailwind CSS', 'PHP', 'Laravel', 'Node.js',
  'Cisco IOS', 'VLANs', 'TCP/IP', 'Subnetting', 'Docker', 'Linux',
  'Git', 'Network Security', 'Python', 'MySQL', 'TypeScript',
];

const tickerItems = [...skills, ...skills];

export default function Hero() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <section className="relative min-h-screen flex flex-col pt-14 overflow-hidden bg-page">

      {/* Grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(var(--line) 1px, transparent 1px),
                            linear-gradient(90deg, var(--line) 1px, transparent 1px)`,
          backgroundSize: '72px 72px',
          opacity: 0.55,
        }}
      />

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none z-10"
        style={{ background: 'linear-gradient(to top, var(--bg), transparent)' }}
      />

      {/* Main content */}
      <div className="relative z-20 flex-1 flex flex-col justify-center px-6 md:px-12 max-w-7xl mx-auto w-full py-24">

        {/* Display name */}
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.23, 1, 0.32, 1] }}
          className="font-display font-bold text-ink uppercase leading-[0.88] tracking-wide"
          style={{ fontSize: 'clamp(4rem, 11.5vw, 11rem)' }}
        >
          Saipoden<br />Banto.
        </motion.h1>

        {/* Ruled divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.65, delay: 0.42, ease: [0.23, 1, 0.32, 1] }}
          className="mt-10 mb-10 origin-left"
          style={{ height: '1px', background: 'var(--line-2)' }}
        />

        {/* Metadata row */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.58, ease: [0.23, 1, 0.32, 1] }}
          className="grid md:grid-cols-3 gap-8 md:gap-16 items-start"
        >
          {/* Subtitle */}
          <div>
            <p
              className="font-display font-semibold text-ink uppercase tracking-wide leading-snug"
              style={{ fontSize: 'clamp(1rem, 1.5vw, 1.25rem)' }}
            >
              Information Technology<br />Network &amp; Web Developer
            </p>
          </div>

          {/* Description */}
          <div>
            <p className="text-ink-2 text-[14px] leading-relaxed max-w-sm">
              I work across networks, Linux systems, and web applications. From configuring network infrastructure to developing full-stack platforms, I enjoy working on the technical side of things and figuring out how everything fits together.
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap md:flex-col gap-3 md:items-start">
            <a
              href="#projects"
              className="btn-press group inline-flex items-center gap-2 bg-fire hover:bg-fire-2 text-white px-7 py-3 text-sm font-semibold tracking-wide uppercase"
            >
              View Work
              <FiArrowRight
                className="group-hover:translate-x-0.5 transition-transform duration-200"
                size={14}
              />
            </a>
            <button
              onClick={() => setIsResumeOpen(true)}
              className="btn-press inline-flex items-center text-sm font-semibold tracking-wide uppercase px-7 py-3 text-ink-2 hover:text-ink transition-colors duration-150"
              style={{ border: '1px solid var(--line-2)' }}
            >
              Résumé
            </button>
          </div>
        </motion.div>
      </div>

      {/* Skills ticker */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.95 }}
        className="relative z-20 overflow-hidden shrink-0"
        style={{ borderTop: '1px solid var(--line)' }}
      >
        <div
          className="flex py-3.5 w-max"
          style={{ animation: 'hero-ticker 32s linear infinite' }}
        >
          {tickerItems.map((skill, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-5 px-5 text-[11px] font-semibold uppercase tracking-widest text-ink-3 whitespace-nowrap select-none"
            >
              {skill}
              <span style={{ color: 'var(--accent)', fontSize: '10px' }}>◆</span>
            </span>
          ))}
        </div>
      </motion.div>

      <style>{`
        @keyframes hero-ticker {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .hero-ticker-wrap:hover > div { animation-play-state: paused; }
      `}</style>

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </section>
  );
}
