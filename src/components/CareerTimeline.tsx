import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Heart, BookOpen, Award, Stethoscope, Users } from 'lucide-react';
import { CAREER_TIMELINE } from '../data';

const ICONS = [
  GraduationCap,
  Briefcase,
  Heart,
  BookOpen,
  Award,
  Stethoscope,
  Users,
];

export default function CareerTimeline() {
  return (
    <section
      id="karier"
      className="py-24 bg-navy-900 relative overflow-hidden"
    >
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-3xl" />
      <div className="max-w-5xl mx-auto px-5 sm:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-blue-400 font-semibold text-sm uppercase tracking-widest">
            Perjalanan Karier
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-white">
            Jejak Profesional Saya
          </h2>
          <div className="mt-4 h-1 w-20 bg-blue-500 mx-auto rounded-full" />
        </motion.div>

        <div className="relative">
          {/* Center line */}
          <div className="absolute left-6 sm:left-1/2 sm:-translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/0 via-blue-500/50 to-blue-500/0" />

          <div className="space-y-10">
            {CAREER_TIMELINE.map((item, i) => {
              const Icon = ICONS[i % ICONS.length];
              const left = i % 2 === 0;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: left ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6 }}
                  className={`relative flex items-center gap-6 ${
                    left ? 'sm:flex-row' : 'sm:flex-row-reverse'
                  }`}
                >
                  {/* Node */}
                  <div className="absolute left-6 sm:left-1/2 sm:-translate-x-1/2 z-10">
                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-600/40 ring-4 ring-navy-900"
                    >
                      <Icon size={22} />
                    </motion.div>
                  </div>

                  {/* Card */}
                  <div className="ml-20 sm:ml-0 sm:w-1/2 sm:px-8">
                    <motion.div
                      whileHover={{ y: -4 }}
                      className="glass rounded-2xl p-6 hover:bg-white/10 transition-colors"
                    >
                      <span className="inline-block text-xs font-semibold text-blue-300 bg-blue-500/20 px-3 py-1 rounded-full mb-3">
                        {item.period}
                      </span>
                      <h3 className="text-white font-bold text-lg mb-2">
                        {item.title}
                      </h3>
                      <p className="text-blue-100/70 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </motion.div>
                  </div>
                  <div className="hidden sm:block sm:w-1/2" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
