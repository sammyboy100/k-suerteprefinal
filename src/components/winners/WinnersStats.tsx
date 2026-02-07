import { motion } from "framer-motion";
import { Trophy, Sparkles, Calendar, Crown } from "lucide-react";

const stats = [
  { value: "500+", label: "Ganadores", icon: Trophy, color: "text-primary" },
  { value: "98%", label: "Satisfacción", icon: Sparkles, color: "text-accent" },
  { value: "24h", label: "Entrega", icon: Calendar, color: "text-primary" },
  { value: "100%", label: "Legítimos", icon: Crown, color: "text-accent" },
];

export const WinnersStats = () => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
  >
    {stats.map((stat, index) => (
      <motion.div
        key={stat.label}
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1 }}
        whileHover={{ y: -5 }}
        className="text-center p-6 rounded-2xl bg-card/60 backdrop-blur-sm border border-border hover:border-primary/50 transition-all duration-300"
      >
        <stat.icon className={`w-6 h-6 ${stat.color} mx-auto mb-3`} />
        <div className="text-3xl md:text-4xl font-space font-black text-gradient-primary">
          {stat.value}
        </div>
        <div className="text-sm text-muted-foreground mt-1 font-medium">{stat.label}</div>
      </motion.div>
    ))}
  </motion.div>
);
