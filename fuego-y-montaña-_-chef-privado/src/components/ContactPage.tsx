import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Instagram } from 'lucide-react';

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

export default function ContactPage() {
  const [pax, setPax] = useState('');
  const [location, setLocation] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent("Nova Sol·licitud de Reserva - Sushef");
    const body = encodeURIComponent(
      `Hola Joan,\n\nM'agradaria fer una reserva amb els següents detalls:\n\n` +
      `- Nombre de persones (Pax): ${pax}\n` +
      `- Ubicació / Enllaç Maps: ${location}\n\n` +
      `Espero la teva confirmació per parlar dels detalls.\nGràcies.`
    );
    window.location.href = `mailto:sushefcerdanya@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center relative z-10 w-full mt-20 pt-8 lg:pt-0">
      <motion.div 
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="space-y-12"
      >
        {/* Reserva Form */}
        <motion.form variants={fadeUp} onSubmit={handleSubmit} className="space-y-8 pt-8 max-w-md">
          {/* Pax */}
          <div className="flex flex-col border-b border-[var(--color-ink)]/20 pb-3">
            <label className="text-[9px] tracking-widest-extra uppercase font-bold text-white mb-2">Nombre de Comensals (Pax)</label>
            <input 
              type="number" 
              min="1" 
              required
              value={pax}
              onChange={(e) => setPax(e.target.value)}
              className="bg-transparent border-none outline-none text-sm font-light text-white placeholder-white placeholder-opacity-50 w-full" 
              placeholder="Ex: 8"
            />
          </div>

          {/* Location */}
          <div className="flex flex-col border-b border-[var(--color-ink)]/20 pb-3">
            <label className="text-[9px] tracking-widest-extra uppercase font-bold text-white mb-2">Ubicació Exacta</label>
            <input 
              type="text" 
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="bg-transparent border-none outline-none text-sm font-light text-white placeholder-white placeholder-opacity-50 w-full" 
              placeholder="Adreça o enllaç de Google Maps"
            />
          </div>
          
          <button 
            type="submit"
            className="w-full bg-white text-black px-8 py-5 uppercase tracking-widest text-[10px] font-bold hover:bg-[var(--color-accent)] hover:text-white transition-colors duration-500 rounded-sm mt-4"
          >
            Sol·licitar Reserva per Correu
          </button>
        </motion.form>

        <motion.div variants={fadeUp} className="pt-4">
          <a href="https://www.instagram.com/sushefcerdanya?utm_source=qr&igsh=MXN1cjE5czNsc2o5aw==" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center p-3 rounded-full hover:bg-white/10 transition-colors text-white hover:text-[var(--color-accent)]">
            <Instagram size={24} />
          </a>
        </motion.div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="flex justify-center md:justify-end"
      >
         <img src="/ahumador_nieve.jpg" alt="Ahumador Nieve" className="w-full max-w-[500px] rounded-sm object-cover h-[600px]" />
      </motion.div>
    </div>
  );
}
