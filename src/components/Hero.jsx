import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import ResumeModal from './ResumeModal';

export default function Hero() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center pt-14 px-6 md:px-12 overflow-hidden bg-page">
      {/* Subtle warm grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-60"
        style={{
          backgroundImage: `linear-gradient(var(--line) 1px, transparent 1px),
                            linear-gradient(90deg, var(--line) 1px, transparent 1px)`,
          backgroundSize: '72px 72px',
        }}
      />
      {/* Fade to bg at bottom */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{ background: 'linear-gradient(to top, var(--bg), transparent)' }}
      />

      <div className="w-full max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10 py-20 md:py-0">

        {/* Left — text */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="flex flex-col gap-7"
        >
          <h1
            className="font-display text-6xl md:text-8xl font-bold text-ink leading-[0.9] tracking-wide uppercase"
          >
            Saipoden<br />Banto.
          </h1>

          <p className="text-xl md:text-2xl text-ink-2 font-light leading-snug max-w-sm">
            BSIT Student &mdash; Network&nbsp;&amp;&nbsp;Web&nbsp;Developer
          </p>

          <p className="text-ink-2 max-w-md leading-relaxed text-[15px]">
            Aspiring network engineer passionate about infrastructure, systems, and modern web technologies. Building the bridge between robust backends and elegant interfaces.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href="#projects"
              className="btn-press group inline-flex items-center gap-2 bg-fire hover:bg-fire-2 text-white px-7 py-3 text-sm font-semibold tracking-wide uppercase"
            >
              View Work
              <FiArrowRight className="group-hover:translate-x-0.5 transition-transform duration-200" size={14} />
            </a>
            <button
              onClick={() => setIsResumeOpen(true)}
              className="btn-press inline-flex items-center gap-2 text-sm font-semibold tracking-wide uppercase px-7 py-3 text-ink-2 hover:text-ink transition-colors duration-150"
              style={{ border: '1px solid var(--line-2)' }}
            >
              Résumé
            </button>
          </div>
        </motion.div>

        {/* Right — terminal */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
          className="hidden md:block"
        >
          <div
            className="shadow-sm"
            style={{
              background: 'var(--bg-surf)',
              border: '1px solid var(--line)',
              transform: 'rotate(1deg)',
              transition: 'transform 500ms cubic-bezier(0.23, 1, 0.32, 1)',
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'rotate(0deg)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'rotate(1deg)'}
          >
            {/* Title bar */}
            <div
              className="flex items-center justify-between px-4 py-3"
              style={{ background: 'var(--bg-elev)', borderBottom: '1px solid var(--line)' }}
            >
              <div className="flex gap-1.5">
                <span className="w-3 h-3 bg-red-400" />
                <span className="w-3 h-3 bg-yellow-400" />
                <span className="w-3 h-3 bg-green-500" />
              </div>
              <span className="text-xs font-mono text-ink-3">bash — 80×24</span>
            </div>

            {/* Terminal body */}
            <div className="p-6 font-mono text-[13px] leading-relaxed space-y-1.5">
              <p>
                <span className="text-fire">❯</span>{' '}
                <span className="text-ink-2">whoami</span>
              </p>
              <p className="text-ink pl-4">
                saipoden_banto{' '}
                <span className="text-ink-3"># BSIT · 3rd year</span>
              </p>

              <p className="pt-1">
                <span className="text-fire">❯</span>{' '}
                <span className="text-ink-2">cat skills.txt</span>
              </p>
              <div className="pl-4 space-y-0.5">
                <p><span className="text-yellow-600 dark:text-yellow-400">frontend</span><span className="text-ink-3">:</span> <span className="text-ink-2">React, Next.js, Tailwind</span></p>
                <p><span className="text-green-700 dark:text-green-400">backend </span><span className="text-ink-3">:</span> <span className="text-ink-2">PHP, Laravel, Node.js</span></p>
                <p><span className="text-fire">network </span><span className="text-ink-3">:</span> <span className="text-ink-2">Cisco IOS, VLANs, TCP/IP</span></p>
                <p><span className="text-ink-3">devops  </span><span className="text-ink-3">:</span> <span className="text-ink-2">Docker, Linux, Git</span></p>
              </div>

              <p className="pt-1">
                <span className="text-fire">❯</span>{' '}
                <span className="text-ink-2">systemctl start career</span>
              </p>
              <p className="pl-4 text-ink-3">
                Listening on port <span className="text-fire">3000</span>...{' '}
                <span className="text-green-700 dark:text-green-400">[OK]</span>
              </p>
              <p className="pl-4 text-ink-3">
                Open to opportunities{' '}
                <span className="text-green-700 dark:text-green-400">[OK]</span>
              </p>
              <p className="pt-1 text-fire animate-pulse">█</p>
            </div>
          </div>
        </motion.div>

      </div>

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </section>
  );
}
