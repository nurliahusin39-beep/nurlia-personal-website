import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('beranda');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const sections = NAV_ITEMS.map((n) => document.getElementById(n.id));
      let cur = -1;
      for (let i = sections.length - 1; i >= 0; i--) {
        const s = sections[i];
        if (s && s.getBoundingClientRect().top <= 120) {
          cur = i;
          break;
        }
      }
      if (cur >= 0) setActive(NAV_ITEMS[cur].id);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }, 50);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-navy-900/90 backdrop-blur-xl shadow-lg shadow-navy-950/50 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          <button
            onClick={() => go('beranda')}
            className="flex items-center gap-2 group cursor-pointer"
            aria-label="Beranda"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center font-bold text-white shadow-lg shadow-blue-600/30 group-hover:scale-105 transition-transform">
              N
            </div>
            <div className="text-left hidden sm:block">
              <p className="text-white font-bold text-sm leading-tight">
                Nurlia, A.Md. Kes.
              </p>
              <p className="text-blue-200/70 text-xs">Sanitarian Ahli Pertama</p>
            </div>
          </button>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all relative cursor-pointer ${
                  active === item.id
                    ? 'text-white'
                    : 'text-blue-100/70 hover:text-white'
                }`}
              >
                {item.label}
                {active === item.id && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 bg-blue-600/20 rounded-lg border border-blue-400/30 -z-10"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Hamburger — always on top */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden text-white p-2 cursor-pointer"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={open}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu — rendered as fixed overlay, completely outside nav */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-navy-950/60 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setOpen(false)}
            />

            {/* Menu panel */}
            <motion.div
              key="panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.25 }}
              className="fixed top-0 right-0 bottom-0 w-72 bg-navy-900 z-50 lg:hidden flex flex-col shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
                <span className="text-white font-bold">Menu</span>
                <button
                  onClick={() => setOpen(false)}
                  className="text-white/70 hover:text-white p-1 cursor-pointer"
                  aria-label="Tutup menu"
                >
                  <X size={22} />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto py-4 px-4">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => go(item.id)}
                    className={`w-full text-left px-4 py-3.5 rounded-xl text-sm font-medium mb-1 transition-all cursor-pointer ${
                      active === item.id
                        ? 'bg-blue-600 text-white'
                        : 'text-blue-100/80 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>

              <div className="px-4 py-5 border-t border-white/10">
                <p className="text-white font-semibold text-sm">Nurlia, A.Md. Kes.</p>
                <p className="text-blue-200/60 text-xs mt-0.5">Sanitarian Ahli Pertama</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
