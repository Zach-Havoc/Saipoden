import { motion } from 'framer-motion';

const skillsData = [
  {
    category: "Frontend Dev",
    items: ["React", "Next.js", "Tailwind CSS", "JavaScript", "TypeScript", "HTML5", "CSS3"]
  },
  {
    category: "Backend & DB",
    items: ["Node.js", "Express", "PHP", "Laravel", "MySQL", "MongoDB", "PostgreSQL", "REST APIs"]
  },
  {
    category: "Networking",
    items: ["TCP/IP", "Subnetting", "VLAN & Routing", "Cisco Packet Tracer", "Wireshark", "Firewalls"]
  },
  {
    category: "DevOps & Tools",
    items: ["Docker", "Linux (Ubuntu/Kali)", "Git", "GitHub Actions", "AWS Basics", "Nginx"]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 md:px-12 relative">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 md:text-center"
        >
          <h3 className="text-sm font-mono text-brand-accent tracking-widest mb-4 uppercase">03. Technical Toolkit</h3>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Skills & Technologies</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillsData.map((group, index) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-panel p-6 border-t-2 hover:border-t-brand-accent transition-colors duration-300"
            >
              <h4 className="text-white font-medium mb-6 font-mono border-b border-slate-800 pb-2">
                // {group.category}
              </h4>
              <ul className="flex flex-wrap gap-3">
                {group.items.map((skill) => (
                  <li 
                    key={skill}
                    className="text-xs font-mono text-slate-300 bg-slate-800/50 px-3 py-1.5 rounded-md hover:bg-brand-accent hover:text-white transition-colors cursor-default"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
