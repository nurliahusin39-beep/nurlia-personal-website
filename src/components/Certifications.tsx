import { motion } from 'framer-motion';
import { Award, BadgeCheck, Users, Handshake } from 'lucide-react';
import { CERTIFICATIONS, ORGANIZATION } from '../data';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

export default function Certifications() {
  return (
    <>
      {/* Certifications */}
      <section id="sertifikasi" className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            variants={fadeUp}
            className="text-center mb-14"
          >
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">
              Sertifikasi
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-navy-900">
              Sertifikat & Kompetensi
            </h2>
            <div className="mt-4 h-1 w-20 bg-blue-600 mx-auto rounded-full" />
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-6">
            {CERTIFICATIONS.map((cert, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                variants={fadeUp}
                whileHover={{ y: -6, scale: 1.01 }}
                className="group relative p-7 bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden"
              >
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-blue-100 rounded-full opacity-0 group-hover:opacity-100 transition-opacity blur-2xl" />
                <div className="relative flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center text-white shrink-0 shadow-lg shadow-blue-600/30">
                    <BadgeCheck size={26} />
                  </div>
                  <div>
                    <h3 className="font-bold text-navy-900 text-lg mb-1">
                      {cert.title}
                    </h3>
                    <p className="text-blue-600 font-medium text-sm mb-2">
                      {cert.issuer}
                    </p>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {cert.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Organization */}
      <section id="organisasi" className="py-24 bg-white">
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
              Organisasi
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-navy-900">
              Organisasi Profesi
            </h2>
            <div className="mt-4 h-1 w-20 bg-blue-600 mx-auto rounded-full" />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            variants={fadeUp}
            whileHover={{ y: -4 }}
            className="relative p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950 text-white shadow-2xl overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-72 h-72 bg-blue-600/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
            <div className="relative grid md:grid-cols-3 gap-8 items-center">
              <div className="md:col-span-1 flex justify-center">
                <motion.div
                  whileHover={{ scale: 1.05, rotate: 3 }}
                  className="w-32 h-32 rounded-3xl bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center shadow-2xl shadow-blue-600/40"
                >
                  <Users size={64} />
                </motion.div>
              </div>
              <div className="md:col-span-2">
                <div className="flex items-center gap-2 mb-3">
                  <Award size={18} className="text-blue-400" />
                  <span className="text-blue-300 text-sm font-semibold uppercase tracking-wider">
                    {ORGANIZATION.status}
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-3 leading-tight">
                  {ORGANIZATION.name}
                </h3>
                <p className="text-blue-100/70 leading-relaxed mb-5">
                  {ORGANIZATION.narrative}
                </p>
                <div className="flex items-center gap-2 text-blue-200/80 text-sm">
                  <Handshake size={16} />
                  <span>{ORGANIZATION.period}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
