import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Mail, Linkedin, MapPin, ArrowUp, Download, FileText, Eye, FolderArchive } from 'lucide-react';
import { PROFILE, CONTACT, NAV_ITEMS } from '../data';
import { downloadCvPdf } from '../utils/cvPdf';

export default function Footer() {
  const scrollTop = () =>
    window.scrollTo({ top: 0, behavior: 'smooth' });
  const go = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const [downloading, setDownloading] = useState(false);
  const handleDownloadCV = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      await downloadCvPdf();
    } finally {
      setDownloading(false);
    }
  };

  return (
    <footer className="bg-navy-950 text-white pt-16 pb-8 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-blue-600/10 rounded-full blur-3xl" />
      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative">
        <div className="grid md:grid-cols-4 gap-10 mb-10">
          {/* Identity */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center font-bold shadow-lg shadow-blue-600/30">
                N
              </div>
              <div>
                <p className="font-bold">{PROFILE.name}</p>
                <p className="text-blue-200/70 text-xs">
                  {PROFILE.profession}
                </p>
              </div>
            </div>
            <p className="text-blue-100/60 text-sm leading-relaxed mb-4">
              {PROFILE.specialization} berkomitmen pada sanitasi, kesehatan
              masyarakat, dan pemberdayaan masyarakat di Indonesia.
            </p>
            <div className="flex items-center gap-2 text-blue-200/70 text-sm">
              <MapPin size={15} />
              <span>{PROFILE.location}</span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Navigasi</h4>
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => go(item.id)}
                  className="text-left text-blue-100/70 hover:text-white text-sm transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Menu Cepat</h4>
            <div className="space-y-3">
              <button
                onClick={() => go('resume')}
                className="flex items-center gap-3 text-blue-100/70 hover:text-white text-sm transition-colors cursor-pointer"
              >
                <FileText size={16} className="text-blue-400" />
                Resume
              </button>
              <button
                onClick={handleDownloadCV}
                disabled={downloading}
                className="flex items-center gap-3 text-blue-100/70 hover:text-white text-sm transition-colors cursor-pointer disabled:opacity-50"
              >
                <Download size={16} className="text-green-400" />
                Download CV
              </button>
              <button
                onClick={() => go('resume')}
                className="flex items-center gap-3 text-blue-100/70 hover:text-white text-sm transition-colors cursor-pointer"
              >
                <Eye size={16} className="text-blue-400" />
                Lihat Resume
              </button>
              <a
                href="/project-export.zip"
                download="project-export.zip"
                className="flex items-center gap-3 text-blue-100/70 hover:text-white text-sm transition-colors"
              >
                <FolderArchive size={16} className="text-amber-400" />
                Download Project ZIP
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Kontak</h4>
            <div className="space-y-3">
              <a
                href={`https://wa.me/${CONTACT.whatsappIntl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-blue-100/70 hover:text-white text-sm transition-colors"
              >
                <MessageCircle size={16} className="text-green-400" />
                {CONTACT.whatsapp}
              </a>
              <a
                href={`mailto:${CONTACT.email}`}
                className="flex items-center gap-3 text-blue-100/70 hover:text-white text-sm transition-colors"
              >
                <Mail size={16} className="text-blue-400" />
                {CONTACT.email}
              </a>
              <a
                href={CONTACT.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-blue-100/70 hover:text-white text-sm transition-colors"
              >
                <Linkedin size={16} className="text-sky-400" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="text-white font-semibold">
              © 2026 {PROFILE.name}.
            </p>
            <p className="text-blue-200/60 text-sm">
              {PROFILE.profession} · {PROFILE.specialization}
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollTop}
            className="w-11 h-11 rounded-full bg-blue-600 hover:bg-blue-500 flex items-center justify-center text-white shadow-lg shadow-blue-600/30 transition-colors"
            aria-label="Kembali ke atas"
          >
            <ArrowUp size={20} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
