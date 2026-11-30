import { motion } from 'framer-motion';

const focusAreas = [
  'Network Architecture & Routing',
  'Linux & Windows Administration',
  'Full-Stack Web Development',
  'Security & Troubleshooting',
];

export default function About() {
  return (
    <section
      id="about"
      className="py-28 px-6 md:px-12"
      style={{ borderTop: '1px solid var(--line)' }}
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="grid md:grid-cols-5 gap-14 items-start">

            {/* Text */}
            <div className="md:col-span-3 space-y-6">
              <h2 className="font-display text-4xl md:text-5xl font-bold text-ink leading-tight tracking-wide uppercase">
                Building systems,<br />one layer at a time.
              </h2>

              <div className="space-y-4 text-ink-2 text-[15px] leading-relaxed">
                <p>
                  I'm <strong className="text-ink font-semibold">Saipoden</strong>, a fourth-year Bachelor of Science in Information Technology student majoring in Network Technology at Batangas State University, and a PhilNITS IT Passport Examination passer.
                </p>
                <p>
                  My work covers different areas of IT, including network configuration, Linux administration, system troubleshooting, and web development. I've worked with technologies such as Laravel, React, MySQL, Cisco networking tools, and Linux.
                </p>
                <p>
                  One of my biggest projects is SportAxis, a web and mobile platform I helped build and lead. It's now running in production and being used to manage actual university intramural games.
                </p>
                <p>
                  I spend much of my time building projects, working in labs, testing configurations, and learning technologies beyond the classroom.
                </p>
              </div>
            </div>

            {/* Focus panel */}
            <div
              className="md:col-span-2 p-6"
              style={{
                background: 'var(--bg-surf)',
                border: '1px solid var(--line)',
                borderTop: '2px solid var(--accent)',
              }}
            >
              <h3
                className="text-xs font-semibold uppercase tracking-widest text-ink-3 mb-5 pb-4"
                style={{ borderBottom: '1px solid var(--line)' }}
              >
                Core Focus
              </h3>
              <ul className="space-y-2.5">
                {focusAreas.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-ink-2">
                    <span
                      className="w-1 h-1 shrink-0"
                      style={{ backgroundColor: 'var(--accent)' }}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
