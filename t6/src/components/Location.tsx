import { motion } from 'motion/react';
import { contactInfo } from '../data/taekwondoData';
import { MapPin, Navigation } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Location() {
  const { t } = useLanguage();

  return (
    <section id="location" className="py-32 bg-black border-t border-white/5 flex flex-col justify-center">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center"
      >
        <div className="flex flex-col items-center max-w-4xl mx-auto">
          <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, type: "spring", stiffness: 100, damping: 20 }}
            className="w-20 h-20 bg-blue-600/10 border border-blue-600/30 rounded-full flex items-center justify-center mb-10 shadow-[0_0_50px_rgba(37,99,235,0.1)]"
          >
            <MapPin className="w-10 h-10 text-blue-600" />
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-12 mb-16 w-full">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(37, 99, 235, 0.1)" }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6 p-8 bg-neutral-900/50 border border-white/5 rounded-sm transition-all cursor-default"
            >
              <h4 className="text-blue-600 font-bold uppercase tracking-widest text-xs">{t('location.base1')}</h4>
              <p className="text-gray-300 font-mono text-sm leading-relaxed uppercase tracking-wide">
                {contactInfo.address1}
              </p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(37, 99, 235, 0.1)" }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6 p-8 bg-neutral-900/50 border border-white/5 rounded-sm transition-all cursor-default"
            >
              <h4 className="text-blue-600 font-bold uppercase tracking-widest text-xs">{t('location.base2')}</h4>
              <p className="text-gray-300 font-mono text-sm leading-relaxed uppercase tracking-wide">
                {contactInfo.address2}
              </p>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row gap-6"
          >
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contactInfo.address1)}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center px-8 py-4 bg-white text-black rounded-sm font-bold text-[10px] uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all shadow-2xl group"
            >
              <Navigation className="w-4 h-4 mr-3 group-hover:rotate-12 transition-transform" />
              {t('location.directions1')}
            </a>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contactInfo.address2)}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center px-8 py-4 border border-white/10 text-white rounded-sm font-bold text-[10px] uppercase tracking-widest hover:bg-white hover:text-black transition-all group"
            >
              <Navigation className="w-4 h-4 mr-3 group-hover:rotate-12 transition-transform" />
              {t('location.directions2')}
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

