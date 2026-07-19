import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { X } from 'lucide-react';
import { 
  galleryAsset2, 
  galleryAsset3, 
  galleryAsset5, 
  galleryAsset6, 
  galleryAsset7,
  galleryAsset8,
  galleryAsset9,
  galleryAsset10,
  galleryAsset11,
  galleryAsset13,
  galleryAsset14
} from '../data/taekwondoData';
import LazyImage from './LazyImage';

const galleryImages = [
  galleryAsset2,
  galleryAsset3,
  galleryAsset5,
  galleryAsset6,
  galleryAsset7,
  galleryAsset8,
  galleryAsset9,
  galleryAsset10,
  galleryAsset11,
  galleryAsset13,
  galleryAsset14
];

export default function Gallery() {
  const { t } = useLanguage();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-32 bg-black border-t border-white/5 overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full"
      >
        <div className="mb-20">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.3em] mb-4"
          >
            {t('nav.gallery')}
          </motion.h2>
        </div>

        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: {
                staggerChildren: 0.05
              }
            }
          }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          {galleryImages.map((image, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 30, scale: 0.9 },
                show: { opacity: 1, y: 0, scale: 1 }
              }}
              transition={{ 
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1]
              }}
              onClick={() => setSelectedImage(image)}
              className="aspect-square bg-neutral-900 border border-white/5 hover:border-blue-500/50 overflow-hidden relative group rounded-sm cursor-pointer transition-all duration-500"
            >
              <LazyImage 
                src={image} 
                alt={`Taekwondo Gallery ${i + 1}`}
                className="transition-all duration-1000 group-hover:scale-110 group-hover:brightness-125 brightness-[1.05] contrast-[1.05]"
              />
              <div className="absolute inset-0 bg-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none flex items-center justify-center">
                <div className="bg-black/40 backdrop-blur-sm p-3 rounded-full scale-0 group-hover:scale-100 transition-transform duration-500">
                  <div className="w-6 h-6 border-2 border-white/50 border-t-white rounded-full animate-spin hidden" />
                  <span className="text-white text-xs font-mono uppercase tracking-widest">View</span>
                </div>
              </div>
            </motion.div>
          ))}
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
                alt="Gallery Preview" 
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
