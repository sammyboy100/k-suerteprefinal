import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Clock, Users, Ticket } from "lucide-react";

const eventos = [
  {
    id: 1,
    titulo: "Festival Hanbok Perú 2025",
    descripcion: "Celebra la belleza del traje tradicional coreano con desfiles, concursos y talleres de confección.",
    fecha: "15 Mar 2025",
    hora: "10:00 AM - 8:00 PM",
    lugar: "Centro Cultural Coreano, Lima",
    imagen: "https://images.unsplash.com/photo-1617575521317-d2974f3b56d2?w=600",
    categoria: "Cultura",
    precio: "Gratis",
    cupos: 500,
    inscritos: 342,
  },
  {
    id: 2,
    titulo: "Taller de Cocina Coreana",
    descripcion: "Aprende a preparar los platos más icónicos: Bibimbap, Kimchi, Bulgogi y postres tradicionales.",
    fecha: "22 Mar 2025",
    hora: "3:00 PM - 6:00 PM",
    lugar: "Escuela de Gastronomía USIL",
    imagen: "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=600",
    categoria: "Gastronomía",
    precio: "S/ 45",
    cupos: 30,
    inscritos: 28,
  },
  {
    id: 3,
    titulo: "Clase de Coreano para Principiantes",
    descripcion: "Inicia tu viaje en el idioma coreano. Aprende Hangul, saludos básicos y expresiones cotidianas.",
    fecha: "Todos los sábados",
    hora: "9:00 AM - 11:00 AM",
    lugar: "Online vía Zoom",
    imagen: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600",
    categoria: "Idioma",
    precio: "S/ 80/mes",
    cupos: 25,
    inscritos: 18,
  },
  {
    id: 4,
    titulo: "Noche de Cine Coreano",
    descripcion: "Proyección especial de 'Parásitos' con análisis cinematográfico y debate posterior.",
    fecha: "28 Mar 2025",
    hora: "7:00 PM - 10:30 PM",
    lugar: "Cineplanet Salaverry",
    imagen: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600",
    categoria: "Cine",
    precio: "S/ 15",
    cupos: 150,
    inscritos: 98,
  },
  {
    id: 5,
    titulo: "Workshop de K-Beauty",
    descripcion: "Descubre los secretos del skincare coreano de 10 pasos y técnicas de maquillaje natural.",
    fecha: "5 Abr 2025",
    hora: "4:00 PM - 7:00 PM",
    lugar: "Beauty Studio Miraflores",
    imagen: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600",
    categoria: "Belleza",
    precio: "S/ 60",
    cupos: 20,
    inscritos: 17,
  },
  {
    id: 6,
    titulo: "Torneo de Juegos Coreanos Tradicionales",
    descripcion: "Compite en Yutnori, Jegichagi y otros juegos tradicionales. Premios para los ganadores.",
    fecha: "12 Abr 2025",
    hora: "11:00 AM - 5:00 PM",
    lugar: "Parque de la Exposición",
    imagen: "https://images.unsplash.com/photo-1511882150382-421056c89033?w=600",
    categoria: "Recreación",
    precio: "Gratis",
    cupos: 100,
    inscritos: 45,
  },
];

const categorias = ["Todos", "Cultura", "Gastronomía", "Idioma", "Cine", "Belleza", "Recreación"];

const Eventos = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero */}
      <section className="pt-32 pb-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-1/4 -left-1/4 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-accent/20 to-transparent blur-3xl" />
        </div>

        <div className="container max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <Badge className="mb-4 bg-accent/20 text-accent border-accent/30">
              <Calendar className="w-3 h-3 mr-1" />
              Actividades Culturales
            </Badge>
            <h1 className="text-4xl md:text-5xl font-space font-bold mb-4">
              Eventos <span className="text-gradient-primary">Hallyu</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Sumérgete en la cultura coreana con talleres, clases, festivales y experiencias únicas. 
              ¡Más que K-pop, toda una cultura por descubrir!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filtros */}
      <section className="px-4 pb-8">
        <div className="container max-w-6xl mx-auto">
          <div className="flex flex-wrap gap-2 justify-center">
            {categorias.map((cat) => (
              <Button
                key={cat}
                variant={cat === "Todos" ? "ksuerte" : "outline"}
                size="sm"
                className="rounded-full"
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid de Eventos */}
      <section className="pb-20 px-4">
        <div className="container max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {eventos.map((evento, index) => (
              <motion.div
                key={evento.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group bg-card rounded-2xl border overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1"
              >
                {/* Imagen */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={evento.imagen}
                    alt={evento.titulo}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Badge className="absolute top-3 left-3 bg-primary">
                    {evento.categoria}
                  </Badge>
                  <div className="absolute top-3 right-3 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full">
                    <span className="font-bold text-primary">{evento.precio}</span>
                  </div>
                </div>

                {/* Contenido */}
                <div className="p-5">
                  <h3 className="font-bold text-lg mb-2 line-clamp-1">{evento.titulo}</h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {evento.descripcion}
                  </p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4 h-4 text-primary" />
                      <span>{evento.fecha}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4 text-primary" />
                      <span>{evento.hora}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="w-4 h-4 text-primary" />
                      <span className="line-clamp-1">{evento.lugar}</span>
                    </div>
                  </div>

                  {/* Progreso de cupos */}
                  <div className="mb-4">
                    <div className="flex justify-between text-xs text-muted-foreground mb-1">
                      <span className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {evento.inscritos}/{evento.cupos} inscritos
                      </span>
                      <span>{Math.round((evento.inscritos / evento.cupos) * 100)}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all"
                        style={{ width: `${(evento.inscritos / evento.cupos) * 100}%` }}
                      />
                    </div>
                  </div>

                  <Button variant="ksuerte" className="w-full" size="sm">
                    <Ticket className="w-4 h-4 mr-2" />
                    Inscribirme
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20 px-4">
        <div className="container max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-8 md:p-12 text-center"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              ¿Tienes un evento cultural?
            </h2>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
              Si organizas talleres, clases o eventos relacionados con la cultura coreana, 
              podemos ayudarte a promocionarlos en nuestra comunidad.
            </p>
            <Button variant="ksuerteOutline" size="lg">
              Contactar para promoción
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Eventos;
