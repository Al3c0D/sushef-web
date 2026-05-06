import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-base">
      <motion.div 
        style={{ y, scale }}
        className="absolute inset-0 w-full h-full"
      >
        <div className="absolute inset-0 bg-base/30 z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-base/30 to-base z-10" />
        <img
          src="https://images.unsplash.com/photo-1534080564583-6be75777b70a?q=80&w=2670&auto=format&fit=crop"
          alt="Paella de autor"
          className="w-full h-full object-cover opacity-90"
        />
      </motion.div>

      <motion.div 
        style={{ opacity }}
        className="relative z-20 h-full flex flex-col justify-end pb-32 px-6 md:px-12"
      >
        <div className="max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl tracking-tight leading-[0.9] text-ink mb-6"
          >
            Fuego.<br />
            Silencio.<br />
            Territorio.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 1 }}
            className="font-sans text-sm md:text-base text-ink-muted uppercase tracking-[0.2em] max-w-md"
          >
            Alta cocina privada en el corazón de La Cerdanya.
          </motion.p>
        </div>
      </motion.div>
    </section>
  );
}
