import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY } from '../data';

export default function Gallery() {
  const [index, setIndex] = useState<number | null>(null);

  const open = (i: number) => setIndex(i);
  const close = () => setIndex(null);
  const next = () =>
    setIndex((p) => (p === null ? p : (p + 1) % GALLERY.length));
  const prev = () =>
    setIndex((p) =>
      p === null ? p : (p - 1 + GALLERY.length) % GALLERY.length,
    );

  return (
    <section id="galeri" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">
            Galeri Kegiatan
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-navy-900">
            Dokumentasi Kegiatan
          </h2>
          <div className="mt-4 h-1 w-20 bg-blue-600 mx-auto rounded-full" />
        </motion.div>

        {/* Masonry */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {GALLERY.map((img, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => open(i)}
              className="group relative w-full mb-5 break-inside-avoid block rounded-2xl overflow-hidden shadow-md border border-gray-100"
            >
              <img
                src={img.src}
                alt={img.caption}
                loading="lazy"
                className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-navy-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-5">
                <p className="text-white font-semibold text-sm text-left">
                  {img.caption}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {index !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-navy-950/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={close}
          >
            <button
              onClick={close}
              className="absolute top-5 right-5 text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
              aria-label="Tutup"
            >
              <X size={28} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              className="absolute left-4 sm:left-8 text-white/80 hover:text-white p-3 rounded-full hover:bg-white/10 transition-colors"
              aria-label="Sebelumnya"
            >
              <ChevronLeft size={32} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="absolute right-4 sm:right-8 text-white/80 hover:text-white p-3 rounded-full hover:bg-white/10 transition-colors"
              aria-label="Berikutnya"
            >
              <ChevronRight size={32} />
            </button>
            <motion.figure
              key={index}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="max-w-3xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={GALLERY[index].src}
                alt={GALLERY[index].caption}
                className="w-full max-h-[80vh] object-contain rounded-xl shadow-2xl"
              />
              <figcaption className="mt-4 text-center text-white font-medium">
                {GALLERY[index].caption}
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
