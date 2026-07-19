import React, { useState } from 'react';
import { contactInfo } from '../data/taekwondoData';
import { Phone, MessageCircle, Facebook, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

function ContactBar() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(contactInfo.phone.replace(/\s/g, ''));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  return (
    <div className="relative flex flex-col items-center">
      <motion.button
        onClick={handleCopy}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="inline-flex items-center space-x-6 bg-blue-600 hover:bg-white text-white hover:text-black px-12 py-6 rounded-full transition-all duration-300 shadow-xl group mb-8 relative overflow-hidden"
      >
        <div className="bg-white/20 group-hover:bg-black/10 p-3 rounded-full transition-colors">
          {copied ? (
            <Check className="w-6 h-6 text-green-400" />
          ) : (
            <Phone className="w-6 h-6 animate-pulse" />
          )}
        </div>
        <div className="flex flex-col items-start">
          <span className="text-3xl font-bold font-mono tracking-tighter">
            {copied ? t('footer.copied') || 'ĐÃ SAO CHÉP' : contactInfo.phone}
          </span>
        </div>
        <MessageCircle className="w-6 h-6 ml-4 opacity-0 group-hover:opacity-100 transition-opacity" />
      </motion.button>

      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute -bottom-4 bg-green-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-lg"
          >
            {t('footer.copy_success') || 'Đã sao chép số điện thoại!'}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Footer() {
  const { t } = useLanguage();
  const zaloLink = `https://zalo.me/${contactInfo.phone.replace(/\s/g, '')}`;

  return (
    <footer className="bg-black text-white py-32 border-t border-white/5">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col items-center mb-24 text-center">
          <ContactBar />
          
          <motion.a 
            href="https://www.tiktok.com/@taekwondo.huynhlam"
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center space-x-4 group cursor-pointer mb-12"
          >
            <svg 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              className="w-8 h-8 text-gray-400 group-hover:text-white transition-colors"
            >
              <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
            </svg>
            <span className="text-xl font-bold font-mono tracking-tight text-gray-400 group-hover:text-white transition-colors">
              @taekwondo.huynhlam
            </span>
          </motion.a>
        </div>

        <div className="flex flex-col items-center justify-center space-y-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center space-y-8"
          >
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
              <a 
                href="https://www.facebook.com/lam.huynh.942273" 
                target="_blank" 
                rel="noreferrer" 
                title="Facebook"
                className="transition-all hover:scale-110 grayscale hover:grayscale-0 opacity-50 hover:opacity-100 flex flex-col items-center gap-2"
              >
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center border border-white/10">
                  <Facebook className="w-8 h-8 text-white" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Facebook</span>
              </a>

              <a 
                href={zaloLink} 
                target="_blank" 
                rel="noreferrer" 
                title="Zalo"
                className="transition-all hover:scale-110 grayscale hover:grayscale-0 opacity-50 hover:opacity-100 flex flex-col items-center gap-2"
              >
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center border border-white/10 text-white font-bold text-xl">
                  Z
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Zalo</span>
                  <span className="text-[10px] font-mono text-blue-500 mt-1">{contactInfo.phone}</span>
                </div>
              </a>

              <a 
                href="https://www.tiktok.com/@taekwondo.huynhlam" 
                target="_blank" 
                rel="noreferrer" 
                title="TikTok"
                className="transition-all hover:scale-110 opacity-50 hover:opacity-100 group flex flex-col items-center gap-2"
              >
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center border border-white/10">
                  <svg 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    className="w-8 h-8 text-white"
                  >
                    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                  </svg>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">TikTok</span>
              </a>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </footer>
  );
}
