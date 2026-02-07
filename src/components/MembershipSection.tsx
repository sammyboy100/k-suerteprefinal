import { motion } from "framer-motion";
import { Check, Crown, Star, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Estándar",
    price: "5",
    icon: Star,
    features: [
      "1 entrada por sorteo mensual",
      "Acceso a noticias exclusivas",
      "Newsletter semanal",
      "Comunidad Discord",
    ],
    variant: "standard" as const,
  },
  {
    name: "Premium",
    price: "10",
    icon: Zap,
    popular: true,
    features: [
      "3 entradas por sorteo mensual",
      "Sorteos exclusivos premium",
      "Descuentos en merch",
      "Acceso anticipado a preventas",
      "Contenido exclusivo",
    ],
    variant: "premium" as const,
  },
  {
    name: "VIP Gold",
    price: "20",
    icon: Crown,
    maxChance: true,
    features: [
      "6 entradas por sorteo mensual",
      "Todos los sorteos VIP",
      "Meet & Greet exclusivos",
      "Merch gratis mensual",
      "Atención prioritaria",
      "Eventos privados",
    ],
    variant: "vip" as const,
  },
];

export const MembershipSection = () => {
  return (
    <section id="beneficios" className="py-24 bg-muted/50">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-space font-black mb-4">
            MEMBRESÍAS <span className="text-gradient-primary">K-SUERTE</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Elige el plan que mejor se adapte a ti y comienza a ganar experiencias increíbles
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div
                className={`relative h-full rounded-2xl p-8 transition-all duration-300 hover:scale-105 ${
                  plan.variant === "premium"
                    ? "bg-secondary text-secondary-foreground shadow-2xl scale-[1.02]"
                    : plan.variant === "vip"
                    ? "bg-gradient-to-br from-amber-50 to-yellow-100 border-2 border-accent shadow-xl"
                    : "bg-card border border-border shadow-lg"
                }`}
              >
                {/* Badge */}
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-gradient-hero text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                      MÁS POPULAR
                    </span>
                  </div>
                )}
                {plan.maxChance && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-gradient-gold text-black text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                      MÁXIMA PROBABILIDAD
                    </span>
                  </div>
                )}

                {/* Icon */}
                <div
                  className={`inline-flex p-3 rounded-xl mb-4 ${
                    plan.variant === "premium"
                      ? "bg-primary/20"
                      : plan.variant === "vip"
                      ? "bg-accent/20"
                      : "bg-muted"
                  }`}
                >
                  <plan.icon
                    className={`w-6 h-6 ${
                      plan.variant === "premium"
                        ? "text-primary"
                        : plan.variant === "vip"
                        ? "text-accent"
                        : "text-foreground"
                    }`}
                  />
                </div>

                {/* Plan Name */}
                <h3
                  className={`text-sm font-semibold uppercase tracking-wider mb-2 ${
                    plan.variant === "premium" ? "text-white/70" : "text-muted-foreground"
                  }`}
                >
                  {plan.name}
                </h3>

                {/* Price */}
                <div className="flex items-baseline gap-1 mb-6">
                  <span
                    className={`text-sm ${
                      plan.variant === "premium" ? "text-white/70" : "text-muted-foreground"
                    }`}
                  >
                    S/.
                  </span>
                  <span
                    className={`text-5xl font-space font-black ${
                      plan.variant === "vip" ? "text-accent" : ""
                    }`}
                  >
                    {plan.price}
                  </span>
                  <span
                    className={`text-sm ${
                      plan.variant === "premium" ? "text-white/70" : "text-muted-foreground"
                    }`}
                  >
                    /mes
                  </span>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check
                        className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                          plan.variant === "premium"
                            ? "text-primary"
                            : plan.variant === "vip"
                            ? "text-accent"
                            : "text-green-500"
                        }`}
                      />
                      <span
                        className={`text-sm ${
                          plan.variant === "premium" ? "text-white/80" : ""
                        }`}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button
                  variant={
                    plan.variant === "premium"
                      ? "ksuerte"
                      : plan.variant === "vip"
                      ? "ksuerteGold"
                      : "outline"
                  }
                  className="w-full"
                >
                  Elegir Plan
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
