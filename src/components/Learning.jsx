import { motion } from 'framer-motion';

const learningTopics = [
  'Advanced React & Next.js Architecture',
  'Microservices & API Gateway Design',
  'Advanced CCNA Routing & Switching',
  'Docker Containerization & Kubernetes',
  'Cloud Infrastructure (AWS / Azure)',
  'Network Security & Penetration Testing',
];

export default function Learning() {
  return (
    <section
      className="py-16 px-6 md:px-12"
      style={{ background: 'var(--accent)', borderTop: '1px solid transparent' }}
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="flex flex-col md:flex-row md:items-center gap-8">
            <div className="shrink-0">
              <p className="text-xs font-semibold uppercase tracking-widest text-white/60 mb-1">
                Currently Learning
              </p>
              <h3 className="font-display text-2xl font-bold text-white tracking-wide uppercase">What's Next</h3>
            </div>

            <div
              className="hidden md:block w-px h-10 shrink-0"
              style={{ background: 'rgba(255,255,255,0.3)' }}
            />

            <div className="flex flex-wrap gap-2">
              {learningTopics.map((topic, i) => (
                <span
                  key={i}
                  className="text-sm font-medium text-white/90 px-4 py-1.5 transition-colors duration-150 cursor-default"
                  style={{
                    border: '1px solid rgba(255,255,255,0.3)',
                    background: 'rgba(255,255,255,0.08)',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.18)';
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.6)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)';
                  }}
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
