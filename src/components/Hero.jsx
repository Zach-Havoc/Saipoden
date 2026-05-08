import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiTerminal } from 'react-icons/fi';
import ResumeModal from './ResumeModal';

export default function Hero() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center pt-20 px-6 md:px-12 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-brand-accent/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-1/4 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col gap-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-slate-800 bg-slate-900/50 w-max">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs text-slate-400 font-mono">System Online</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-tight">
            Saipoden <br /> Banto.
          </h1>
          
          <h2 className="text-xl md:text-2xl text-slate-400 font-light border-l-2 border-brand-accent pl-4">
            BSIT Student | <span className="text-white">Network & Web Developer</span>
          </h2>
          
          <p className="text-slate-500 max-w-md leading-relaxed text-sm md:text-base">
            Aspiring network engineer passionate about infrastructure, systems, and modern web technologies. Building the bridge between robust backends and elegant interfaces.
          </p>

          <div className="flex flex-wrap gap-4 mt-4">
            <a href="#projects" className="group flex items-center gap-2 bg-brand-accent hover:bg-brand-accent-hover text-white px-6 py-3 rounded-lg font-medium transition-all">
              View Work
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </a>
            <button onClick={() => setIsResumeOpen(true)} className="flex items-center gap-2 bg-transparent border border-slate-700 hover:border-slate-500 text-white px-6 py-3 rounded-lg font-medium transition-all">
              <FiTerminal className="text-slate-400" />
              Resume
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="relative hidden md:block"
        >
          <div className="glass-panel p-6 shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
            <div className="flex gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <div className="font-mono text-sm text-slate-300 space-y-2">
              <p><span className="text-brand-accent">user@system</span>:<span className="text-blue-400">~</span>$ whoami</p>
              <p className="text-slate-100">saipoden_banto --role "Fullstack Developer & Network Engineer"</p>
              <p><span className="text-brand-accent">user@system</span>:<span className="text-blue-400">~</span>$ ./skills.sh --all</p>
              <p className="text-slate-100 pl-4 border-l-2 border-slate-700 ml-2 my-1">
                <span className="text-yellow-400">Frontend:</span> React, Tailwind CSS, JavaScript<br/>
                <span className="text-green-400">Backend:</span> PHP, Laravel, Node.js, MySQL<br/>
                <span className="text-blue-400">Network:</span> Cisco IOS, Subnetting, VLANs, TCP/IP<br/>
                <span className="text-purple-400">DevOps:</span> Docker, Linux Admin, Git
              </p>
              <p><span className="text-brand-accent">user@system</span>:<span className="text-blue-400">~</span>$ systemctl start future</p>
              <p className="text-slate-500">Initializing web applications... [OK]</p>
              <p className="text-slate-500">Securing network infrastructure... [OK]</p>
              <p className="text-slate-500">Ready for new opportunities.</p>
              <p className="text-brand-accent animate-pulse">_</p>
            </div>
          </div>
        </motion.div>

      </div>
      
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </section>
  );
}
