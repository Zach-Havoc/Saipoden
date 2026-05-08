import { motion } from 'framer-motion';
import { FiMail, FiGithub, FiLinkedin } from 'react-icons/fi';

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6 md:px-12 relative">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h3 className="text-sm font-mono text-brand-accent tracking-widest mb-4 uppercase">05. What's Next?</h3>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Get In Touch</h2>
          
          <p className="text-slate-400 text-lg mb-12 max-w-xl mx-auto">
            Whether you have a question, a project idea, or just want to say hi, I'll try my best to get back to you! Currently open to new opportunities.
          </p>

          <a 
            href="mailto:saipoden@example.com" 
            className="inline-block border-2 border-brand-accent text-brand-accent hover:bg-brand-accent hover:text-white px-8 py-4 rounded-lg font-mono font-medium transition-colors mb-16"
          >
            Say Hello
          </a>

          <div className="flex justify-center gap-8">
            <a href="mailto:saipoden@example.com" className="text-slate-500 hover:text-brand-accent hover:-translate-y-1 transition-all">
              <FiMail size={24} />
            </a>
            <a href="#" className="text-slate-500 hover:text-brand-accent hover:-translate-y-1 transition-all">
              <FiGithub size={24} />
            </a>
            <a href="#" className="text-slate-500 hover:text-brand-accent hover:-translate-y-1 transition-all">
              <FiLinkedin size={24} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
