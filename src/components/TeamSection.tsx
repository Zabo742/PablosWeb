import { motion } from "framer-motion";
import pabloImg from "@/assets/pablo-team.png";

const team = [
  { name: "Pablo Castillo", role: "Fundador & Legado", description: "Visionario que creó un espacio único de calidez y estilo." },
  { name: "Paula", role: "Estilista Principal", description: "Cariñosa y profesional, el alma actual del salón." },
  { name: "Alex", role: "Estilista", description: "Especialista en cortes y peinados con estilo." },
  { name: "Víctor", role: "Peluquero", description: "Reconocido por su técnica y atención al detalle." },
  { name: "Daniel", role: "Estilista", description: "Dedicación y profesionalismo en cada servicio." },
  { name: "Vladimir", role: "Estilista", description: "Excelencia y creatividad en cada look." },
];

const TeamSection = () => {
  return (
    <section id="equipo" className="py-24 bg-salon-cream">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="font-body text-accent tracking-[0.25em] uppercase text-xs mb-3">
            Quiénes somos
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Nuestro Equipo
          </h2>
          <div className="w-16 h-0.5 bg-accent mx-auto mb-6" />
          <div className="max-w-md mx-auto">
            <img
              src={pabloImg}
              alt="Pablo y equipo"
              className="rounded-xl w-full max-w-xs mx-auto object-cover shadow-md"
            />
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-background rounded-xl p-6 text-center border border-border hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <span className="font-display text-xl font-bold text-accent">
                  {member.name.charAt(0)}
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground">
                {member.name}
              </h3>
              <p className="font-body text-accent text-sm mb-2">{member.role}</p>
              <p className="font-body text-muted-foreground text-sm">
                {member.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
