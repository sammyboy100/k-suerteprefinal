import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Heart, Users, Star, Target, Sparkles } from "lucide-react";

const QuienesSomos = () => {
  const values = [
    {
      icon: Heart,
      title: "Pasión por Hallyu",
      description: "Somos fans como tú. Entendemos la emoción de cada comeback, cada concierto, cada momento especial.",
    },
    {
      icon: Users,
      title: "Comunidad Unida",
      description: "Creamos un espacio donde los fans peruanos pueden conectar, compartir y ganar juntos.",
    },
    {
      icon: Star,
      title: "Premios Auténticos",
      description: "Solo ofrecemos merchandising oficial y experiencias verificadas. Nada de falsificaciones.",
    },
    {
      icon: Target,
      title: "Transparencia Total",
      description: "Sorteos justos con resultados públicos. Cada ganador es real y verificable.",
    },
  ];

  const team = [
    { name: "Maria K.", role: "Fundadora", emoji: "👑" },
    { name: "Carlos P.", role: "Community Manager", emoji: "🎤" },
    { name: "Lucía R.", role: "Curación de Premios", emoji: "🎁" },
    { name: "Diego S.", role: "Soporte al Fan", emoji: "💜" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
            className="absolute -top-1/4 -right-1/4 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-primary/20 to-transparent blur-3xl"
          />
        </div>

        <div className="container max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6"
          >
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">Nuestra Historia</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-space font-bold mb-6"
          >
            ¿Quiénes <span className="text-gradient-primary">Somos</span>?
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Somos la primera plataforma de sorteos dedicada exclusivamente a la comunidad Hallyu en Perú. 
            Nacimos del amor por la cultura coreana y el deseo de hacer los sueños de los fans realidad.
          </motion.p>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container max-w-6xl mx-auto">
          <h2 className="text-3xl font-space font-bold text-center mb-12">
            Nuestros <span className="text-gradient-primary">Valores</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass rounded-2xl p-6 text-center hover:shadow-lg transition-shadow"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4">
        <div className="container max-w-4xl mx-auto">
          <h2 className="text-3xl font-space font-bold text-center mb-12">
            Nuestro <span className="text-gradient-primary">Equipo</span>
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6 rounded-2xl bg-card border hover:border-primary/30 transition-colors"
              >
                <div className="text-5xl mb-4">{member.emoji}</div>
                <h3 className="font-semibold">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="container max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-space font-bold mb-6">
            Nuestra <span className="text-gradient-primary">Misión</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Hacer accesible la cultura Hallyu a todos los fans peruanos, creando oportunidades 
            únicas para que vivan experiencias inolvidables con sus artistas favoritos.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {["K-pop", "K-drama", "K-beauty", "K-food", "K-fashion"].map((tag) => (
              <span
                key={tag}
                className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default QuienesSomos;
