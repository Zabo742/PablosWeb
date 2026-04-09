import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    text: "Un lugar mágico y acogedor donde te sientes como en casa. La atención es increíble y siempre salgo feliz con mi cabello.",
    author: "Cliente fiel",
    years: "10+ años",
  },
  {
    text: "Calidez, profesionalismo y un café delicioso mientras te consienten. No me cambiaría por nada, es mi peluquería de siempre.",
    author: "Cliente habitual",
    years: "8 años",
  },
  {
    text: "Excelentes profesionales que escuchan lo que quieres y asesoran con cariño. Los resultados siempre superan mis expectativas.",
    author: "Cliente satisfecha",
    years: "5 años",
  },
  {
    text: "El ambiente es familiar y relajante. Desde que llegué por primera vez, supe que era mi lugar. 100% recomendable.",
    author: "Nueva clienta",
    years: "2 años",
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonios" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="font-body text-accent tracking-[0.25em] uppercase text-xs mb-3">
            Lo que dicen
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Testimonios
          </h2>
          <div className="w-16 h-0.5 bg-accent mx-auto mb-4" />
          <div className="flex items-center justify-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 text-salon-gold fill-salon-gold" />
            ))}
          </div>
          <p className="font-body text-muted-foreground text-sm">
            4.9 de 5 · Más de 170 reseñas en Google
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card rounded-xl p-8 border border-border relative"
            >
              <Quote className="w-8 h-8 text-accent/20 absolute top-6 right-6" />
              <p className="font-body text-foreground/90 leading-relaxed mb-6 italic">
                "{t.text}"
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-body font-bold text-foreground text-sm">{t.author}</p>
                  <p className="font-body text-muted-foreground text-xs">{t.years} visitando Pablo's</p>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-3.5 h-3.5 text-salon-gold fill-salon-gold" />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="https://www.google.com/maps/place/Pablo's"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-accent hover:underline text-sm"
          >
            Ver más opiniones en Google →
          </a>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
