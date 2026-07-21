import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Download,
  Eye,
  X,
  ZoomIn,
  ZoomOut,
  FileText,
  GraduationCap,
  Briefcase,
  Award,
  Users,
  MapPin,
} from 'lucide-react';
import { CV_IMAGE, downloadCvPdf } from '../utils/cvPdf';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

export default function Resume() {
  const [viewerOpen, setViewerOpen] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [downloading, setDownloading] = useState(false);

  const handleDownload = useCallback(async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      await downloadCvPdf();
    } finally {
      setDownloading(false);
    }
  }, [downloading]);

  const handleView = useCallback(() => {
    setZoom(1);
    setViewerOpen(true);
  }, []);

  return (
    <>
      <section id="resume" className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-1/4 left-0 w-80 h-80 bg-blue-50 rounded-full blur-3xl opacity-60" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl" />
        <div className="max-w-5xl mx-auto px-5 sm:px-8 relative">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            variants={fadeUp}
            className="text-center mb-14"
          >
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">
              Resume Saya
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-navy-900">
              Resume Profesional
            </h2>
            <p className="mt-5 text-gray-600 leading-relaxed max-w-2xl mx-auto">
              Silakan unduh Curriculum Vitae saya untuk melihat pengalaman,
              pendidikan, kompetensi, sertifikasi, organisasi, dan portofolio
              secara lengkap.
            </p>
            <div className="mt-4 h-1 w-20 bg-blue-600 mx-auto rounded-full" />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            variants={fadeUp}
            className="relative rounded-[2rem] p-6 sm:p-10 bg-gradient-to-br from-white via-blue-50/40 to-white shadow-[0_20px_60px_-15px_rgba(8,27,54,0.15)] border border-blue-100/60 overflow-hidden"
          >
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-200/30 rounded-full blur-3xl" />
            <div className="grid md:grid-cols-2 gap-8 items-center relative">
              {/* Preview CV image (A4 mini) */}
              <motion.button
                onClick={handleView}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="group relative mx-auto w-full max-w-[280px] aspect-[1/1.414] rounded-2xl bg-white shadow-2xl shadow-navy-900/20 border border-gray-200 overflow-hidden cursor-pointer"
                aria-label="Lihat Resume"
              >
                <img
                  src={CV_IMAGE}
                  alt="Preview Resume Nurlia, A.Md. Kes."
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-navy-900/0 group-hover:bg-navy-900/40 transition-colors flex items-center justify-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileHover={{ opacity: 1, scale: 1 }}
                    className="opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center gap-2 text-white"
                  >
                    <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center shadow-lg">
                      <Eye size={22} />
                    </div>
                    <span className="text-xs font-semibold">Lihat Resume</span>
                  </motion.div>
                </div>
              </motion.button>

              {/* CTA + buttons */}
              <div>
                <h3 className="text-2xl font-bold text-navy-900 mb-3">
                  Curriculum Vitae
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6 text-sm">
                  Resume ini memuat riwayat pendidikan, pengalaman kerja,
                  sertifikasi, organisasi HAKLI, serta kompetensi saya sebagai
                  Tenaga Kesehatan Lingkungan.
                </p>
                <div className="space-y-3">
                  <motion.button
                    onClick={handleDownload}
                    disabled={downloading}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center justify-center gap-2.5 w-full px-6 py-4 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-semibold shadow-lg shadow-navy-900/30 hover:shadow-blue-600/40 transition-all cursor-pointer disabled:opacity-70"
                  >
                    <Download size={20} />
                    {downloading ? 'Menyiapkan PDF...' : 'Download Resume (PDF)'}
                  </motion.button>
                  <motion.button
                    onClick={handleView}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center justify-center gap-2.5 w-full px-6 py-4 rounded-xl bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50 font-semibold transition-all cursor-pointer"
                  >
                    <Eye size={20} />
                    Lihat Resume
                  </motion.button>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-3">
                  {[
                    { icon: GraduationCap, label: 'Pendidikan' },
                    { icon: Briefcase, label: 'Pengalaman' },
                    { icon: Award, label: 'Sertifikasi' },
                    { icon: Users, label: 'Organisasi' },
                    { icon: FileText, label: 'Kompetensi' },
                    { icon: MapPin, label: 'Lokasi' },
                  ].map((f, i) => (
                    <div
                      key={i}
                      className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-white/60 border border-blue-100/60"
                    >
                      <f.icon size={18} className="text-blue-600" />
                      <span className="text-[11px] text-navy-800 font-medium text-center">
                        {f.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Resume Viewer Modal (fullscreen) */}
      <AnimatePresence>
        {viewerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-navy-950/95 backdrop-blur-md flex flex-col"
          >
            {/* Toolbar */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3 bg-navy-900 border-b border-white/10 shrink-0">
              <div className="flex items-center gap-2 text-white min-w-0">
                <FileText size={20} className="text-blue-400 shrink-0" />
                <span className="font-semibold text-sm sm:text-base truncate">
                  CV-Nurlia-A.Md-Kes.pdf
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => setZoom((z) => Math.max(0.4, z - 0.15))}
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Zoom Out"
                >
                  <ZoomOut size={18} />
                </button>
                <span className="text-white/80 text-sm w-12 text-center tabular-nums">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  onClick={() => setZoom((z) => Math.min(3, z + 0.15))}
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Zoom In"
                >
                  <ZoomIn size={18} />
                </button>
                <button
                  onClick={handleDownload}
                  className="hidden sm:flex items-center gap-1.5 px-3 h-9 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  <Download size={16} />
                  Download
                </button>
                <button
                  onClick={() => setViewerOpen(false)}
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-red-500/80 text-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Tutup"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* CV image content */}
            <div className="flex-1 overflow-auto p-4 sm:p-8 flex items-start justify-center">
              <motion.div
                animate={{ scale: zoom }}
                transition={{ type: 'spring', stiffness: 200, damping: 25 }}
                className="bg-white rounded-lg shadow-2xl overflow-hidden origin-top mx-auto"
                style={{ width: 'min(100%, 800px)' }}
              >
                <img
                  src={CV_IMAGE}
                  alt="Resume Nurlia, A.Md. Kes."
                  className="w-full h-auto block"
                />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
