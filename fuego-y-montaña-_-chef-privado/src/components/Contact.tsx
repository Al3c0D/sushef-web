import { motion } from 'motion/react';

export default function Contact() {
  return (
    <section id="reserva" className="py-32 md:py-48 bg-base px-6 md:px-12">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-16 md:gap-24">
        
        <div className="w-full md:w-1/2 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[10px] uppercase tracking-[0.3em] text-accent block mb-6">
              Concierge
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-ink leading-tight mb-6">
              Inicia la<br />Conversación
            </h2>
            <p className="font-sans text-sm text-ink-muted leading-relaxed">
              Dada la exclusividad del servicio y la preparación necesaria, recomendamos solicitar disponibilidad con al menos dos semanas de antelación.
            </p>
          </motion.div>
        </div>

        <div className="w-full md:w-1/2">
          <motion.form 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="space-y-1">
              <label className="text-[10px] uppercase tracking-[0.1em] text-ink-muted">Nombre</label>
              <input 
                type="text" 
                className="w-full bg-transparent border-b border-ink/20 py-3 text-ink focus:outline-none focus:border-ink transition-colors text-sm font-sans"
                placeholder="Su nombre"
              />
            </div>
            
            <div className="space-y-1">
              <label className="text-[10px] uppercase tracking-[0.1em] text-ink-muted">Contacto</label>
              <input 
                type="email" 
                className="w-full bg-transparent border-b border-ink/20 py-3 text-ink focus:outline-none focus:border-ink transition-colors text-sm font-sans"
                placeholder="Email o Teléfono"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase tracking-[0.1em] text-ink-muted">Detalles</label>
              <textarea 
                rows={3}
                className="w-full bg-transparent border-b border-ink/20 py-3 text-ink focus:outline-none focus:border-ink transition-colors text-sm font-sans resize-none"
                placeholder="Fecha aproximada, número de comensales, ubicación..."
              />
            </div>

            <button className="w-full py-4 mt-8 border border-accent text-accent text-xs uppercase tracking-[0.2em] hover:bg-accent hover:text-white transition-colors duration-500">
              Enviar Solicitud
            </button>
          </motion.form>
        </div>

      </div>

      <div className="mt-48 pt-12 border-t border-ink/10 flex flex-col md:flex-row justify-between items-center text-[10px] text-ink-muted uppercase tracking-[0.2em] gap-6">
        <span>© {new Date().getFullYear()} Xavi Chef Privado</span>
        <div className="flex gap-8">
          <a href="#" className="hover:text-accent transition-colors">Instagram</a>
          <a href="#" className="hover:text-accent transition-colors">Legal</a>
        </div>
        <span>Puigcerdà, La Cerdanya</span>
      </div>
    </section>
  );
}
