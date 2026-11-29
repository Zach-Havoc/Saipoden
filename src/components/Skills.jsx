import { motion } from 'framer-motion';

const skillsData = [
  {
    category: 'Networking',
    items: ['TCP/IP', 'Subnetting', 'VLANs', 'OSPF', 'EIGRP', 'DHCP', 'NAT', 'Cisco Packet Tracer'],
  },
  {
    category: 'Development',
    items: ['PHP', 'JavaScript', 'Python', 'Java', 'C++', 'React', 'Laravel', 'React Native', 'HTML/CSS'],
  },
  {
    category: 'Systems & Security',
    items: ['Ubuntu Linux', 'Kali Linux', 'Windows Server', 'VirtualBox', 'Wireshark', 'Nmap', 'Burp Suite'],
  },
  {
    category: 'Tools & Databases',
    items: ['MySQL', 'TiDB', 'Git', 'GitHub Actions', 'Docker', 'Hostinger VPS', 'VS Code'],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-28 px-6 md:px-12"
      style={{ background: 'var(--bg)', borderTop: '1px solid var(--line)' }}
    >
      <div className="max-w-5xl mx-auto">

        <div className="mb-14">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-ink tracking-wide uppercase">Stack</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {skillsData.map((group, i) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: [0.23, 1, 0.32, 1] }}
              style={{
                background: 'var(--bg-surf)',
                border: '1px solid var(--line)',
                borderTop: '2px solid var(--accent)',
              }}
              className="p-5"
            >
              <h3
                className="text-xs font-semibold uppercase tracking-widest text-ink-3 mb-5 pb-3"
                style={{ borderBottom: '1px solid var(--line)' }}
              >
                {group.category}
              </h3>
              <ul className="flex flex-wrap gap-1.5">
                {group.items.map((skill) => (
                  <li key={skill}>
                    <button
                      className="text-xs text-ink-2 px-2.5 py-1.5 transition-colors duration-150 hover:text-ink"
                      style={{
                        background: 'var(--bg)',
                        border: '1px solid var(--line)',
                        cursor: 'default',
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.borderColor = 'var(--accent)';
                        e.currentTarget.style.color = 'var(--accent)';
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.borderColor = 'var(--line)';
                        e.currentTarget.style.color = 'var(--text-2)';
                      }}
                    >
                      {skill}
                    </button>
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
