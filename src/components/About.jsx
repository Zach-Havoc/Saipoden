import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-24 px-6 md:px-12 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-sm font-mono text-brand-accent tracking-widest mb-4 uppercase">01. About Me</h3>
          
          <div className="grid md:grid-cols-5 gap-12 items-start">
            <div className="md:col-span-3 space-y-6 text-slate-400 text-lg leading-relaxed">
              <p>
                Hello! I'm <span className="text-white font-medium">Saipoden</span>, a 3rd-year Bachelor of Science in Information Technology student with a strong focus on Networking Technology and Full-Stack Development.
              </p>
              <p>
                My journey began with a curiosity about how data travels across the globe. Today, I enjoy building and configuring secure, scalable network infrastructures while also developing modern web applications that interface with those systems.
              </p>
              <p>
                Whether I'm configuring VLANs, deploying an Ubuntu server, or writing a React component, my goal is always to create elegant, efficient, and resilient solutions.
              </p>
            </div>

            <div className="md:col-span-2 glass-panel p-6 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <h4 className="text-white font-medium mb-4">Core Focus Areas</h4>
              <ul className="space-y-3 font-mono text-sm">
                <li className="flex items-center gap-3">
                  <span className="text-brand-accent">▹</span>
                  <span className="text-slate-300">Network Architecture</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-brand-accent">▹</span>
                  <span className="text-slate-300">Linux System Administration</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-brand-accent">▹</span>
                  <span className="text-slate-300">Cybersecurity Fundamentals</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-brand-accent">▹</span>
                  <span className="text-slate-300">Full-Stack Development</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
