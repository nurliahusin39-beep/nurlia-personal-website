import { motion } from 'framer-motion';
import { MapPin, ChevronDown, Sparkles } from 'lucide-react';
import { PROFILE, CONTACT } from '../data';

export default function Hero() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="beranda"
      className="relative min-h-screen flex items-center overflow-hidden bg-navy-900"
    >
      {/* Background gradient + glow */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950" />
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-blue-500/15 rounded-full blur-[120px] animate-pulse-slow" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 w-full pt-28 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="order-2 lg:order-1"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
            >
              <Sparkles size={14} className="text-blue-300" />
              <span className="text-blue-100 text-sm font-medium">
                {PROFILE.profession}
              </span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] tracking-tight">
              {PROFILE.tagline.split('\n').map((line, i) => (
                <span key={i} className="block">
                  {i === 1 ? (
                    <span className="text-gradient">{line}</span>
                  ) : (
                    line
                  )}
                </span>
              ))}
            </h1>

            <p className="mt-6 text-blue-100/80 text-lg leading-relaxed max-w-xl">
              {PROFILE.subheadline}
            </p>

            <div className="mt-6 flex items-center gap-2 text-blue-200/70">
              <MapPin size={16} />
              <span className="text-sm">{PROFILE.location}</span>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollTo('kontak')}
                className="px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold shadow-lg shadow-blue-600/30 transition-colors"
              >
                Hubungi Saya
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollTo('tentang')}
                className="px-7 py-3.5 rounded-xl glass text-white font-semibold hover:bg-white/10 transition-colors"
              >
                Tentang Saya
              </motion.button>
            </div>
          </motion.div>

          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            className="order-1 lg:order-2 flex justify-center"
          >
            <div className="relative">
              {/* Glow */}
              <div className="absolute -inset-6 bg-gradient-to-tr from-blue-600/40 via-blue-400/20 to-transparent rounded-[2.5rem] blur-2xl animate-pulse-slow" />

              {/* Frame */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="relative w-72 h-96 sm:w-80 sm:h-[28rem] lg:w-96 lg:h-[34rem] rounded-[2rem] overflow-hidden border border-white/20 shadow-2xl shadow-navy-950/60"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-blue-600/30 via-transparent to-navy-900/50 z-10 pointer-events-none" />
                <img
                  src={PROFILE.photo}
                  alt="Nurlia, A.Md. Kes. - Sanitarian Ahli Pertama"
                  className="w-full h-full object-cover object-top"
                />
                {/* Light overlay for face brightness */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 via-transparent to-white/10 z-20 pointer-events-none" />
              </motion.div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="absolute -bottom-5 -left-5 glass rounded-2xl px-5 py-3 shadow-xl"
              >
                <p className="text-white font-bold text-sm">IPK 3,89</p>
                <p className="text-blue-200/70 text-xs">Lulusan Terbaik</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="absolute -top-3 -right-3 glass rounded-2xl px-5 py-3 shadow-xl"
              >
                <p className="text-white font-bold text-sm">STR Seumur Hidup</p>
                <p className="text-blue-200/70 text-xs">Tenaga Kesehatan</p>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 text-blue-200/60"
        >
          <span className="text-xs">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <ChevronDown size={20} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
