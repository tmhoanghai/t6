import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export default function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="fixed top-24 right-8 z-50 flex items-center bg-black/50 backdrop-blur-md border border-white/10 rounded-full p-1 shadow-2xl">
      <button
        onClick={() => setLang('vi')}
        className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${
          lang === 'vi' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'
        }`}
      >
        VI
      </button>
      <button
        onClick={() => setLang('en')}
        className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${
          lang === 'en' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'
        }`}
      >
        EN
      </button>
    </div>
  );
}
