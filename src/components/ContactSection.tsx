import { motion } from "framer-motion";
import { MapPin, Phone, Clock, MessageCircle } from "lucide-react";

const schedule = [
  { day: "Lunes", hours: "Cerrado" },
  { day: "Martes", hours: "10:30 – 18:00" },
  { day: "Miércoles", hours: "10:30 – 18:00" },
  { day: "Jueves", hours: "10:30 – 18:00" },
  { day: "Viernes", hours: "10:30 – 18:00" },
  { day: "Sábado", hours: "9:00 – 14:00" },
  { day: "Domingo", hours: "Cerrado" },
];

const ContactSection = () => {
  return (
    <section id="contacto" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="font-body text-accent tracking-[0.25em] uppercase text-xs mb-3">
            Encuéntranos
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Ubicación y Contacto
          </h2>
          <div className="w-16 h-0.5 bg-accent mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-8"
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-1">
                <MapPin className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground">Dirección</h3>
                <p className="font-body text-muted-foreground text-sm">
                  Francisco Bilbao, Av. Ricardo Lyon 2190<br />
                  Providencia, Región Metropolitana, Chile
                </p>
                <p className="font-body text-accent text-xs mt-1">
                  Locomoción "a la puerta" · Zona muy accesible
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-1">
                <Phone className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground">Teléfono / WhatsApp</h3>
                <a
                  href="tel:+56994383574"
                  className="font-body text-muted-foreground text-sm hover:text-accent transition-colors"
                >
                  +56 9 9438 3574
                </a>
                <p className="font-body text-accent text-xs mt-1">
                  Se recomienda reservar hora
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-1">
                <Clock className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">Horario</h3>
                <div className="space-y-1">
                  {schedule.map((s) => (
                    <div key={s.day} className="flex justify-between font-body text-sm max-w-xs">
                      <span className={s.hours === "Cerrado" ? "text-muted-foreground" : "text-foreground"}>
                        {s.day}
                      </span>
                      <span className={s.hours === "Cerrado" ? "text-muted-foreground" : "text-foreground font-medium"}>
                        {s.hours}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="font-body text-muted-foreground text-xs mt-2">
                  Horarios pueden variar en feriados · Confirmar por teléfono
                </p>
              </div>
            </div>

            <a
              href="https://wa.me/56994383574"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-7 py-3.5 rounded-full font-body font-bold text-sm hover:bg-accent transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Escríbenos por WhatsApp
            </a>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-xl overflow-hidden border border-border h-[400px] lg:h-full min-h-[350px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3329.5!2d-70.61!3d-33.43!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sAv.+Ricardo+Lyon+2190%2C+Providencia!5e0!3m2!1ses!2scl!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación Pablo's"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
