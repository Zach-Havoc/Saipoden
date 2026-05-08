import { motion } from 'framer-motion';
import { FiTerminal, FiServer, FiShield, FiBox, FiCode, FiDatabase } from 'react-icons/fi';

const labExperiments = [
  {
    icon: <FiCode className="text-yellow-400" size={24} />,
    title: "React & Framer Motion",
    desc: "Experimenting with complex layout animations, gesture controls, and optimized rendering techniques.",
  },
  {
    icon: <FiTerminal className="text-blue-400" size={24} />,
    title: "Packet Tracer Labs",
    desc: "Designing scalable topologies, configuring inter-VLAN routing, and testing failover mechanisms.",
  },
  {
    icon: <FiDatabase className="text-purple-400" size={24} />,
    title: "API Microservices",
    desc: "Building decoupled Node.js and Express services communicating via REST and message brokers.",
  },
  {
    icon: <FiServer className="text-green-400" size={24} />,
    title: "Ubuntu VM Setup",
    desc: "Running headless Linux instances to experiment with web servers, user permissions, and SSH keys.",
  },
  {
    icon: <FiBox className="text-cyan-400" size={24} />,
    title: "Docker Experiments",
    desc: "Containerizing simple web applications to understand process isolation and microservices architecture.",
  },
  {
    icon: <FiShield className="text-red-400" size={24} />,
    title: "Kali Linux Practice",
    desc: "Exploring cybersecurity fundamentals, network scanning with Nmap, and vulnerability assessment.",
  }
];

export default function Labs() {
  return (
    <section id="labs" className="py-24 px-6 md:px-12 bg-slate-900/20 border-y border-slate-800/50">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-6"
        >
          <div>
            <h3 className="text-sm font-mono text-brand-accent tracking-widest mb-4 uppercase">04. The Lab</h3>
            <h2 className="text-3xl md:text-4xl font-bold text-white">Technical Experimentation</h2>
          </div>
          <p className="text-slate-400 max-w-md text-sm">
            Continuous learning happens behind the scenes. This is where I break things, fix them, and understand how systems work at a fundamental level.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {labExperiments.map((lab, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex gap-6 items-start p-6 rounded-2xl hover:bg-slate-800/30 transition-colors"
            >
              <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/50 shrink-0">
                {lab.icon}
              </div>
              <div>
                <h4 className="text-lg font-bold text-white mb-2">{lab.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{lab.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
