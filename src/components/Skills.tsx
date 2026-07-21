import { motion } from 'framer-motion';
import { SKILLS } from '../data';

export default function Skills() {
  return (
    <section className="py-24 bg-navy-900 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-blue-600/10 rounded-full blur-3xl" />
      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-blue-400 font-semibold text-sm uppercase tracking-widest">
            Keahlian
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-white">
            Kompetensi Profesional
          </h2>
          <div className="mt-4 h-1 w-20 bg-blue-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-x-12 gap-y-6">
          {SKILLS.map((skill, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.05 }}
              className="mb-2"
            >
              <div className="flex justify-between mb-2">
                <span className="text-white font-medium text-sm">
                  {skill.name}
                </span>
                <span className="text-blue-300 text-sm font-semibold">
                  {skill.level}%
                </span>
              </div>
              <div className="h-2.5 rounded-full bg-navy-700/60 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 1, delay: 0.1, ease: 'easeOut' }}
                  className="h-full rounded-full bg-gradient-to-r from-blue-600 to-blue-400 shadow-lg shadow-blue-500/30"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
