/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import CustomCursor from './components/CustomCursor';
import MenuSection from './components/MenuSection';
import MenuDetailPage from './components/MenuDetailPage';
import ContactPage from './components/ContactPage';
import WhatsAppButton from './components/WhatsAppButton';
import QuiSomPage from './components/QuiSomPage';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } 
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

import { Menu, X } from 'lucide-react';

export type PageType = 'home' | 'contacto' | 'carta-1' | 'carta-2' | 'carta-3' | 'qui-som';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigateTo = (page: PageType, hash?: string) => {
    setCurrentPage(page);
    setIsMobileMenuOpen(false);
    setTimeout(() => {
      if (hash) {
        const element = document.getElementById(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="min-h-screen flex flex-col max-w-[1177px] w-full mx-auto relative bg-black text-white">
      <div className="grain"></div>
      <CustomCursor />
      <WhatsAppButton />
      
      {/* Header - Fixed & Blended */}
      <header className="fixed top-0 w-full max-w-[1177px] h-20 flex items-center justify-between px-6 md:px-12 z-50 bg-black/80 backdrop-blur-md border-b border-white/10 transition-all">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigateTo('home')}>
          <img src="/logo.png" alt="Sushef Logo" className="h-[40px] md:h-[50px] object-contain" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
          <div className="flex flex-col">
            <span className="font-serif text-xl md:text-2xl text-white font-bold tracking-tighter">SUSHEF</span>
            <span className="text-[8px] md:text-[9px] tracking-widest-extra uppercase opacity-60 text-white -mt-1 hidden md:block">Joan Dolcet</span>
          </div>
        </div>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-3 text-[10px] tracking-widest-extra uppercase font-bold">
          <button onClick={() => navigateTo('home', 'filosofia')} className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-sm px-6 py-2 rounded-full hover:bg-white/20 hover:border-white/30 hover:text-[var(--color-accent)] transition-all text-white flex items-center justify-center">L'ESSÈNCIA</button>
          <button onClick={() => navigateTo('qui-som')} className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-sm px-6 py-2 rounded-full hover:bg-white/20 hover:border-white/30 hover:text-[var(--color-accent)] transition-all text-white flex items-center justify-center">QUI SOM</button>
          <button onClick={() => navigateTo('contacto')} className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-sm px-6 py-2 rounded-full hover:bg-white/20 hover:border-white/30 hover:text-[var(--color-accent)] transition-all text-white flex items-center justify-center">CONTACTE</button>
        </nav>
        
        <div className="w-32 text-right hidden lg:block">
          <button onClick={() => navigateTo('contacto')} className="text-[10px] tracking-widest-extra uppercase text-[var(--color-accent)] font-bold border-b border-[var(--color-accent)] pb-1 hover:text-white hover:border-white transition-colors">
            Reservar
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white hover:text-[var(--color-accent)] transition-colors p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden fixed inset-0 z-40 bg-black/95 backdrop-blur-xl pt-24 px-6 flex flex-col gap-6"
          >
            <nav className="flex flex-col gap-4 text-sm tracking-widest-extra uppercase font-bold items-center text-center mt-12">
              <button onClick={() => navigateTo('home', 'filosofia')} className="w-full max-w-[250px] bg-white/10 border border-white/20 py-4 rounded-full text-white hover:bg-[var(--color-accent)] transition-all">L'ESSÈNCIA</button>
              <button onClick={() => navigateTo('qui-som')} className="w-full max-w-[250px] bg-white/10 border border-white/20 py-4 rounded-full text-white hover:bg-[var(--color-accent)] transition-all">QUI SOM</button>
              <button onClick={() => navigateTo('contacto')} className="w-full max-w-[250px] bg-white/10 border border-white/20 py-4 rounded-full text-white hover:bg-[var(--color-accent)] transition-all">CONTACTE</button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <AnimatePresence mode="wait">
        {currentPage === 'home' && (
          <motion.main 
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
            className="w-full flex w-full flex-col pt-0 flex-grow"
          >
            {/* Section 1: Hero */}
            <section 
              className="px-6 md:px-12 pt-32 pb-16 flex flex-col justify-center items-center bg-black relative border-b border-white/10 grid-line mx-auto w-full max-w-[1177px]"
            >
              {/* Decorative background text */}
              <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-full flex justify-center pointer-events-none opacity-[0.02] select-none z-0">
                <span className="font-serif text-[18vw] whitespace-nowrap text-white font-bold tracking-tighter">CERDANYA</span>
              </div>

              <div className="w-full mx-auto flex flex-col items-center relative z-10">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="text-center w-full flex flex-col items-center"
                >
                  <span className="text-[10px] tracking-widest-extra uppercase block mb-6 text-[var(--color-accent)] font-bold shrink-0">
                    El gra i el foc
                  </span>
                  <div className="w-full flex justify-center">
                    <img src="/img_portada.png" alt="Arrossos d'Alçada" className="w-full max-w-[1000px] h-auto object-contain" />
                  </div>
                </motion.div>
              </div>
            </section>

        {/* Section 2: Filosofía */}
        <section id="filosofia" className="py-24 md:py-32 px-6 md:px-12 relative bg-black text-white">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            {/* Left side: Image */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="flex justify-center items-center w-full"
            >
              <img src="/img_div_sec_2.png" alt="Filosofia" className="w-[80vw] max-w-[500px] h-auto object-contain" />
            </motion.div>

            {/* Right side: Images */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-center gap-8 w-full max-w-[260px] mx-auto lg:mx-0"
            >
              <div className="w-full h-auto overflow-hidden rounded-sm relative">
                <img 
                  src="/fot_2.jpg" 
                  alt="Arròs" 
                  className="w-full h-auto object-cover transition-all duration-700 hover:scale-105"
                />
              </div>
              <div className="w-full h-auto overflow-hidden rounded-sm relative">
                <img 
                  src="/arroz_1.jpg" 
                  alt="Arròs Detall" 
                  className="w-full h-auto object-cover transition-all duration-700 hover:scale-105"
                />
              </div>
              <div className="w-full h-auto overflow-hidden rounded-sm relative">
                <img 
                  src="/cordero.jpg" 
                  alt="Cordero" 
                  className="w-full h-auto object-cover transition-all duration-700 hover:scale-105"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Footer Images */}
        <section className="w-full flex flex-col items-center bg-black relative z-10">
          <img src="/footer_1.png" alt="Footer 1" className="w-full max-w-[1177px] h-auto object-contain" />
          <img src="/footer_2.png" alt="Footer 2" className="w-full max-w-[1177px] h-auto object-contain" />
        </section>

          </motion.main>
        )}

        {currentPage === 'contacto' && (
          <motion.main 
            key="contacto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
            className="w-full min-h-screen flex items-center justify-center py-32 px-6 relative flex-grow bg-black z-20"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full flex justify-center pointer-events-none opacity-[0.03] select-none">
              <span className="font-serif text-[24vw] whitespace-nowrap text-white font-bold tracking-tighter">SUSHEF</span>
            </div>
            
            <ContactPage />
          </motion.main>
        )}

        {currentPage === 'qui-som' && (
          <motion.main 
            key="qui-som"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
            className="w-full min-h-screen flex flex-col items-center py-32 px-6 relative flex-grow bg-black z-20"
          >
            <QuiSomPage />
          </motion.main>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {currentPage.startsWith('carta') && (
          <motion.main 
            key={currentPage}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
            className="w-full min-h-screen pt-32 pb-24 px-6 relative flex-grow bg-black z-20"
          >
            <div className="max-w-7xl mx-auto">
              <MenuDetailPage currentPage={currentPage} />
            </div>
          </motion.main>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="py-8 bg-black border-t border-white/10 flex flex-col md:flex-row items-center justify-between px-6 md:px-12 text-[9px] tracking-widest-extra uppercase opacity-60 text-white gap-4 relative z-10 w-full mt-auto">
        <span>© {new Date().getFullYear()} SUSHEF · JOAN DOLCET</span>
        <span className="hidden md:inline">GASTRONOMIA · LA CERDANYA</span>
        <span>EXPERIÈNCIA VIBE · VOL. II</span>
      </footer>
    </div>
  );
}
