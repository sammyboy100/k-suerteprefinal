import { motion } from "framer-motion";
import { Heart, Star, Music, Sparkles } from "lucide-react";

const floatingIcons = [
  { Icon: Heart, color: "text-pink-400", delay: 0, x: "10%", duration: 15 },
  { Icon: Star, color: "text-yellow-400", delay: 2, x: "25%", duration: 18 },
  { Icon: Music, color: "text-purple-400", delay: 4, x: "40%", duration: 12 },
  { Icon: Sparkles, color: "text-cyan-400", delay: 1, x: "55%", duration: 20 },
  { Icon: Heart, color: "text-rose-400", delay: 3, x: "70%", duration: 14 },
  { Icon: Star, color: "text-amber-400", delay: 5, x: "85%", duration: 16 },
  { Icon: Music, color: "text-pink-300", delay: 2.5, x: "15%", duration: 17 },
  { Icon: Sparkles, color: "text-violet-400", delay: 4.5, x: "90%", duration: 13 },
];

export const FloatingElements = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {floatingIcons.map(({ Icon, color, delay, x, duration }, index) => (
        <motion.div
          key={index}
          initial={{ y: "100vh", opacity: 0 }}
          animate={{
            y: "-100vh",
            opacity: [0, 0.6, 0.6, 0],
          }}
          transition={{
            duration,
            delay,
            repeat: Infinity,
            ease: "linear",
          }}
          className={`absolute ${color}`}
          style={{ left: x }}
        >
          <Icon className="w-6 h-6 opacity-30" />
        </motion.div>
      ))}
    </div>
  );
};
