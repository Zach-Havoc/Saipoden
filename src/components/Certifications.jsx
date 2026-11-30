import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiDownload, FiCheckCircle } from 'react-icons/fi';
import CertModal from './CertModal';

import thumbItsNetworking    from '../assets/certifications/cert-its-networking.jpg';
import thumbCcnaEnsa         from '../assets/certifications/cert-ccna-ensa.jpg';
import thumbItsDeviceConfig  from '../assets/certifications/cert-its-device-config.jpg';
import thumbCcnaSrwe         from '../assets/certifications/cert-ccna-srwe.jpg';
import thumbDataAnalytics    from '../assets/certifications/cert-data-analytics.jpg';
import thumbMosExcel         from '../assets/certifications/cert-mos-excel.jpg';

const base = import.meta.env.BASE_URL;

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

const certifications = [
  {
    title: 'PhilNITS IT Passport (IP) Examination',
    issuer: 'Philippine National IT Standards Foundation',
    category: 'IT Foundations',
    date: 'Nov 2026',
    file: null,
    thumb: null,
    filename: null,
    verify: null, // paste PhilNITS verification URL here
  },
  {
    title: 'IT Specialist: Networking',
    issuer: 'CertNexus · Pearson · Certiport',
    category: 'Networking',
    date: 'May 2026',
    file: `${base}certifications/its-networking.pdf`,
    thumb: thumbItsNetworking,
    filename: 'Saipoden_Banto_ITS_Networking.pdf',
    verify: 'https://www.credly.com/badges/953c4b77-c3c1-412e-a00d-7a02c5581ba9/public_url', // paste Certiport verification URL here
  },
  {
    title: 'CCNA: Enterprise Networking, Security & Automation',
    issuer: 'Cisco Networking Academy',
    category: 'Networking',
    date: 'Feb 2026',
    file: `${base}certifications/ccna-enterprise-networking.pdf`,
    thumb: thumbCcnaEnsa,
    filename: 'Saipoden_Banto_CCNA_ENSA.pdf',
    verify: 'https://www.credly.com/badges/8562380a-5e27-4f43-be14-7977e7635bf5/public_url', // paste Cisco verification URL here
  },
  {
    title: 'IT Specialist: Device Configuration & Management',
    issuer: 'CertNexus · Pearson · Certiport',
    category: 'Systems',
    date: 'Dec 2025',
    file: `${base}certifications/its-device-configuration.pdf`,
    thumb: thumbItsDeviceConfig,
    filename: 'Saipoden_Banto_ITS_Device_Config.pdf',
    verify: 'https://www.credly.com/badges/3435514e-cbf1-4197-902b-22f573cc1846/public_url', // paste Certiport verification URL here
  },
  {
    title: 'CCNA: Switching, Routing & Wireless Essentials',
    issuer: 'Cisco Networking Academy',
    category: 'Networking',
    date: 'Jun 2025',
    file: `${base}certifications/ccna-switching-routing-wireless.pdf`,
    thumb: thumbCcnaSrwe,
    filename: 'Saipoden_Banto_CCNA_SRWE.pdf',
    verify: 'https://www.credly.com/badges/4ab2e1e9-5631-4654-b146-2dd1ffbec246/public_url', // paste Cisco verification URL here
  },
  {
    title: 'Data Analytics Essentials',
    issuer: 'Cisco Networking Academy',
    category: 'Data',
    date: 'May 2025',
    file: `${base}certifications/data-analytics-essentials.pdf`,
    thumb: thumbDataAnalytics,
    filename: 'Saipoden_Banto_Data_Analytics_Essentials.pdf',
    verify: 'https://www.credly.com/badges/8debe980-20fd-4d56-801e-44d04840d90b/public_url', // paste Cisco verification URL here
  },
  {
    title: 'Microsoft Office Specialist: Excel 2016',
    issuer: 'Microsoft · Certiport',
    category: 'Productivity',
    date: 'Dec 2023',
    file: `${base}certifications/mos-excel-2016.pdf`,
    thumb: thumbMosExcel,
    filename: 'Saipoden_Banto_MOS_Excel_2016.pdf',
    verify: 'https://www.credly.com/badges/14b23051-d783-4711-bf16-01fa358fe59d/public_url', // paste Certiport verification URL here
  },
];

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section
      id="certifications"
      className="py-28 px-6 md:px-12"
      style={{ background: 'var(--bg)', borderTop: '1px solid var(--line)' }}
    >
      <div className="max-w-6xl mx-auto">

        <div className="mb-14">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-ink tracking-wide uppercase">
            Certifications
          </h2>
          <p className="mt-3 text-[14px] text-ink-2 max-w-md leading-relaxed">
            Industry-recognized credentials in networking, systems, and software — click any to view or download.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: i * 0.07, ease: [0.23, 1, 0.32, 1] }}
              className={`group flex flex-col overflow-hidden ${cert.thumb ? 'cursor-pointer' : 'cursor-default'}`}
              style={{ border: '1px solid var(--line)', background: 'var(--bg-surf)' }}
              onClick={() => cert.thumb && setSelectedCert(cert)}
            >
              {/* Certificate image / placeholder */}
              <div
                className="relative overflow-hidden"
                style={{ aspectRatio: '4/3' }}
              >
                {cert.thumb ? (
                  <img
                    src={cert.thumb}
                    alt={cert.title}
                    className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div
                    className="w-full h-full flex flex-col items-center justify-center gap-2"
                    style={{ background: 'var(--bg-elev)' }}
                  >
                    <span className="font-display text-2xl font-bold text-ink-3 tracking-widest uppercase">PhilNITS</span>
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-ink-3">IT Passport · Oct 2026</span>
                  </div>
                )}
                {cert.thumb && (
                <div
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  style={{ background: 'rgba(0,0,0,0.42)' }}
                >
                  <span
                    className="font-display text-xs font-bold uppercase tracking-widest text-white px-4 py-2"
                    style={{ border: '1px solid rgba(255,255,255,0.6)' }}
                  >
                    View Certificate
                  </span>
                </div>
                )}
              </div>

              {/* Card footer */}
              <div
                className="flex items-start justify-between gap-3 px-4 py-3.5"
                style={{ borderTop: '1px solid var(--line)' }}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span
                      className="text-[9px] font-bold uppercase tracking-widest px-1.5 py-0.5"
                      style={{ color: 'var(--accent)', background: 'var(--accent-muted)', border: '1px solid var(--accent)' }}
                    >
                      {cert.category}
                    </span>
                    <span className="text-[11px] text-ink-3">{cert.date}</span>
                  </div>
                  <h3 className="font-display text-sm font-semibold text-ink tracking-wide leading-snug uppercase group-hover:text-fire transition-colors duration-200">
                    {cert.title}
                  </h3>
                  <p className="text-[11px] text-ink-3 mt-1 leading-snug">{cert.issuer}</p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0 mt-0.5">
                  {cert.verify && (
                    <a
                      href={cert.verify}
                      target="_blank"
                      rel="noreferrer"
                      title="Verify certificate"
                      onClick={(e) => e.stopPropagation()}
                      className="btn-press p-2 text-ink-3 hover:text-fire transition-colors duration-150"
                      style={{ border: '1px solid var(--line-2)' }}
                    >
                      <FiCheckCircle size={13} strokeWidth={2} />
                    </a>
                  )}
                  {cert.file && (
                    <button
                      onClick={(e) => { e.stopPropagation(); forceDl(cert.file, cert.filename); }}
                      title="Download PDF"
                      className="btn-press p-2 text-ink-3 hover:text-white hover:bg-fire transition-colors duration-150"
                      style={{ border: '1px solid var(--line-2)' }}
                    >
                      <FiDownload size={13} strokeWidth={2} />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      <AnimatePresence>
        {selectedCert && (
          <CertModal
            cert={selectedCert}
            onClose={() => setSelectedCert(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
