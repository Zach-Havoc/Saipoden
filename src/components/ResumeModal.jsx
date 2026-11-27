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
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.6)' }}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 12 }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden"
            style={{ background: 'var(--bg)', border: '1px solid var(--line)' }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-5 py-3.5"
              style={{ background: 'var(--bg-surf)', borderBottom: '1px solid var(--line)' }}
            >
              <span className="text-sm font-medium text-ink flex items-center gap-2">
                <span className="w-2 h-2" style={{ background: 'var(--accent)' }} />
                resume.pdf
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={resumeFile}
                  download="Saipoden_Banto_Resume.pdf"
                  className="btn-press flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide px-4 py-2 text-ink-2 hover:text-white hover:bg-fire transition-colors duration-150"
                  style={{ border: '1px solid var(--line-2)' }}
                >
                  <FiDownload size={12} />
                  Download
                </a>
                <button
                  onClick={onClose}
                  className="btn-press p-2 text-ink-3 hover:text-ink transition-colors duration-150"
                  aria-label="Close"
                >
                  <FiX size={16} />
                </button>
              </div>
            </div>

            {/* Content */}
            <div
              className="overflow-y-auto flex-grow flex justify-center p-6"
              style={{ background: 'var(--bg-elev)' }}
            >
              <img
                src={resumeImage}
                alt="Saipoden Banto — Résumé"
                className="max-w-full h-auto object-contain"
                style={{ boxShadow: '0 2px 20px rgba(0,0,0,0.12)' }}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://via.placeholder.com/800x1130.png?text=Resume+Not+Found';
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
