import { motion } from 'motion/react';

const dishes = [
  {
    name: "Arroz de alta montaña",
    desc: "Caza menor, setas de temporada, fondo oscuro reducido 48h.",
    category: "Fuego"
  },
  {
    name: "Lomo de Ciervo ahumado",
    desc: "Madera de pino negro, tubérculos asados a la brasa, demi-glace de frutos rojos.",
    category: "Bosque"
  },
  {
    name: "Trucha del Segre",
    desc: "Curada en sal de hierbas pirenaicas, emulsión de escabeche suave y huevas.",
    category: "Río"
  },
  {
    name: "Texturas de Cerdanya",
    desc: "Leche de oveja, miel cruda, romero quemado y crujiente de nueces.",
    category: "Memoria"
  }
];

export default function SignatureDishes() {
  return (
    <section id="el menú" className="py-32 md:py-48 bg-surface px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          
          <div className="md:col-span-4 lg:col-span-5 flex flex-col justify-center">
            <motion.h2 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="font-serif text-4xl md:text-5xl lg:text-7xl text-ink leading-[0.9] mb-8"
            >
              Lenguaje<br/>Comestible
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="font-sans text-sm md:text-base text-ink-muted leading-relaxed"
            >
              No hay menú fijo. Existe un diálogo constante con la temporada, los pastores locales y la tierra. La carta se escribe el mismo día que se cocina.
            </motion.p>
          </div>

          <div className="md:col-span-8 lg:col-span-7 flex flex-col justify-center">
            <div className="border-t border-ink/10">
              {dishes.map((dish, idx) => (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  key={idx}
                  className="group py-8 md:py-10 border-b border-ink/10 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer hover:bg-surface-hover/50 transition-colors px-4 -mx-4 md:px-6 md:-mx-6 rounded-lg"
                >
                  <div className="space-y-2">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-accent block">
                      {dish.category}
                    </span>
                    <h4 className="font-serif text-2xl lg:text-3xl text-ink group-hover:text-accent transition-colors">
                      {dish.name}
                    </h4>
                  </div>
                  <div className="md:max-w-[280px] lg:max-w-[320px] text-right">
                    <p className="font-sans text-xs md:text-sm text-ink-muted">
                      {dish.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
