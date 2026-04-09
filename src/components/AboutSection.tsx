import { motion } from "framer-motion";
import interiorImg from "@/assets/interior.png";
import coffeeImg from "@/assets/coffee.png";
import flowersImg from "@/assets/flowers-3.png";

const AboutSection = () => {
  return (
    <section id="nosotros" className="py-24 bg-salon-cream">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="font-body text-accent tracking-[0.25em] uppercase text-xs mb-3">
            Nuestra historia
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Sobre Pablo's
          </h2>
          <div className="w-16 h-0.5 bg-accent mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="font-display text-2xl md:text-3xl font-semibold text-foreground mb-6">
              Un legado de calidez y profesionalismo
            </h3>
            <div className="space-y-4 font-body text-muted-foreground leading-relaxed">
              <p>
                Pablo's nació del sueño de su fundador, <strong className="text-foreground">Pablo Castillo</strong>, 
                quien transformó un espacio en Providencia en un refugio donde cada cliente se siente como en casa.
              </p>
              <p>
                Hoy, su equipo continúa ese legado con la misma dedicación: atención cercana, 
                conversación, un buen café y todo el tiempo para que disfrutes mientras cuidamos tu imagen.
              </p>
              <p>
                Con más de 170 reseñas y una calificación de 4.9 estrellas, nuestros clientes 
                nos eligen año tras año por la calidez, la calidad y la confianza que encuentran en cada visita.
              </p>
            </div>
          </motion.div>

          {/* Images grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-2 gap-4"
          >
            <img
              src={interiorImg}
              alt="Interior del salón"
              className="rounded-lg object-cover w-full h-56 col-span-2"
            />
            <img
              src={coffeeImg}
              alt="Café en Pablo's"
              className="rounded-lg object-cover w-full h-40"
            />
            <img
              src={flowersImg}
              alt="Decoración floral"
              className="rounded-lg object-cover w-full h-40"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
