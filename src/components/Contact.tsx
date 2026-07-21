import { motion } from 'framer-motion';
import { MessageCircle, Mail, Linkedin, MapPin, Send } from 'lucide-react';
import { CONTACT } from '../data';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

export default function Contact() {
  const waLink = `https://wa.me/${CONTACT.whatsappIntl}`;
  const mailLink = `mailto:${CONTACT.email}`;

  return (
    <section id="kontak" className="py-24 bg-gray-50">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          variants={fadeUp}
          className="text-center mb-14"
        >
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">
            Kontak
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-navy-900">
            Mari Terhubung
          </h2>
          <div className="mt-4 h-1 w-20 bg-blue-600 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Info cards */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            variants={fadeUp}
            className="space-y-4"
          >
            {[
              {
                icon: MessageCircle,
                label: 'WhatsApp',
                value: CONTACT.whatsapp,
                href: waLink,
                color: 'from-green-500 to-green-600',
              },
              {
                icon: Mail,
                label: 'Email',
                value: CONTACT.email,
                href: mailLink,
                color: 'from-blue-600 to-blue-500',
              },
              {
                icon: Linkedin,
                label: 'LinkedIn',
                value: 'nurlia-amd-kes',
                href: CONTACT.linkedin,
                color: 'from-sky-700 to-sky-600',
              },
              {
                icon: MapPin,
                label: 'Lokasi',
                value: CONTACT.location,
                href: CONTACT.maps,
                color: 'from-navy-700 to-navy-600',
              },
            ].map((c, i) => (
              <motion.a
                key={i}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3, scale: 1.01 }}
                className="flex items-center gap-4 p-5 bg-white rounded-2xl shadow-sm border border-gray-100 group"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center text-white shrink-0 shadow-md`}
                >
                  <c.icon size={22} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">
                    {c.label}
                  </p>
                  <p className="text-navy-900 font-medium text-sm truncate">
                    {c.value}
                  </p>
                </div>
              </motion.a>
            ))}
          </motion.div>

          {/* CTA panel */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            variants={fadeUp}
            className="relative p-8 rounded-3xl bg-gradient-to-br from-navy-900 to-navy-800 text-white shadow-xl overflow-hidden"
          >
            <div className="absolute -top-16 -right-16 w-56 h-56 bg-blue-600/20 rounded-full blur-3xl" />
            <div className="relative">
              <h3 className="text-2xl font-bold mb-3">Tertarik Bekerja Sama?</h3>
              <p className="text-blue-100/70 mb-7 leading-relaxed">
                Saya terbuka untuk kolaborasi, konsultasi kesehatan lingkungan,
                maupun peluang profesional di bidang sanitasi dan kesehatan
                masyarakat.
              </p>
              <div className="space-y-3">
                <motion.a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center justify-center gap-2 w-full px-6 py-3.5 rounded-xl bg-green-500 hover:bg-green-400 text-white font-semibold transition-colors shadow-lg shadow-green-500/30"
                >
                  <MessageCircle size={20} />
                  Hubungi melalui WhatsApp
                </motion.a>
                <motion.a
                  href={CONTACT.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center justify-center gap-2 w-full px-6 py-3.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-semibold transition-colors shadow-lg shadow-sky-600/30"
                >
                  <Linkedin size={20} />
                  Lihat LinkedIn
                </motion.a>
                <motion.a
                  href={CONTACT.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center justify-center gap-2 w-full px-6 py-3.5 rounded-xl glass hover:bg-white/10 text-white font-semibold transition-colors"
                >
                  <MapPin size={20} />
                  Buka Google Maps
                </motion.a>
              </div>
              <div className="mt-6 flex items-center gap-2 text-blue-200/60 text-xs">
                <Send size={14} />
                <span>Biasanya merespons dalam 1x24 jam</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
