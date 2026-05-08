import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiDownload } from 'react-icons/fi';
import resumeImage from '../assets/resume.png';
import resumeFile from '../assets/resume.pdf';
export default function ResumeModal({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] glass-panel bg-slate-900 flex flex-col overflow-hidden"
          >
            <div className="flex items-center justify-between p-4 border-b border-slate-800 bg-slate-900/50">
              <h3 className="text-white font-medium flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" />
                resume.pdf
              </h3>
              <div className="flex items-center gap-4">
                <a
                  href={resumeFile}
                  download="Saipoden_Banto_Resume.pdf"
                  className="flex items-center gap-2 text-sm text-slate-300 hover:text-white bg-slate-800 hover:bg-brand-accent px-4 py-2 rounded-md transition-colors"
                >
                  <FiDownload />
                  Download
                </a>
                <button
                  onClick={onClose}
                  className="text-slate-400 hover:text-white transition-colors p-2"
                >
                  <FiX size={24} />
                </button>
              </div>
            </div>
            
            <div className="overflow-y-auto p-4 flex-grow custom-scrollbar flex justify-center bg-slate-950/50">
              {/* Replace /resume.png with the actual path to your resume image or PDF in the public folder */}
              <img 
                src={resumeImage} 
                alt="Saipoden Banto Resume" 
                className="max-w-full h-auto shadow-2xl rounded-sm object-contain"
                onError={(e) => {
                  e.target.onerror = null; 
                  e.target.src = "https://via.placeholder.com/800x1130.png?text=Please+place+resume.png+in+public+folder";
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
