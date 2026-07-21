import { motion } from 'framer-motion';
import { Quote, GraduationCap, Award, Heart, BookOpen } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

export default function About() {
  return (
    <section id="tentang" className="py-24 bg-gray-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-100 rounded-full blur-3xl opacity-50" />
      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          variants={fadeUp}
          className="text-center mb-14"
        >
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">
            Tentang Saya
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-navy-900">
            Mengenal Lebih Dekat
          </h2>
          <div className="mt-4 h-1 w-20 bg-blue-600 mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Narrative */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            variants={fadeUp}
            className="lg:col-span-2 space-y-5 text-gray-700 leading-relaxed text-lg"
          >
            <p>
              Saya merupakan lulusan{' '}
              <span className="font-semibold text-navy-900">
                Diploma III Kesehatan Lingkungan Poltekkes Kemenkes Aceh
              </span>
              , dan meraih predikat sebagai{' '}
              <span className="font-semibold text-blue-600">
                Lulusan Terbaik
              </span>{' '}
              dengan IPK 3,89. Saya memiliki{' '}
              <span className="font-semibold text-navy-900">
                STR (Surat Tanda Registrasi) Seumur Hidup
              </span>{' '}
              sebagai pengakuan profesionalisme di bidang kesehatan lingkungan.
            </p>
            <p>
              Saya berpengalaman dalam inspeksi sanitasi, pengambilan sampel,
              penyuluhan kesehatan, sanitasi lingkungan, pengawasan kualitas air,
              serta pemberdayaan masyarakat menuju kehidupan yang lebih sehat.
            </p>
            <p>
              Setelah lulus, saya menjadi pendamping utama ibu saya selama
              proses pemulihan stroke. Pengalaman tersebut membentuk karakter
              saya menjadi pribadi yang tangguh, sabar, memiliki empati tinggi,
              mampu bekerja dalam tekanan, serta memiliki kemampuan problem
              solving dan komunikasi yang baik.
            </p>
            <p>
              Selain itu, saya tetap aktif mengembangkan diri melalui berbagai
              pelatihan, webinar, sertifikasi Kementerian Kesehatan, serta aktif
              mengajar Matematika dan mengelola usaha.
            </p>

            <motion.blockquote
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mt-8 relative pl-8 pr-4 py-5 border-l-4 border-blue-600 bg-white rounded-r-xl shadow-sm"
            >
              <Quote
                size={28}
                className="absolute -top-3 -left-3 text-blue-600 bg-white rounded-full p-1"
              />
              <p className="italic text-navy-800 font-medium leading-relaxed">
                "Saya percaya bahwa tenaga kesehatan lingkungan bukan hanya
                bertugas menjaga sanitasi, tetapi juga mengedukasi,
                menginspirasi, dan membangun masyarakat menuju kehidupan yang
                lebih sehat."
              </p>
            </motion.blockquote>
          </motion.div>

          {/* Highlight cards */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            variants={fadeUp}
            className="space-y-4"
          >
            {[
              {
                icon: GraduationCap,
                title: 'Pendidikan',
                desc: 'Diploma III Kesehatan Lingkungan',
              },
              {
                icon: Award,
                title: 'Prestasi',
                desc: 'Lulusan Terbaik · IPK 3,89',
              },
              {
                icon: Heart,
                title: 'Karakter',
                desc: 'Tangguh, sabar, empati tinggi',
              },
              {
                icon: BookOpen,
                title: 'Pengembangan',
                desc: 'Pelatihan, webinar, sertifikasi',
              },
            ].map((c, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.03, y: -2 }}
                className="flex items-start gap-4 p-5 bg-white rounded-2xl shadow-sm border border-gray-100"
              >
                <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                  <c.icon size={22} />
                </div>
                <div>
                  <p className="font-bold text-navy-900">{c.title}</p>
                  <p className="text-sm text-gray-600">{c.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
