import { motion } from "framer-motion";
import img1 from "@/assets/flowers-1.png";
import img2 from "@/assets/interior.png";
import img3 from "@/assets/flowers-2.png";
import img4 from "@/assets/entrance.png";
import img5 from "@/assets/roses.png";
import img6 from "@/assets/coffee.png";

const images = [
  { src: img1, alt: "Arreglo floral" },
  { src: img2, alt: "Interior del salón" },
  { src: img3, alt: "Flores y decoración" },
  { src: img4, alt: "Fachada Pablo's" },
  { src: img5, alt: "Rosas en el salón" },
  { src: img6, alt: "Café en Pablo's" },
];

const GallerySection = () => {
  return (
    <section id="galeria" className="py-24 bg-salon-cream">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="font-body text-accent tracking-[0.25em] uppercase text-xs mb-3">
            Nuestro espacio
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Galería
          </h2>
          <div className="w-16 h-0.5 bg-accent mx-auto" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="overflow-hidden rounded-xl aspect-square"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
