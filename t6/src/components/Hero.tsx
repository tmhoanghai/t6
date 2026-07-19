import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { schoolImage } from '../data/taekwondoData';

export default function Hero() {
  const { t } = useLanguage();

  const titleWords = t('hero.title').split(' ');

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-black pt-32">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 opacity-40">
        <img 
          src={schoolImage} 
          alt="Taekwondo Huỳnh Lâm" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="max-w-4xl"
        >
          <div className="mb-12">
            <h1 className="text-7xl md:text-[11rem] font-bold text-white leading-[0.75] tracking-tighter uppercase">
              <motion.span
                initial={{ opacity: 0, y: 150, skewY: 10 }}
                whileInView={{ opacity: 1, y: 0, skewY: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 1.5, 
                  ease: [0.16, 1, 0.3, 1],
                  delay: 0.2
                }}
                className="block text-white/10"
              >
                TAEKWONDO
              </motion.span>
              
              <div className="mt-12 flex flex-col md:flex-row md:items-center gap-x-24 gap-y-12">
                {titleWords.map((word, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.8, x: -100, filter: 'blur(30px)' }}
                    whileInView={{ opacity: 1, scale: 1, x: 0, filter: 'blur(0px)' }}
                    viewport={{ once: true }}
                    transition={{ 
                      duration: 1.8, 
                      delay: 0.6 + (i * 0.4),
                      ease: [0.16, 1, 0.3, 1]
                    }}
                    className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-blue-700 filter drop-shadow-[0_0_30px_rgba(37,99,235,0.4)] leading-tight pb-4"
                  >
                    {word === 'HUYNH' || word === 'HUỲNH' ? 'HUỲNH' : word === 'LAM' || word === 'LÂM' ? 'LÂM' : word}
                  </motion.span>
                ))}
              </div>
            </h1>
          </div>

          <div className="flex flex-wrap gap-6 mt-16">
            <motion.a
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              href="#about"
              className="flex items-center justify-center px-8 py-4 bg-white text-black rounded-sm font-bold text-[10px] uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all shadow-2xl"
            >
              {t('nav.about')}
            </motion.a>
            <motion.a
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              href="#schedule"
              className="flex items-center justify-center px-8 py-4 border border-white/20 text-white rounded-sm font-bold text-[10px] uppercase tracking-widest hover:bg-white hover:text-black transition-all"
            >
              {t('nav.schedule')}
            </motion.a>
            <motion.a
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
              href="#achievements"
              className="flex items-center justify-center px-8 py-4 border border-white/20 text-white rounded-sm font-bold text-[10px] uppercase tracking-widest hover:bg-white hover:text-black transition-all"
            >
              {t('nav.achievements')}
            </motion.a>
            <motion.a
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              href="#gallery"
              className="flex items-center justify-center px-8 py-4 border border-white/20 text-white rounded-sm font-bold text-[10px] uppercase tracking-widest hover:bg-white hover:text-black transition-all"
            >
              {t('nav.gallery')}
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Decorative Minimalist Elements */}
      <div className="absolute top-1/4 right-0 w-1/3 h-px bg-gradient-to-l from-blue-600/50 to-transparent" />
      <div className="absolute bottom-1/4 left-0 w-1/4 h-px bg-gradient-to-r from-blue-600/30 to-transparent" />
    </section>
  );
}
