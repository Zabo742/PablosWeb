import { motion } from "framer-motion";
import { Star, MapPin } from "lucide-react";
import entranceImg from "@/assets/entrance.png";

const HeroSection = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={entranceImg}
          alt="Pablo's Beauty Center"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-salon-espresso/80 via-salon-espresso/50 to-transparent" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <p className="font-body text-salon-gold tracking-[0.3em] uppercase text-sm mb-4">
            Centro de Estética & Peluquería
          </p>
          <h1 className="font-display text-5xl md:text-7xl font-bold text-primary-foreground leading-tight mb-6">
            Pablo's
          </h1>
          <p className="font-body text-primary-foreground/90 text-lg md:text-xl leading-relaxed mb-8 max-w-lg">
            Un lugar donde cuidamos tu imagen mientras te relajas en un ambiente familiar, cálido y profesional.
          </p>

          <div className="flex flex-wrap gap-4 mb-8">
            <a
              href="https://wa.me/56994383574"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-7 py-3.5 rounded-full font-body font-bold text-sm tracking-wide hover:brightness-110 transition"
            >
              Reserva tu hora
            </a>
            <a
              href="#servicios"
              className="inline-flex items-center gap-2 border-2 border-primary-foreground/40 text-primary-foreground px-7 py-3.5 rounded-full font-body font-bold text-sm tracking-wide hover:bg-primary-foreground/10 transition"
            >
              Ver servicios
            </a>
          </div>

          <div className="flex items-center gap-6 text-primary-foreground/80 text-sm font-body">
            <div className="flex items-center gap-1.5">
              <Star className="w-4 h-4 text-salon-gold fill-salon-gold" />
              <span className="font-bold text-primary-foreground">4.9</span>
              <span>· +170 reseñas</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4" />
              <span>Providencia, Santiago</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
