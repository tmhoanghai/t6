import { motion } from 'motion/react';
import { instructorData, coachImage } from '../data/taekwondoData';
import { CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import LazyImage from './LazyImage';

export default function Instructor() {
  const { t, lang } = useLanguage();

  return (
    <section id="about" className="py-32 bg-black overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-24"
        >
          <h3 className="text-6xl md:text-8xl font-bold text-white tracking-tighter uppercase">
            {t('nav.about')}
          </h3>
        </motion.div>

        {/* Instructor Info / Giới thiệu */}
        <div className="grid lg:grid-cols-2 gap-24 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:h-full flex flex-col"
          >
            <div className="bg-neutral-900 border border-white/5 relative group overflow-hidden min-h-[750px] lg:flex-1 flex items-center justify-center">
              <LazyImage
                src={coachImage}
                alt={instructorData.name}
                aspectRatio="aspect-auto"
                className="w-full h-full object-cover scale-110 transition-all duration-700"
              />
            </div>
            
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7, duration: 1 }}
            className="mt-8"
          >
            <h3 className="text-6xl font-bold text-white font-mono uppercase tracking-tighter">
              {instructorData.name}
            </h3>
            <p className="text-2xl text-blue-500 mt-4 font-mono uppercase tracking-widest font-bold">
              {t('instructor.rank')}
            </p>
          </motion.div>
          </motion.div>

          <div className="space-y-20">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <h4 className="text-2xl font-bold text-white mb-6 uppercase tracking-widest font-mono border-l-8 border-blue-600 pl-8">
                {t('instructor.experience')}
              </h4>
              <p className="text-gray-400 mb-8 font-mono leading-relaxed italic">
                {t('instructor.program_intro')}
              </p>
              <motion.ul 
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={{
                  hidden: { opacity: 0 },
                  show: {
                    opacity: 1,
                    transition: {
                      staggerChildren: 0.1
                    }
                  }
                }}
                className="grid gap-4"
              >
                {[1, 2, 3, 4].map((i) => (
                  <motion.li 
                    key={i}
                    variants={{
                      hidden: { opacity: 0, x: 20 },
                      show: { opacity: 1, x: 0 }
                    }}
                    whileHover={{ x: 5, backgroundColor: "rgba(255, 255, 255, 0.08)", borderColor: "rgba(37, 99, 235, 0.8)" }}
                    transition={{ duration: 0.4 }}
                    className="flex items-start gap-4 text-gray-300 font-mono text-sm uppercase tracking-wider bg-white/5 p-4 border-l border-blue-600/50 cursor-default transition-all duration-300"
                  >
                    <span className="text-blue-500 font-bold">•</span>
                    {t(`instructor.program_item${i}`)}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(37, 99, 235, 0.05)" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="p-8 border border-white/10 bg-neutral-900/50 relative overflow-hidden group transition-all duration-500 cursor-default"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 blur-3xl rounded-full -mr-16 -mt-16 group-hover:bg-blue-600/20 transition-all duration-700" />
              <h4 className="text-xl font-bold text-white mb-6 uppercase tracking-widest font-mono flex items-center gap-4">
                <span className="w-2 h-8 bg-blue-400" />
                {t('instructor.orientation_title')}
              </h4>
              <ul className="space-y-4">
                {[1, 2, 3, 4].map((i) => (
                  <li key={i} className="flex items-center gap-4 text-gray-400 font-mono text-sm">
                    <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0" />
                    {t(`instructor.orientation_item${i}`)}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(37, 99, 235, 0.05)" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="p-8 border border-white/5 bg-neutral-900/30 rounded-sm transition-all duration-500 cursor-default"
            >
              <h4 className="text-xl font-bold text-white mb-6 uppercase tracking-widest font-mono flex items-center gap-4">
                <span className="w-2 h-8 bg-blue-600" />
                {t('instructor.guarantee_title')}
              </h4>
              <ul className="space-y-4">
                {[1, 2, 3, 4].map((i) => (
                  <li key={i} className="flex items-center gap-4 text-gray-400 font-mono text-sm">
                    <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0" />
                    {t(`instructor.guarantee_item${i}`)}
                  </li>
                ))}
              </ul>
              <p className="mt-8 pt-8 border-t border-white/5 text-gray-500 font-mono text-xs italic">
                {t('instructor.achievement_note')}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(37, 99, 235, 0.2)" }}
                viewport={{ once: true }}
                className="p-6 bg-blue-600 rounded-sm relative overflow-hidden transition-all cursor-default"
              >
                <h5 className="text-blue-100 font-bold text-[10px] uppercase tracking-[0.3em] mb-2">{t('instructor.tuition')}</h5>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-white tracking-tighter">350K</span>
                  <span className="text-[10px] font-bold text-blue-100 uppercase">{t('instructor.month')}</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(255, 255, 255, 0.05)" }}
                viewport={{ once: true }}
                className="p-6 bg-white/5 border border-white/10 rounded-sm transition-all duration-500 cursor-default"
              >
                <h5 className="text-blue-400 font-bold text-[10px] uppercase tracking-[0.3em] mb-4">
                  {t('instructor.environment_title')}
                </h5>
                <p className="text-white font-mono font-bold text-lg uppercase tracking-tight">
                  {t('instructor.environment_desc')}
                </p>
              </motion.div>
            </div>
          </div>
        </div>

      </motion.div>
    </section>
  );
}
