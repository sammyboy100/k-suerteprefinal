import { motion } from "framer-motion";
import { Trophy, Crown, Medal, Award, MapPin } from "lucide-react";

type Winner = {
  name: string;
  prize: string;
  image: string;
  testimonial: string;
  date: string;
  location: string;
  badge: "VIP" | "Premium" | "Fan";
  rotation: number;
};

const badgeConfig = {
  VIP: { icon: Crown, class: "bg-accent text-accent-foreground" },
  Premium: { icon: Medal, class: "bg-primary text-primary-foreground" },
  Fan: { icon: Award, class: "bg-secondary text-secondary-foreground" },
};

export const WinnerPolaroid = ({ winner, index }: { winner: Winner; index: number }) => {
  const { icon: BadgeIcon, class: badgeClass } = badgeConfig[winner.badge];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotate: winner.rotation }}
      whileInView={{ opacity: 1, y: 0, rotate: winner.rotation }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ rotate: 0, scale: 1.05, zIndex: 20 }}
      className="relative group cursor-pointer"
      style={{ zIndex: index }}
    >
      {/* Polaroid frame */}
      <div className="bg-card border border-border rounded-sm p-3 pb-16 shadow-xl shadow-black/20 group-hover:shadow-2xl group-hover:shadow-primary/20 transition-shadow duration-300">
        {/* Photo */}
        <div className="relative aspect-[3/4] overflow-hidden rounded-sm">
          <img
            src={winner.image}
            alt={winner.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />

          {/* Hover overlay with testimonial */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
            <p className="text-white text-xs md:text-sm italic leading-relaxed">
              "{winner.testimonial}"
            </p>
            <div className="flex items-center gap-1 mt-2 text-white/70 text-xs">
              <MapPin className="w-3 h-3" />
              {winner.location} · {winner.date}
            </div>
          </div>

          {/* Badge */}
          <div className={`absolute top-2 right-2 flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold ${badgeClass}`}>
            <BadgeIcon className="w-3 h-3" />
            {winner.badge}
          </div>
        </div>

        {/* Polaroid caption */}
        <div className="absolute bottom-3 left-3 right-3 text-center">
          <p className="font-bold text-sm text-foreground truncate">{winner.name}</p>
          <p className="text-xs text-primary font-medium flex items-center justify-center gap-1 mt-0.5">
            <Trophy className="w-3 h-3" />
            {winner.prize}
          </p>
        </div>
      </div>

      {/* Tape effect */}
      <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-5 bg-accent/30 backdrop-blur-sm rounded-sm rotate-1 opacity-60" />
    </motion.div>
  );
};
