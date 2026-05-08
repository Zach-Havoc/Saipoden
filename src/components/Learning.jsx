import { motion } from 'framer-motion';

const learningTopics = [
  "Advanced React & Next.js Architecture",
  "Microservices & API Gateway Design",
  "Advanced CCNA Routing & Switching",
  "Docker Containerization & Kubernetes",
  "Cloud Infrastructure (AWS/Azure)",
  "Network Security & Penetration Testing"
];

export default function Learning() {
  return (
    <section className="py-20 px-6 md:px-12">
      <div className="max-w-4xl mx-auto glass-panel p-8 md:p-12 text-center relative overflow-hidden group">
        <div className="absolute inset-0 bg-brand-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-sm font-mono text-brand-accent tracking-widest mb-8 uppercase">Currently Learning</h3>
          
          <div className="flex flex-wrap justify-center gap-4">
            {learningTopics.map((topic, idx) => (
              <span 
                key={idx}
                className="text-slate-300 text-sm md:text-base border border-slate-700 bg-slate-800/30 px-4 py-2 rounded-full hover:border-brand-accent hover:text-white transition-colors cursor-default"
              >
                {topic}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
