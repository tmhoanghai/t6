import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone } from 'lucide-react';
import { useState } from 'react';
import { contactInfo } from '../data/taekwondoData';
import logoImage from '../assets/images/logo.jpg';
import { useLanguage } from '../context/LanguageContext';

export default function Header() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: t('nav.about'), href: '#about' },
    { name: t('nav.schedule'), href: '#schedule' },
    { name: 'Thành tích', href: '#achievements' },
    { name: t('nav.gallery'), href: '#gallery' },
  ];

  return (
    <nav className="fixed w-full h-24 flex items-center justify-between px-6 md:px-12 z-[100] bg-black/50 backdrop-blur-sm border-b border-white/5">
      <div className="flex items-center h-full">
        {/* Logo removed as requested */}
      </div>

      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-12 h-12 flex items-center justify-center border border-white/10 text-white hover:bg-white hover:text-black transition-all rounded-sm"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute right-0 mt-4 w-64 bg-neutral-900 border border-white/10 p-2 shadow-2xl z-[110]"
            >
              <div className="flex flex-col space-y-1">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="px-4 py-3 text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-white hover:bg-white/5 transition-all font-mono"
                  >
                    {link.name}
                  </a>
                ))}
                <div className="h-px bg-white/5 my-2" />
                <a
                  href={`tel:${contactInfo.phone.replace(/\s/g, '')}`}
                  className="px-4 py-3 flex items-center text-xs font-bold text-blue-500 font-mono tracking-widest hover:text-white transition-colors"
                >
                  <Phone className="w-3 h-3 mr-3" />
                  {contactInfo.phone}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}
