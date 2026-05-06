import { motion } from 'motion/react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } 
  }
};

export default function QuiSomPage() {
  return (
    <div className="w-full max-w-7xl mx-auto flex flex-col pb-24 text-white">
      {/* Introduction text */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeUp}
        className="max-w-3xl mx-auto text-center mb-20 px-4 pt-8"
      >
        <h1 className="font-serif text-5xl md:text-7xl text-white mb-10">
          QUI SOM
        </h1>
        <h2 className="font-serif text-2xl md:text-3xl leading-relaxed mb-10 text-white">
          Sushef Cerdanya neix de la mà de Joan Dolcet amb la voluntat de portar la gastronomia fora del restaurant i apropar-la a les persones, als jardins, a les masies i als espais on realment es creen els bons records.
        </h2>
        <div className="text-base md:text-lg leading-relaxed text-white font-light space-y-6">
          <p>
            Amb més de 20 anys d’experiència en l’hostaleria i venint d’una família vinculada al sector amb l’Hotel del Prado, el projecte aposta per una cuina honesta, propera i feta al moment davant dels convidats.
          </p>
          <p>
            La nostra manera d’entendre la gastronomia combina foc, tècnica i producte del territori. Arrossos, brasa, fumats i carns a la creu cuinats amb calma, respecte i passió per crear experiències autèntiques i diferents.
          </p>
          <p>
            A Sushef Cerdanya no només cuinem: reunim la gent al voltant del foc i convertim cada trobada en una experiència gastronòmica única.
          </p>
        </div>
      </motion.div>

      {/* Main image - centered */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeUp}
        className="w-full h-auto overflow-hidden rounded-sm relative mb-24 max-w-4xl mx-auto px-4"
      >
        <img 
          src="/cont_1.webp" 
          alt="Qui Som" 
          className="w-full h-auto max-h-[600px] object-cover transition-all duration-700 hover:scale-105"
        />
      </motion.div>

      {/* QUÈ FEM text */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeUp}
        className="max-w-3xl mx-auto text-center mb-20 px-4"
      >
        <h2 className="font-serif text-4xl md:text-6xl text-white mb-10">
          QUÈ FEM
        </h2>
        <div className="text-base md:text-lg leading-relaxed text-white font-light space-y-6">
          <p>
            A Sushef Cerdanya portem la gastronomia directament allà on vulguis celebrar-ho. Cuinem en viu davant dels convidats i transformem qualsevol espai en una experiència gastronòmica única.
          </p>
          <p>
            Oferim serveis de xef privat per a celebracions, aniversaris, reunions familiars, esdeveniments d’empresa, casaments i trobades especials, sempre amb una proposta personalitzada i adaptada a cada ocasió.
          </p>
          <p>
            La nostra cuina gira al voltant del foc, la brasa i el producte de proximitat:
          </p>
          <ul className="text-left max-w-sm mx-auto list-disc pl-5 my-6 space-y-2">
            <li>Arrossos i fideuàs</li>
            <li>Brasa i BBQ smoke</li>
            <li>Carns a la creu</li>
            <li>Fumats i cuina lenta</li>
            <li>Menús personalitzats</li>
            <li>Producte local i de temporada</li>
          </ul>
          <p>
            Ens encarreguem de portar la cuina, preparar el servei i cuinar al moment perquè vosaltres només us hàgiu de preocupar de gaudir de l’experiència.
          </p>
        </div>
      </motion.div>

      {/* Two side-by-side images at the bottom */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeUp}
        className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-4xl mx-auto px-4"
      >
        <div className="w-full h-[300px] md:h-[450px] overflow-hidden rounded-sm relative">
          <img 
            src="/cont_2.jpg" 
            alt="Detall 1" 
            className="w-full h-full object-cover transition-all duration-700 hover:scale-105"
          />
        </div>
        <div className="w-full h-[300px] md:h-[450px] overflow-hidden rounded-sm relative">
          <img 
            src="/cont_3.jpg" 
            alt="Detall 2" 
            className="w-full h-full object-cover transition-all duration-700 hover:scale-105"
          />
        </div>
      </motion.div>
    </div>
  );
}
