import { motion } from 'motion/react';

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

const menuData = {
  'carta-1': {
    title: "Arrossos i Fideuà",
    number: "I.",
    src: "/xai.png",
    description: "El domini del gra i del brou. Reduccions intenses que capturen l'essència de la muntanya o del mar, cuinades lentament al foc crepitant...",
    items: [
      { name: "Arròs de Muntanya", desc: "Amb costella de porc Ral, salsitxa esparracada i bolets de temporada." },
      { name: "Fideuà Rossejada", desc: "Amb pìpa de marisc, allioli suau de safrà i cloïses." },
      { name: "Arròs Negre del Senyoret", desc: "Amb sipionets de costa i carxofa cruixent (en temporada)." },
      { name: "Socarrat de Caça", desc: "Arròs sec de cérvol i romaní silvestre." }
    ]
  },
  'carta-2': {
    title: "A la Brasa Salvatge",
    number: "II.",
    src: "/carta-2.png",
    description: "On el foc i la llenya d'alzina es troben amb el millor producte. Cocció ancestral i primitiva amb un enfocament d'alta cuina.",
    items: [
      { name: "Costellam de Xai", desc: "Lletó cuinat a la creu durant 6 hores amb farigola." },
      { name: "Chuletón de Vaca Vella", desc: "Carn madurada 45 dies, caramel·lització extrema i cor roig." },
      { name: "Rodaballo a la Graella", desc: "Amb el seu pil-pil i esquitxos de llima cremada." },
      { name: "Escalivada de Braseria", pecs: "Pebrot, albergínia i ceba rostits a la cendra viva amb regalèssia." }
    ]
  },
  'carta-3': {
    title: "El Final Dolç",
    number: "III.",
    src: "/postres.png",
    description: "Contrastes de temperatures i textures amargues, àcides i voluptuoses que netegen i tanquen el ritual gastronòmic.",
    items: [
      { name: "Bosc Negre", desc: "Textura de cacau pur, terra de garrofa i gelat de fruits rojos." },
      { name: "Festuc i Sal", desc: "Pistatxo temperat amb escates de sal Maldon i oli d'oliva verge extra." },
      { name: "Torró Fos", desc: "Cruixent de massapà trencat sota una crema anglesa de romaní." }
    ]
  }
};

export default function MenuDetailPage({ currentPage }: { currentPage: string }) {
  // Use 'carta-1' as fallback if not matched for safety
  const data = menuData[currentPage as keyof typeof menuData] || menuData['carta-1'];

  return (
    <motion.div 
      className="w-full flex flex-col md:flex-row gap-16 lg:gap-24 items-start relative z-10"
      initial="hidden"
      animate="visible"
      variants={staggerContainer}
    >
      {/* Expanded Image (Left Column) */}
      <motion.div 
        variants={fadeUp}
        className="w-full md:w-1/2 sticky top-32"
      >
        <div className="flex items-center gap-4 mb-6">
          <span className="text-sm font-serif italic text-[var(--color-ink)] opacity-50">
            {data.number}
          </span>
          <div className="h-[1px] w-8 bg-[var(--color-accent)] origin-left" />
          <span className="text-[10px] tracking-widest uppercase font-bold text-[var(--color-ink)]">
            Proposta
          </span>
        </div>

        <div className="w-full relative overflow-hidden bg-[var(--color-base)] border grid-line shadow-2xl rounded-sm" style={{ aspectRatio: '3/4' }}>
          <img 
            src={data.src} 
            alt={data.title} 
            className="w-full h-full object-cover mix-blend-multiply" 
            onError={(e) => { 
                e.currentTarget.src = `https://placehold.co/800x1200/f0eae1/111827?text=Sube+${data.src.replace('/', '')}+a+/public`; 
                e.currentTarget.classList.remove('mix-blend-multiply') 
            }} 
          />
          <div className="absolute inset-0 border-[8px] md:border-[16px] border-[var(--color-base)] opacity-50 pointer-events-none mix-blend-overlay"></div>
        </div>
      </motion.div>

      {/* Menu Details (Right Column) */}
      <motion.div 
        variants={staggerContainer}
        className="w-full md:w-1/2 flex flex-col pt-0 md:pt-16"
      >
        <motion.h1 
          variants={fadeUp} 
          className="font-serif text-5xl md:text-6xl lg:text-7xl leading-none text-[var(--color-ink)] mb-8"
        >
          {data.title}
        </motion.h1>
        
        <motion.p 
          variants={fadeUp} 
          className="text-sm md:text-base leading-relaxed opacity-80 text-[var(--color-ink)] font-light mb-16 max-w-lg"
        >
          {data.description}
        </motion.p>
        
        <motion.div variants={fadeUp} className="w-full h-[1px] bg-[var(--color-ink)] opacity-10 mb-12"></motion.div>

        {/* Dish List */}
        <div className="flex flex-col gap-10">
          {data.items.map((item, idx) => (
            <motion.div 
              key={idx}
              variants={fadeUp}
              className="group flex flex-col"
            >
              <h4 className="font-serif text-2xl text-[var(--color-ink)] mb-3 group-hover:text-[var(--color-accent)] transition-colors">
                {item.name}
              </h4>
              <p className="text-xs tracking-wide opacity-70 text-[var(--color-ink)] uppercase leading-relaxed font-bold">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
        
        <motion.div variants={fadeUp} className="mt-20 flex items-center gap-6">
          <div className="h-[1px] flex-grow bg-[var(--color-ink)] opacity-10"></div>
          <span className="text-[10px] tracking-widest-extra uppercase font-bold text-[var(--color-accent)] text-center">
            Adaptem el menú al vostre esdeveniment
          </span>
          <div className="h-[1px] flex-grow bg-[var(--color-ink)] opacity-10"></div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
