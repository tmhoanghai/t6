import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { achievementCategories, chungImage } from '../data/taekwondoData';
import { useLanguage } from '../context/LanguageContext';
import { X } from 'lucide-react';
import LazyImage from './LazyImage';

export default function Achievements() {
  const { t, lang } = useLanguage();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="achievements" className="py-32 bg-black border-t border-white/5 overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mb-24"
        >
          <h3 className="text-5xl font-bold text-white tracking-tighter uppercase mb-12 flex items-center">
            {t('achievements.title')}
          </h3>
          
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              onClick={() => setSelectedImage(chungImage)}
              className="w-full aspect-[21/9] bg-neutral-900 border border-white/5 overflow-hidden rounded-sm mb-20 shadow-2xl shadow-blue-900/10 cursor-pointer group"
            >
              <LazyImage 
                src={chungImage} 
                alt="Đội ngũ Taekwondo" 
                className="brightness-[1.05] contrast-[1.05] transition-transform duration-1000 group-hover:scale-105"
              />
            </motion.div>
        </motion.div>

        <div className="space-y-32">
          {achievementCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: catIndex * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.h4 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-2xl font-bold text-white uppercase tracking-widest font-mono border-l-4 border-blue-600 pl-6 mb-12"
              >
                {lang === 'vi' ? category.title : category.title.replace('Giải thể thao học sinh', 'Student Sports Tournament').replace('Hội thi thể thao Học sinh', 'Student Sports Festival').replace('Giải Taekwondo năng khiếu', 'Taekwondo Gifted Tournament').replace('Kì thi lên đai', 'Belt Promotion Exam')}
              </motion.h4>
              
              <motion.div 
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
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {category.images.map((img, imgIndex) => (
                  <motion.div
                    key={imgIndex}
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      show: { opacity: 1, y: 0 }
                    }}
                    transition={{ duration: 0.6 }}
                    whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(37, 99, 235, 0.2)" }}
                    onClick={() => setSelectedImage(img)}
                    className={`relative aspect-[4/3] bg-neutral-900 border border-white/5 group overflow-hidden flex items-center justify-center transition-all duration-500 cursor-pointer`}
                  >
                    <LazyImage 
                      src={img} 
                      alt={`${category.title} - ${imgIndex + 1}`}
                      className="transition-all duration-500 group-hover:scale-110 group-hover:brightness-125 brightness-[1.02] contrast-[1.02]"
                    />
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false }}
          transition={{ delay: 0.5 }}
          className="mt-32 flex items-center justify-center space-x-8 grayscale opacity-30"
        >
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-white/20" />
          <p className="text-[8px] font-bold text-white uppercase tracking-[0.5em] whitespace-nowrap">
            Vinh quang thuộc về người kiên trì
          </p>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-white/20" />
        </motion.div>
      </motion.div>

      {/* Full Screen Overlay */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-12 cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-full max-h-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={selectedImage} 
                alt="Achievement Preview" 
                loading="lazy"
                className="max-w-full max-h-[90vh] object-contain rounded-sm shadow-2xl border border-white/10"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 text-white/50 hover:text-white transition-colors p-2"
              >
                <X size={32} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
