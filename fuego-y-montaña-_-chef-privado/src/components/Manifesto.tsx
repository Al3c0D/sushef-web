import { motion } from 'motion/react';

export default function Manifesto() {
  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] }
  };

  return (
    <section id="manifiesto" className="relative py-32 md:py-48 px-6 md:px-12 bg-base flex flex-col items-center justify-center min-h-screen">
      <div className="max-w-3xl mx-auto text-center space-y-12">
        <motion.div {...fadeInUp} className="text-accent text-[10px] uppercase tracking-[0.3em]">
          Manifiesto
        </motion.div>
        
        <motion.h2 
          {...fadeInUp}
          className="font-serif text-3xl md:text-5xl lg:text-6xl text-ink leading-tight text-balance"
        >
          No cocino para alimentar.<br/>
          Cocino para detener el tiempo.
        </motion.h2>

        <motion.div {...fadeInUp} className="space-y-6 text-ink-muted text-sm md:text-base md:leading-relaxed font-light text-pretty max-w-xl mx-auto">
          <p>
            En La Cerdanya el frío esculpe el paisaje y el fuego devuelve la vida. Mi cocina nace de este contraste absoluto. Humo, piedra, temporalidad cruda y el silencio de las cumbres.
          </p>
          <p>
            Lejos del ruido de los restaurantes, propongo un retorno a la intimidad. Una experiencia diseñada exclusivamente para la privacidad de tu casa, donde los arroces de montaña se terminan frente a ti y las brasas marcan el ritmo de la velada.
          </p>
        </motion.div>

        <motion.div {...fadeInUp} className="pt-8">
          <div className="w-[1px] h-24 bg-ink/20 mx-auto" />
        </motion.div>
      </div>
    </section>
  );
}
