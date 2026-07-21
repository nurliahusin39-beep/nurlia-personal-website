import { motion } from 'framer-motion';
import { Briefcase, MapPin, CheckCircle2, GraduationCap, Award } from 'lucide-react';
import { EXPERIENCE, EDUCATION } from '../data';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

export default function ExperienceEducation() {
  return (
    <>
      {/* Experience */}
      <section id="pengalaman" className="py-24 bg-gray-50">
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
              Pengalaman
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-navy-900">
              Praktik Kerja Lapangan
            </h2>
            <div className="mt-4 h-1 w-20 bg-blue-600 mx-auto rounded-full" />
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              variants={fadeUp}
              className="lg:col-span-1"
            >
              <div className="bg-gradient-to-br from-navy-900 to-navy-800 rounded-3xl p-8 text-white h-full shadow-xl">
                <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center mb-5">
                  <Briefcase size={26} />
                </div>
                <h3 className="text-xl font-bold mb-2">{EXPERIENCE.role}</h3>
                <div className="flex items-center gap-2 text-blue-200/80 mb-4">
                  <MapPin size={16} />
                  <span className="text-sm">{EXPERIENCE.place}</span>
                </div>
                <p className="text-blue-100/70 text-sm leading-relaxed">
                  Melakukan praktik kerja lapangan langsung di Puskesmas dengan
                  fokus pada sanitasi, kualitas air, dan edukasi masyarakat.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              variants={fadeUp}
              className="lg:col-span-2"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                {EXPERIENCE.activities.map((act, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.02 }}
                    className="flex items-start gap-3 p-5 bg-white rounded-2xl shadow-sm border border-gray-100"
                  >
                    <CheckCircle2
                      size={20}
                      className="text-blue-600 shrink-0 mt-0.5"
                    />
                    <span className="text-navy-900 font-medium text-sm">
                      {act}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="pendidikan" className="py-24 bg-white">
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
              Pendidikan
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-navy-900">
              Latar Belakang Akademik
            </h2>
            <div className="mt-4 h-1 w-20 bg-blue-600 mx-auto rounded-full" />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {EDUCATION.map((edu, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className="relative p-8 rounded-3xl bg-gradient-to-br from-navy-900 to-navy-800 text-white shadow-xl overflow-hidden"
              >
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-600/20 rounded-full blur-2xl" />
                <div className="relative">
                  <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center mb-5">
                    <GraduationCap size={26} />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{edu.institution}</h3>
                  <p className="text-blue-100/80 mb-5">{edu.degree}</p>
                  <div className="flex flex-wrap gap-3">
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/20 text-blue-200 text-sm font-semibold">
                      <Award size={14} /> {edu.achievement}
                    </span>
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/20 text-blue-200 text-sm font-semibold">
                      IPK {edu.gpa}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
