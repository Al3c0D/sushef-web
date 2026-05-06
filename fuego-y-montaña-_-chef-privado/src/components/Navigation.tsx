import { motion, useScroll, useTransform } from 'motion/react';

export default function Navigation() {
  const { scrollY } = useScroll();
  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ["rgba(255, 250, 240, 0)", "rgba(255, 250, 240, 0.9)"]
  );
  const backdropFilter = useTransform(
    scrollY,
    [0, 100],
    ["blur(0px)", "blur(12px)"]
  );

  return (
    <motion.header
      style={{ backgroundColor, backdropFilter }}
      className="fixed top-0 left-0 right-0 z-50 flex items-start justify-between px-6 py-8 md:px-12 md:py-10 transition-colors"
    >
      <a href="#" className="group flex flex-col items-start gap-1">
        <span className="font-serif text-xl tracking-widest uppercase text-ink group-hover:text-ink/80 transition-colors">
          Abel
        </span>
        <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-ink-muted">
          Chef Privado
        </span>
      </a>

      <nav className="hidden md:flex gap-8 items-center">
        {['Manifiesto', 'El Menú', 'Territorio'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-[11px] uppercase tracking-[0.15em] text-ink-muted hover:text-ink transition-colors font-medium"
          >
            {item}
          </a>
        ))}
      </nav>

      <a
        href="#reserva"
        className="text-[11px] uppercase tracking-[0.15em] text-ink border border-ink/20 px-6 py-3 rounded-full hover:bg-ink hover:text-base transition-all duration-300"
      >
        Solicitar
      </a>
    </motion.header>
  );
}
