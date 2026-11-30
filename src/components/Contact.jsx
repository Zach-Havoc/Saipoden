import { motion } from 'framer-motion';
import { FiMail, FiGithub, FiLinkedin, FiArrowRight } from 'react-icons/fi';

const meta = [
  { value: 'Open to work',   accent: true  },
  { value: 'Information Technology'         },
  { value: 'Net & Web Dev'                  },
  { value: 'Philippines'                    },
];

export default function Contact() {
  return (
    <section
      id="contact"
      style={{ background: 'var(--bg-surf)', borderTop: '1px solid var(--line)' }}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12">

        {/* Display heading */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="font-display font-bold text-ink uppercase leading-[0.88] tracking-wide pt-20 pb-10"
          style={{ fontSize: 'clamp(3.2rem, 8.5vw, 8rem)' }}
        >
          Let's work<br />together.
        </motion.h2>

        {/* Metadata strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
          className="flex overflow-x-auto"
          style={{ borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}
        >
          {meta.map(({ value, accent }, i) => (
            <div
              key={i}
              className="flex-1 min-w-max px-6 md:px-8 py-4 flex items-center"
              style={{
                borderRight: i < meta.length - 1 ? '1px solid var(--line)' : 'none',
              }}
            >
              {accent && (
                <span
                  className="w-1.5 h-1.5 shrink-0 mr-2.5"
                  style={{ background: 'var(--accent)' }}
                />
              )}
              <span
                className="text-sm font-medium whitespace-nowrap"
                style={{ color: accent ? 'var(--accent)' : 'var(--text-2)' }}
              >
                {value}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Action row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.23, 1, 0.32, 1] }}
          className="flex flex-col md:flex-row md:items-start md:justify-between gap-10 py-14"
        >
          {/* Description */}
          <p className="text-[15px] text-ink-2 leading-relaxed max-w-sm">
            I'm open to entry-level IT opportunities, technical roles, and development projects. If you have something in mind or think my skills could be useful to your team, feel free to reach out.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row md:flex-col gap-3 md:items-end shrink-0">
            <a
              href="mailto:saipodenbanto403@gmail.com"
              className="btn-press group inline-flex items-center gap-2 bg-fire hover:bg-fire-2 text-white px-8 py-4 text-sm font-semibold tracking-wide uppercase"
            >
              <FiMail size={14} strokeWidth={2} />
              Say Hello
              <FiArrowRight
                className="group-hover:translate-x-0.5 transition-transform duration-200"
                size={13}
              />
            </a>

            <div className="flex gap-2">
              <a
                href="https://github.com/Zach-Havoc"
                target="_blank"
                rel="noreferrer"
                className="btn-press inline-flex items-center gap-2 px-5 py-4 text-xs font-semibold uppercase tracking-wide text-ink-2 hover:text-ink hover:bg-elev transition-colors duration-150"
                style={{ border: '1px solid var(--line-2)' }}
              >
                <FiGithub size={14} strokeWidth={1.75} />
                GitHub
              </a>
              <a
                href="https://linkedin.com/in/saipoden-banto"
                target="_blank"
                rel="noreferrer"
                className="btn-press inline-flex items-center gap-2 px-5 py-4 text-xs font-semibold uppercase tracking-wide text-ink-2 hover:text-ink hover:bg-elev transition-colors duration-150"
                style={{ border: '1px solid var(--line-2)' }}
              >
                <FiLinkedin size={14} strokeWidth={1.75} />
                LinkedIn
              </a>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
