import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function Territory() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  return (
    <section id="territorio" ref={ref} className="relative h-[80vh] md:h-[100vh] w-full overflow-hidden flex items-center justify-center">
      <motion.div 
        style={{ y }}
        className="absolute inset-0 w-full h-[140%]"
      >
        <div className="absolute inset-0 bg-base/40 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2400" 
          alt="Montañas de la Cerdanya" 
          className="w-full h-full object-cover opacity-80"
        />
      </motion.div>

      <div className="relative z-20 text-center max-w-4xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-accent block mb-8">
            El Paisaje
          </span>
          <h2 className="font-serif text-3xl md:text-5xl lg:text-7xl text-ink leading-tight">
            La Cerdanya entra por los ojos y se instala en la memoria.
          </h2>
        </motion.div>
      </div>
    </section>
  );
}
