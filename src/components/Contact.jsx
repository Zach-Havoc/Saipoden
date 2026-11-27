import { motion } from 'framer-motion';
import { FiMail, FiGithub, FiLinkedin } from 'react-icons/fi';

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-32 px-6 md:px-12"
      style={{ background: 'var(--bg)', borderTop: '1px solid var(--line)' }}
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="flex flex-col md:flex-row md:items-end gap-14">

            {/* Main CTA */}
            <div className="flex-1">
              <h2 className="font-display text-4xl md:text-6xl font-bold text-ink leading-tight tracking-wide uppercase mb-6">
                Let's work<br />together.
              </h2>
              <p className="text-[15px] text-ink-2 max-w-md leading-relaxed mb-10">
                Whether you have a project idea, an opportunity, or just want to say hi — I'll get back to you. Currently open to new roles and collaborations.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="mailto:saipoden@example.com"
                  className="btn-press inline-flex items-center gap-2 bg-fire hover:bg-fire-2 text-white px-8 py-3.5 text-sm font-semibold tracking-wide uppercase"
                >
                  <FiMail size={15} strokeWidth={2} />
                  Say Hello
                </a>

                <div className="flex gap-2">
                  <a
                    href="#"
                    className="btn-press p-3 text-ink-3 hover:text-fire transition-colors duration-150"
                    style={{ border: '1px solid var(--line)' }}
                    aria-label="GitHub"
                  >
                    <FiGithub size={18} strokeWidth={1.5} />
                  </a>
                  <a
                    href="#"
                    className="btn-press p-3 text-ink-3 hover:text-fire transition-colors duration-150"
                    style={{ border: '1px solid var(--line)' }}
                    aria-label="LinkedIn"
                  >
                    <FiLinkedin size={18} strokeWidth={1.5} />
                  </a>
                </div>
              </div>
            </div>

            {/* Meta column */}
            <div
              className="hidden md:block shrink-0 w-52 p-5 self-stretch"
              style={{ background: 'var(--bg-surf)', border: '1px solid var(--line)', borderTop: '2px solid var(--accent)' }}
            >
              <dl className="space-y-4">
                {[
                  ['Status',   'Open to work'],
                  ['Role',     'BSIT Student'],
                  ['Focus',    'Net & Web Dev'],
                  ['Location', 'Philippines'],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-[10px] font-semibold uppercase tracking-widest text-ink-3 mb-0.5">{label}</dt>
                    <dd className="text-sm text-ink-2">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
