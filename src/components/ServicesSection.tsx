import { motion } from "framer-motion";
import { Scissors, Sparkles, Hand, Heart } from "lucide-react";

const services = [
  {
    icon: Scissors,
    title: "Peluquería",
    items: [
      "Corte de cabello (hombres y mujeres)",
      "Coloración y mechas",
      "Tratamientos capilares y keratina",
      "Peinados para eventos",
      "Extensiones de cabello",
    ],
  },
  {
    icon: Sparkles,
    title: "Estética Facial",
    items: [
      "Maquillaje profesional",
      "Maquillaje para novias y eventos",
      "Diseño y perfilado de cejas",
      "Tratamientos faciales",
      "Rejuvenecimiento facial",
    ],
  },
  {
    icon: Hand,
    title: "Manos y Pies",
    items: [
      "Manicure clásico y spa",
      "Pedicure",
      "Diseño y decoración de uñas",
      "Spa de uñas",
    ],
  },
  {
    icon: Heart,
    title: "Bienestar",
    items: [
      "Masajes relajantes",
      "Depilación con cera",
      "Tratamientos especiales novias",
    ],
  },
];

const ServicesSection = () => {
  return (
    <section id="servicios" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="font-body text-accent tracking-[0.25em] uppercase text-xs mb-3">
            Lo que hacemos
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Nuestros Servicios
          </h2>
          <div className="w-16 h-0.5 bg-accent mx-auto" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card rounded-xl p-6 border border-border hover:shadow-lg hover:border-accent/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-5">
                <s.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-4">
                {s.title}
              </h3>
              <ul className="space-y-2">
                {s.items.map((item) => (
                  <li
                    key={item}
                    className="font-body text-sm text-muted-foreground flex items-start gap-2"
                  >
                    <span className="text-accent mt-1.5 text-xs">●</span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
