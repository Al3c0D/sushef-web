import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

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
    transition: { staggerChildren: 0.1 }
  }
};

const menus = [
  { id: 'carta-1', number: 'I.', title: 'Arrossos i Fideuà', src: '/xai.png' },
  { id: 'carta-2', number: 'II.', title: 'A la Brasa Salvatge', src: '/carta-2.png' },
  { id: 'carta-3', number: 'III.', title: 'El Final Dolç', src: '/postres.png' }
];

export default function MenuSection({ onNavigate }: { onNavigate?: (page: any, hash?: string) => void }) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="carta" className="pt-16 md:pt-24 pb-24 md:pb-48 bg-black border-t border-white/10 grid-line relative overflow-hidden transition-colors duration-700">

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-20">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col"
        >
          {/* Header Editorial */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 gap-12">
            <div className="max-w-2xl">
              <motion.span variants={fadeUp} className="text-[10px] tracking-widest-extra uppercase block mb-6 text-[var(--color-accent)] font-bold">
                 02 / Proposta Gastronòmica
              </motion.span>
              <motion.h2 variants={fadeUp} className="font-serif text-5xl md:text-7xl leading-[1.1] text-white">
                 Arrel, <span className="italic text-white/90">paciència</span> <br className="hidden md:block" /> i foc viu.
              </motion.h2>
            </div>
            <motion.div variants={fadeUp} className="max-w-sm lg:pb-4">
              <div className="h-[2px] w-12 bg-white mb-6 opacity-20"></div>
              <p className="text-sm leading-relaxed opacity-80 text-white font-light">
                La nostra carta és un testimoni de la vall. Dissenyada respectant les estacions, prioritza carns de pastura locals, provisions d'alçada i arrossos cuinats amb tècnica impecable sota el fum de La Cerdanya.
              </p>
            </motion.div>
          </div>
          
          {/* Menus Presentation - Typographic List (Propuesta B) */}
          <div className="w-full flex flex-col items-center justify-center mt-12 pb-32">
            {menus.map((menu, i) => (
              <motion.div 
                key={menu.id}
                variants={fadeUp}
                className="w-full border-b border-white/10 last:border-b-0 py-8 md:py-12 flex flex-col group cursor-pointer"
                onClick={() => onNavigate?.(menu.id)}
              >
                <div className="flex flex-col md:flex-row items-baseline gap-4 md:gap-12 relative">
                  <span className="text-sm md:text-xl font-serif italic text-[var(--color-accent)] opacity-60 transition-opacity duration-300 group-hover:opacity-100">
                    {menu.number}
                  </span>
                  <h3 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-[7rem] tracking-tighter text-white transition-transform duration-500 origin-left group-hover:translate-x-4">
                    {menu.title}
                  </h3>
                  
                  {/* Veure Carta pill that appears on hover */}
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0 hidden md:block">
                     <span className="uppercase tracking-widest-extra text-[10px] font-bold text-black bg-white px-6 py-3 rounded-full">
                       Veure Carta
                     </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
