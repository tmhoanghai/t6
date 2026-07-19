import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { gaubong1Image, ao1Image, lendai1Image } from '../data/taekwondoData';
import { X } from 'lucide-react';
import LazyImage from './LazyImage';

export default function Awards() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const awards = [
    "các em được tặng áo thun clb taekwondo huỳnh lâm",
    "kỉ niệm chương clb taekwondo huỳnh lâm",
    "huy chương clb taekwondo huỳnh lâm",
    "cờ lưu niệm niệm võ sinh xuất sắc clb taekwondo huỳnh lâm",
    "cúp của clb taekwondo huỳnh lâm",
    "các phần quà : bánh và nước , trái cây trán miệng sau kì thi thăng cấp đai clb taekwondo huỳnh lâm"
  ];

  const images = [lendai1Image, gaubong1Image, ao1Image];

  return (
    <section className="py-32 bg-black border-t border-white/5 overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full"
      >
        <div className="mb-20">
          <h3 className="text-3xl md:text-4xl font-bold text-white uppercase tracking-tighter font-mono border-l-4 border-blue-600 pl-8 leading-tight">
            Sau các kì thi thăng cấp đai CLB Taekwondo Huỳnh Lâm:
          </h3>
        </div>

        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <div className="space-y-8">
            <ul className="space-y-6">
              {awards.map((award, index) => (
                <motion.li 
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-start gap-6 group"
                >
                  <div className="w-2 h-2 mt-3 rounded-full bg-blue-600 group-hover:scale-150 transition-transform duration-500 shrink-0 shadow-[0_0_10px_rgba(37,99,235,0.5)]" />
                  <span className="text-lg md:text-xl text-neutral-400 leading-relaxed group-hover:text-white transition-colors duration-500 font-mono">
                    {award}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-6 h-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setSelectedImage(images[0])}
              className="relative aspect-square bg-neutral-900 border border-white/5 overflow-hidden rounded-sm group col-span-2 cursor-pointer"
            >
              <LazyImage 
                src={images[0]} 
                alt="Promotion Exam" 
                className="transition-all duration-1000 group-hover:scale-110 object-cover brightness-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            </motion.div>
            {images.slice(1).map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + (i * 0.2), duration: 1, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setSelectedImage(img)}
                className="relative aspect-[4/5] bg-neutral-900 border border-white/5 overflow-hidden rounded-sm group cursor-pointer"
              >
                <LazyImage 
                  src={img} 
                  alt="Reward Item" 
                  className="transition-all duration-1000 group-hover:scale-110 object-cover"
                />
              </motion.div>
            ))}
          </div>
        </div>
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
                alt="Award Preview" 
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
