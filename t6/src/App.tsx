import Header from './components/Header';
import Hero from './components/Hero';
import Instructor from './components/Instructor';
import Awards from './components/Awards';
import Schedule from './components/Schedule';
import Gallery from './components/Gallery';
import Achievements from './components/Achievements';
import Location from './components/Location';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import LanguageToggle from './components/LanguageToggle';
import { LanguageProvider } from './context/LanguageContext';

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen font-sans bg-black text-white">
        <Header />
        <main>
          <Hero />
          <Instructor />
          <Awards />
          <Gallery />
          <Achievements />
          <Schedule />
          <Location />
        </main>
        <Footer />
        <BackToTop />
      </div>
    </LanguageProvider>
  );
}
