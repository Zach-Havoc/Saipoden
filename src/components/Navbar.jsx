import { motion } from 'framer-motion';

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed w-full z-50 top-0 glass-panel border-x-0 border-t-0 rounded-none px-6 md:px-12 py-4 flex justify-between items-center"
    >
      <div className="font-mono text-brand-accent font-bold tracking-tighter text-xl cursor-pointer hover:text-white transition-colors">
        ❯ SB_
      </div>
      <div className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
        <a href="#about" className="hover:text-brand-accent transition-colors">About</a>
        <a href="#projects" className="hover:text-brand-accent transition-colors">Work</a>
        <a href="#skills" className="hover:text-brand-accent transition-colors">Skills</a>
        <a href="#labs" className="hover:text-brand-accent transition-colors">Labs</a>
      </div>
      <a 
        href="#contact" 
        className="text-sm font-medium bg-white text-brand-darker px-4 py-2 rounded-full hover:bg-brand-accent hover:text-white transition-colors"
      >
        Let's Talk
      </a>
    </motion.nav>
  );
}
