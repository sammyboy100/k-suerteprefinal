import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import newsConcert from "@/assets/news-concert.jpg";
import newsBbq from "@/assets/news-bbq.jpg";
import newsAlbum from "@/assets/news-album.jpg";

const news = [
  {
    category: "EVENTOS",
    categoryColor: "bg-primary",
    title: "Nuevos grupos confirmados para Lima 2026",
    description:
      "La agenda de conciertos en Perú se llena de talento Hallyu. Prepárate para las preventas exclusivas.",
    image: newsConcert,
  },
  {
    category: "CULTURA",
    categoryColor: "bg-green-500",
    title: "La guía definitiva del Korean BBQ en Lima",
    description:
      "Descubre los mejores rincones de San Borja y Lince para disfrutar de una parrillada coreana auténtica.",
    image: newsBbq,
  },
  {
    category: "COMEBACK",
    categoryColor: "bg-accent",
    title: "Análisis: El impacto global del nuevo álbum de NewJeans",
    description:
      "Exploramos cómo el grupo está redefiniendo el sonido del K-pop este año.",
    image: newsAlbum,
  },
];

export const NewsSection = () => {
  return (
    <section id="noticias" className="py-24 bg-background">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-space font-black">
            HALLYU <span className="text-gradient-primary">NEWS</span> PERÚ
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {news.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl mb-4">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full aspect-video object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span
                  className={`absolute top-4 left-4 px-3 py-1 text-xs font-bold text-white rounded-full ${item.categoryColor}`}
                >
                  {item.category}
                </span>
              </div>

              <h3 className="text-xl font-space font-bold mb-2 group-hover:text-primary transition-colors">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                {item.description}
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-2 text-sm font-semibold text-foreground group-hover:text-primary transition-colors"
              >
                LEER MÁS
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
