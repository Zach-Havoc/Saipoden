import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

const projects = [
  {
    title: 'E-Commerce Platform API',
    description: 'A scalable RESTful API built with Node.js and Express for a multi-vendor e-commerce platform. Features JWT authentication, Stripe payment integration, and a MongoDB database architecture.',
    tech: ['Node.js', 'Express', 'MongoDB', 'JWT', 'Stripe'],
    github: '#',
    demo: '#'
  },
  {
    title: 'Enterprise Network Simulation',
    description: 'A comprehensive Packet Tracer topology featuring multi-area OSPF, VLAN routing, and robust access control lists (ACLs) to simulate a modern enterprise environment.',
    tech: ['Packet Tracer', 'Cisco IOS', 'OSPF', 'VLAN'],
    github: '#',
    demo: '#'
  },
  {
    title: 'Real-time Dashboard UI',
    description: 'A high-performance React dashboard consuming WebSockets to display live analytics. Built with Tailwind CSS and Framer Motion for complex data visualizations and interactive components.',
    tech: ['React', 'Next.js', 'Tailwind', 'WebSockets'],
    github: '#',
    demo: '#'
  },
  {
    title: 'Ubuntu Server Infrastructure',
    description: 'Automated deployment and configuration of a secure Linux server environment. Features Nginx reverse proxy, UFW firewall rules, and containerized application hosting via Docker.',
    tech: ['Ubuntu', 'Bash', 'Docker', 'Nginx'],
    github: '#',
    demo: '#'
  },
  {
    title: 'Student Management System',
    description: 'A full-stack student management application utilizing Laravel MVC architecture, Eloquent ORM relationships, and role-based access control for seamless data operations.',
    tech: ['PHP', 'Laravel', 'MySQL', 'Tailwind'],
    github: '#',
    demo: '#'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-sm font-mono text-brand-accent tracking-widest mb-4 uppercase">02. Selected Work</h3>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Featured Projects</h2>
        </motion.div>

        <div className="space-y-24">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className={`relative flex flex-col md:flex-row items-center gap-8 md:gap-12 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
            >
              {/* Abstract visual representation instead of a standard image */}
              <div className="w-full md:w-1/2 aspect-video glass-panel flex items-center justify-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-brand-darker/80 group-hover:bg-transparent transition-colors duration-500 z-10 mix-blend-overlay" />
                <div className={`absolute w-full h-full bg-gradient-to-br ${index % 2 === 0 ? 'from-brand-accent/20 to-blue-900/40' : 'from-indigo-500/20 to-purple-900/40'} opacity-50`} />
                <div className="font-mono text-4xl font-black text-white/10 tracking-tighter absolute -right-4 -bottom-4">
                  0{index + 1}
                </div>
                <div className="z-20 p-8 border border-white/5 rounded-lg bg-black/20 backdrop-blur-sm shadow-2xl transform transition-transform duration-700 group-hover:scale-105">
                   <h4 className="text-xl font-bold text-white/80">{project.title}</h4>
                </div>
              </div>

              <div className={`w-full md:w-1/2 flex flex-col ${index % 2 !== 0 ? 'md:items-start text-left' : 'md:items-end md:text-right'}`}>
                <p className="font-mono text-brand-accent text-sm mb-2">Featured Project</p>
                <h4 className="text-2xl font-bold text-white mb-6">{project.title}</h4>
                
                <div className="glass-panel p-6 z-10 w-full shadow-xl mb-6">
                  <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <ul className={`flex flex-wrap gap-4 font-mono text-xs text-slate-400 mb-8 ${index % 2 !== 0 ? 'justify-start' : 'md:justify-end'}`}>
                  {project.tech.map((tech, i) => (
                    <li key={i}>{tech}</li>
                  ))}
                </ul>

                <div className="flex gap-6 items-center">
                  <a href={project.github} className="text-slate-400 hover:text-brand-accent transition-colors">
                    <FiGithub size={22} />
                  </a>
                  <a href={project.demo} className="text-slate-400 hover:text-brand-accent transition-colors">
                    <FiExternalLink size={22} />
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
