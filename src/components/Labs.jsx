import { motion } from 'framer-motion';

const labs = [
  {
    title: 'React & Framer Motion',
    tech: 'React · CSS · Motion',
    desc: 'Experimenting with complex layout animations, gesture controls, and optimized rendering techniques.',
  },
  {
    title: 'Packet Tracer Labs',
    tech: 'Cisco IOS · OSPF · VLAN',
    desc: 'Designing scalable topologies, configuring inter-VLAN routing, and testing failover mechanisms.',
  },
  {
    title: 'API Microservices',
    tech: 'Node.js · Express · REST',
    desc: 'Building decoupled services communicating via REST and exploring message broker patterns.',
  },
  {
    title: 'Ubuntu VM Setup',
    tech: 'Linux · Nginx · SSH',
    desc: 'Running headless Linux instances to experiment with web servers, user permissions, and SSH hardening.',
  },
  {
    title: 'Docker Experiments',
    tech: 'Docker · Compose · Volumes',
    desc: 'Containerizing web applications to understand process isolation, networking, and microservice architecture.',
  },
  {
    title: 'Kali Linux Practice',
    tech: 'Nmap · Wireshark · CTF',
    desc: 'Exploring cybersecurity fundamentals, network scanning, and vulnerability assessment workflows.',
  },
];

export default function Labs() {
  return (
    <section
      id="labs"
      className="py-28 px-6 md:px-12"
      style={{ background: 'var(--bg-surf)', borderTop: '1px solid var(--line)' }}
    >
      <div className="max-w-5xl mx-auto">

        <div className="mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-ink tracking-wide uppercase">The Lab</h2>
          <p className="text-[14px] text-ink-2 max-w-xs leading-relaxed">
            Where I break things, fix them, and understand how systems work at a fundamental level.
          </p>
        </div>

        {/* Editorial list — not same-size icon+heading+text cards */}
        <div style={{ borderTop: '1px solid var(--line)' }}>
          {labs.map((lab, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group flex flex-col md:flex-row md:items-baseline gap-3 md:gap-10 py-5 transition-colors duration-150"
              style={{
                borderBottom: '1px solid var(--line)',
                cursor: 'default',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--bg)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              {/* Left — title + tech */}
              <div className="md:w-64 shrink-0 flex flex-col gap-1">
                <h3
                  className="text-sm font-semibold text-ink transition-colors duration-150"
                  style={{ lineHeight: 1.3 }}
                >
                  {lab.title}
                </h3>
                <p className="text-[11px] font-mono text-ink-3 tracking-wide">{lab.tech}</p>
              </div>

              {/* Right — description */}
              <p className="flex-1 text-[14px] text-ink-2 leading-relaxed">{lab.desc}</p>

              {/* Accent line on hover */}
              <div
                className="hidden md:block w-1 h-4 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                style={{ background: 'var(--accent)' }}
              />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
