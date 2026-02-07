import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Clock, Gift, Sparkles, Ticket } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const calculateTimeLeft = (): TimeLeft => {
  // Set target date to 7 days from now for demo
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + 7);
  targetDate.setHours(20, 0, 0, 0);
  
  const difference = targetDate.getTime() - new Date().getTime();
  
  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  
  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / 1000 / 60) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
};

const TimeBlock = ({ value, label }: { value: number; label: string }) => (
  <motion.div
    initial={{ scale: 0.8, opacity: 0 }}
    whileInView={{ scale: 1, opacity: 1 }}
    viewport={{ once: true }}
    className="relative"
  >
    <div className="bg-card/80 backdrop-blur-sm border border-primary/30 rounded-2xl p-4 md:p-6 min-w-[80px] md:min-w-[100px] shadow-lg shadow-primary/10">
      <motion.span
        key={value}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="block text-4xl md:text-6xl font-space font-black text-gradient-primary"
      >
        {value.toString().padStart(2, "0")}
      </motion.span>
      <span className="text-xs md:text-sm text-muted-foreground uppercase tracking-wider mt-2 block">
        {label}
      </span>
    </div>
    {/* Glow effect */}
    <div className="absolute inset-0 bg-primary/20 blur-xl rounded-2xl -z-10" />
  </motion.div>
);

export const CountdownSection = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      <motion.div
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3] 
        }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl"
      />

      <div className="container px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary mb-6">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">¡No te lo pierdas!</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-space font-black mb-4">
            PRÓXIMO <span className="text-gradient-primary">SORTEO</span>
          </h2>
          
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Entradas dobles para el concierto de <span className="text-primary font-semibold">SEVENTEEN</span> en Lima
          </p>
        </motion.div>

        {/* Prize showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex justify-center gap-4 mb-12"
        >
          <div className="flex items-center gap-3 bg-card/50 backdrop-blur-sm border border-border rounded-full px-6 py-3">
            <Ticket className="w-5 h-5 text-primary" />
            <span className="font-medium">2 Entradas VIP</span>
          </div>
          <div className="flex items-center gap-3 bg-card/50 backdrop-blur-sm border border-border rounded-full px-6 py-3">
            <Gift className="w-5 h-5 text-accent" />
            <span className="font-medium">+Merch exclusivo</span>
          </div>
        </motion.div>

        {/* Countdown */}
        <div className="flex justify-center gap-3 md:gap-6 mb-12">
          <TimeBlock value={timeLeft.days} label="Días" />
          <TimeBlock value={timeLeft.hours} label="Horas" />
          <TimeBlock value={timeLeft.minutes} label="Min" />
          <TimeBlock value={timeLeft.seconds} label="Seg" />
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Button variant="ksuerte" size="lg" className="text-lg px-10 animate-pulse">
            <Clock className="w-5 h-5 mr-2" />
            Participar Ahora
          </Button>
          <p className="text-sm text-muted-foreground mt-4">
            Ya hay <span className="text-primary font-bold">1,247</span> participantes
          </p>
        </motion.div>
      </div>
    </section>
  );
};
