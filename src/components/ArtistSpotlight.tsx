import { motion } from "framer-motion";
import { Calendar, MapPin, Ticket, ChevronRight, Music } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const artists = [
  {
    name: "SEVENTEEN",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop",
    event: "RIGHT HERE World Tour",
    date: "15 Mar 2024",
    location: "Lima, Perú",
    tickets: 2,
    gradient: "from-purple-500 to-pink-500",
  },
  {
    name: "BLACKPINK",
    image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=600&h=400&fit=crop",
    event: "BORN PINK Tour",
    date: "28 Abr 2024",
    location: "Lima, Perú",
    tickets: 4,
    gradient: "from-pink-500 to-rose-500",
  },
  {
    name: "Stray Kids",
    image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=600&h=400&fit=crop",
    event: "MANIAC Tour",
    date: "10 May 2024",
    location: "Lima, Perú",
    tickets: 3,
    gradient: "from-red-500 to-orange-500",
  },
  {
    name: "NewJeans",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&h=400&fit=crop",
    event: "Bunnies Reunion",
    date: "22 Jun 2024",
    location: "Lima, Perú",
    tickets: 2,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    name: "aespa",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600&h=400&fit=crop",
    event: "SYNK Tour",
    date: "5 Jul 2024",
    location: "Lima, Perú",
    tickets: 2,
    gradient: "from-violet-500 to-purple-500",
  },
];

export const ArtistSpotlight = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />
      
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-12"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary mb-6">
              <Music className="w-4 h-4" />
              <span className="text-sm font-medium">Próximos eventos</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-space font-black mb-4">
              SORTEOS <span className="text-gradient-primary">ACTIVOS</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl">
              Participa por entradas a los mejores conciertos de K-pop en Latinoamérica
            </p>
          </div>
          
          <Button variant="ghost" className="mt-4 md:mt-0 group">
            Ver todos los sorteos
            <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {artists.map((artist, index) => (
              <CarouselItem key={artist.name} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="group cursor-pointer"
                >
                  <div className="relative rounded-2xl overflow-hidden bg-card border border-border shadow-lg">
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={artist.image}
                        alt={artist.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t ${artist.gradient} opacity-60`} />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                      
                      {/* Artist name overlay */}
                      <div className="absolute bottom-4 left-4">
                        <h3 className="text-2xl font-space font-black text-white">
                          {artist.name}
                        </h3>
                        <p className="text-white/80 text-sm">{artist.event}</p>
                      </div>

                      {/* Tickets badge */}
                      <div className="absolute top-4 right-4 bg-accent text-accent-foreground text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1">
                        <Ticket className="w-3 h-3" />
                        {artist.tickets} entradas
                      </div>
                    </div>

                    {/* Details */}
                    <div className="p-5">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-4 h-4" />
                          {artist.date}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-4 h-4" />
                          {artist.location}
                        </div>
                      </div>
                      
                      <Button variant="ksuerte" className="w-full group-hover:shadow-lg group-hover:shadow-primary/25 transition-shadow">
                        Participar
                      </Button>
                    </div>
                  </div>
                </motion.div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex -left-4" />
          <CarouselNext className="hidden md:flex -right-4" />
        </Carousel>
      </div>
    </section>
  );
};
