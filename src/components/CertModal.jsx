import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiX, FiDownload, FiExternalLink, FiCheckCircle } from 'react-icons/fi';

async function forceDl(url, filename) {
  try {
    const res = await fetch(url);
    const blob = await res.blob();
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(blobUrl);
  } catch {
    window.open(url, '_blank');
  }
}

export default function CertModal({ cert, onClose }) {
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.75)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.96, opacity: 0, y: 14 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.96, opacity: 0, y: 14 }}
        transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl flex flex-col overflow-hidden"
        style={{ background: 'var(--bg)', border: '1px solid var(--line)', maxHeight: '92vh' }}
      >
        {/* Header */}
        <div
          className="flex items-center gap-4 px-5 py-3.5 shrink-0"
          style={{ background: 'var(--bg-surf)', borderBottom: '1px solid var(--line)' }}
        >
          <div className="flex-1 min-w-0">
            <p className="text-[10px] font-medium uppercase tracking-widest text-ink-3 mb-0.5">
              {cert.issuer} &nbsp;·&nbsp; {cert.date}
            </p>
            <h3 className="font-display text-sm font-semibold text-ink tracking-wide uppercase truncate">
              {cert.title}
            </h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {cert.verify && (
              <a
                href={cert.verify}
                target="_blank"
                rel="noreferrer"
                className="btn-press flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide px-4 py-2 text-ink-2 hover:text-white hover:bg-fire transition-colors duration-150"
                style={{ border: '1px solid var(--line-2)' }}
                onClick={(e) => e.stopPropagation()}
                title="Verify certificate"
              >
                <FiCheckCircle size={12} strokeWidth={2} />
                <span className="hidden sm:inline">Verify</span>
              </a>
            )}

            {cert.file && (
              <button
                onClick={() => forceDl(cert.file, cert.filename)}
                className="btn-press flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide px-4 py-2 text-ink-2 hover:text-white hover:bg-fire transition-colors duration-150"
                style={{ border: '1px solid var(--line-2)' }}
              >
                <FiDownload size={12} strokeWidth={2} />
                <span className="hidden sm:inline">Download</span>
              </button>
            )}


            <button
              onClick={onClose}
              className="btn-press p-2 text-ink-3 hover:text-ink transition-colors duration-150"
              aria-label="Close"
            >
              <FiX size={16} strokeWidth={1.75} />
            </button>
          </div>
        </div>

        {/* Certificate image */}
        <div className="flex-1 overflow-y-auto" style={{ background: 'var(--bg-elev)' }}>
          <img
            src={cert.thumb}
            alt={cert.title}
            className="w-full h-auto block"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
