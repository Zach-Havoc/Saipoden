import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

const projects = [
  {
    title: 'E-Commerce Platform API',
    description: 'A scalable RESTful API built with Node.js and Express for a multi-vendor e-commerce platform. Features JWT authentication, Stripe payment integration, and a MongoDB database architecture.',
    tech: ['Node.js', 'Express', 'MongoDB', 'JWT', 'Stripe'],
    github: '#',
    demo: '#',
  },
  {
    title: 'Enterprise Network Simulation',
    description: 'A comprehensive Packet Tracer topology featuring multi-area OSPF, VLAN routing, and robust access control lists (ACLs) to simulate a modern enterprise environment.',
    tech: ['Packet Tracer', 'Cisco IOS', 'OSPF', 'VLAN'],
    github: '#',
    demo: '#',
  },
  {
    title: 'Real-time Dashboard UI',
    description: 'A high-performance React dashboard consuming WebSockets to display live analytics. Built with Tailwind CSS and Framer Motion for complex data visualizations.',
    tech: ['React', 'Next.js', 'Tailwind', 'WebSockets'],
    github: '#',
    demo: '#',
  },
  {
    title: 'Ubuntu Server Infrastructure',
    description: 'Automated deployment of a secure Linux server environment with Nginx reverse proxy, UFW firewall rules, and containerized application hosting via Docker.',
    tech: ['Ubuntu', 'Bash', 'Docker', 'Nginx'],
    github: '#',
    demo: '#',
  },
  {
    title: 'Student Management System',
    description: 'A full-stack application utilizing Laravel MVC architecture, Eloquent ORM relationships, and role-based access control for seamless data operations.',
    tech: ['PHP', 'Laravel', 'MySQL', 'Tailwind'],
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
