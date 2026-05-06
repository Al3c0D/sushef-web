import { motion } from 'motion/react';

const experiences = [
  {
    id: "01",
    title: "El Chef en Casa",
    description: "Una inmersión absoluta. Me traslado a tu residencia con mi equipo, vajilla y el entorno. Desde la primera llama hasta el postre, convertido en tu comedor privado.",
    img: "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&q=80&w=1600",
    alignment: "left"
  },
  {
    id: "02",
    title: "Eventos Boutique",
    description: "Celebraciones que exigen discreción y perfección. Diseñamos menús a medida para grupos selectos, maridajes de altura y una puesta en escena escultórica.",
    img: "https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&q=80&w=1600",
    alignment: "right"
  }
];

export default function Experiences() {
  return (
    <section className="py-32 px-6 md:px-12 bg-base">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex justify-between items-end border-b border-ink/10 pb-8 mb-24"
        >
          <h2 className="font-serif text-4xl md:text-6xl text-ink">Experiencias</h2>
          <span className="text-ink-muted text-xs uppercase tracking-[0.2em] hidden md:block">
            Formato Exclusivo
          </span>
        </motion.div>

        <div className="space-y-32 md:space-y-48">
          {experiences.map((exp) => (
            <div 
              key={exp.id}
              className={`flex flex-col md:flex-row gap-12 md:gap-24 items-center ${
                exp.alignment === "right" ? "md:flex-row-reverse" : ""
              }`}
            >
              <div className="w-full md:w-1/2 overflow-hidden reveal-mask">
                <motion.img 
                  initial={{ scale: 1.2, filter: "blur(10px)" }}
                  whileInView={{ scale: 1, filter: "blur(0px)" }}
                  transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                  viewport={{ once: true, margin: "-100px" }}
                  src={exp.img} 
                  alt={exp.title}
                  className="w-full aspect-[4/5] object-cover"
                />
              </div>
              
              <div className="w-full md:w-1/2 space-y-8">
                <span className="font-serif text-6xl text-ink/20 block">{exp.id}</span>
                <h3 className="font-serif text-3xl md:text-5xl text-ink">{exp.title}</h3>
                <p className="font-sans text-sm md:text-base text-ink-muted leading-relaxed max-w-md">
                  {exp.description}
                </p>
                <div className="pt-8">
                  <a href="#reserva" className="text-xs uppercase tracking-[0.2em] text-accent border-b border-accent/30 pb-2 hover:border-accent transition-colors">
                    Solicitar Propuesta
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
