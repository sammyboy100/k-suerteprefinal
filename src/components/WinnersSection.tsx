import { motion } from "framer-motion";
import { Trophy, Sparkles, Crown, Medal, Award, MapPin } from "lucide-react";
import { WinnerPolaroid } from "./winners/WinnerPolaroid";
import { WinnersStats } from "./winners/WinnersStats";

export const winners = [
  {
    name: "María García",
    prize: "Concierto BTS en Seoul",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=400&fit=crop&crop=face",
    testimonial: "¡No puedo creer que gané! K-Suerte cambió mi vida.",
    date: "Enero 2024",
    location: "Lima",
    badge: "VIP" as const,
    rotation: -3,
  },
  {
    name: "Carlos Mendoza",
    prize: "Meet & Greet BLACKPINK",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop&crop=face",
    testimonial: "El mejor día de mi vida. Las chicas fueron súper amables.",
    date: "Diciembre 2023",
    location: "Arequipa",
    badge: "Premium" as const,
    rotation: 2,
  },
  {
    name: "Ana Lucía Vega",
    prize: "Álbum firmado Stray Kids",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=400&fit=crop&crop=face",
    testimonial: "Mi primer sorteo y gané. ¡100% real!",
    date: "Febrero 2024",
    location: "Trujillo",
    badge: "Fan" as const,
    rotation: -2,
  },
  {
    name: "Diego Ramírez",
    prize: "Entradas VIP TWICE",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=400&fit=crop&crop=face",
    testimonial: "Zona VIP con vista perfecta. ¡Gracias K-Suerte!",
    date: "Noviembre 2023",
    location: "Cusco",
    badge: "VIP" as const,
    rotation: 4,
  },
  {
    name: "Valentina Torres",
    prize: "Viaje a Korea + MAMA",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=400&fit=crop&crop=face",
    testimonial: "¡Viajé a Corea gracias a K-Suerte!",
    date: "Marzo 2024",
    location: "Lima",
    badge: "VIP" as const,
    rotation: -1,
  },
  {
    name: "Sofía Castillo",
    prize: "Photocard Set Exclusive",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=400&fit=crop&crop=face",
    testimonial: "Las photocards más lindas de mi colección.",
    date: "Abril 2024",
    location: "Chiclayo",
    badge: "Fan" as const,
    rotation: 3,
  },
];

export const WinnersSection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />

      <div className="container px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30 mb-6"
          >
            <Trophy className="w-4 h-4 text-primary" />
            <span className="text-sm font-bold text-foreground">Muro de la Fama</span>
            <Trophy className="w-4 h-4 text-accent" />
          </motion.div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-space font-black mb-4">
            NUESTROS{" "}
            <span className="text-gradient-primary">GANADORES</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Recuerdos reales de fans que cumplieron sus sueños.
            <span className="text-primary font-semibold"> ¡El próximo podrías ser tú!</span>
          </p>
        </motion.div>

        {/* Polaroid Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
          {winners.map((winner, index) => (
            <WinnerPolaroid key={winner.name} winner={winner} index={index} />
          ))}
        </div>

        <WinnersStats />

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-hero text-primary-foreground rounded-full font-bold text-lg shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all duration-300"
          >
            ¡Participar en Sorteos!
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};
