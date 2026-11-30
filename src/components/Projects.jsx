import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

const projects = [
  {
    title: 'SportAxis — Sports Office Management Platform',
    label: 'Capstone · Production',
    description: 'Led a three-member team to build and deploy a production platform used by committee scorers to manage live intramural games. Full stack: Laravel REST API, React web frontend, Expo React Native mobile app, and TiDB/MySQL. Features live scoring, real-time WebSockets, elimination brackets, athlete eligibility, and GitHub Actions CI/CD to a Hostinger VPS.',
    tech: ['Laravel', 'React', 'React Native', 'TiDB', 'OCR', 'MySQL', 'WebSockets', 'Docker', 'GitHub Actions'],
    github: 'https://github.com/Zach-Havoc',
    demo: 'https://sportaxis-bsuarasof.com',
  },
  {
    title: 'Barangay Facility & Equipment Reservation System',
    label: 'Web Application',
    description: 'A reservation platform where verified residents can check availability and request barangay facilities and equipment, including courts, halls, chairs, and tents. Provides request tracking from approval through pickup and return, reducing the need for residents to visit the barangay hall.',
    tech: ['PHP', 'Laravel', 'MySQL', 'Tailwind CSS'],
    github: '#',
    demo: 'https://barangay-reparo-nasugbu.page.gd/',
  },
  {
    title: 'NasShop — E-Commerce Web Application',
    label: 'Web Application',
    description: 'Developed product listings, shopping cart, and order management features with relational database integration for product and transaction records.',
    tech: ['PHP', 'Laravel', 'MySQL', 'JavaScript'],
    github: '#',
    demo: '#',
  },
  {
    title: 'PassGuard — Password Strength Checker',
    label: 'Tool',
    description: 'A tool that evaluates password strength using length, character diversity, and commonly used patterns to encourage stronger credential practices.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    github: '#',
    demo: '#',
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-28 px-6 md:px-12"
      style={{ background: 'var(--bg-surf)', borderTop: '1px solid var(--line)' }}
    >
      <div className="max-w-5xl mx-auto">

        <div className="mb-14">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-ink tracking-wide uppercase">Work</h2>
        </div>

        <div className="space-y-4">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: [0.23, 1, 0.32, 1] }}
              className="group"
              style={{
                background: 'var(--bg)',
                border: '1px solid var(--line)',
                transition: 'border-color 200ms ease',
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--line)'}
            >
              <div className="flex flex-col md:flex-row md:items-start gap-6 p-6">

                {/* Content */}
                <div className="flex-1 min-w-0">
                  {project.label && (
                    <span
                      className="inline-block text-[10px] font-semibold uppercase tracking-widest px-2 py-0.5 mb-2"
                      style={{ color: 'var(--accent)', background: 'var(--accent-muted)', border: '1px solid var(--accent)' }}
                    >
                      {project.label}
                    </span>
                  )}
                  <h3 className="text-base font-semibold text-ink mb-2 tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-[14px] text-ink-2 leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-medium text-ink-3 px-2.5 py-1 uppercase tracking-wide"
                        style={{ background: 'var(--bg-surf)', border: '1px solid var(--line)' }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Links */}
                <div className="flex md:flex-col gap-3 md:pt-0.5 shrink-0">
                  <a
                    href={project.github}
                    className="btn-press p-2 text-ink-3 hover:text-fire transition-colors duration-150"
                    aria-label="GitHub"
                  >
                    <FiGithub size={18} strokeWidth={1.5} />
                  </a>
                  <a
                    href={project.demo}
                    className="btn-press p-2 text-ink-3 hover:text-fire transition-colors duration-150"
                    aria-label="Live demo"
                  >
                    <FiExternalLink size={18} strokeWidth={1.5} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
