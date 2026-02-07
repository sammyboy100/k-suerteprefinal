import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Calendar, Clock, Heart, MessageCircle, Share2, Bookmark, TrendingUp, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import newsConcert from "@/assets/news-concert.jpg";
import newsBbq from "@/assets/news-bbq.jpg";
import newsAlbum from "@/assets/news-album.jpg";
import { FeaturedArticle } from "@/components/news/FeaturedArticle";
import { NewsCard } from "@/components/news/NewsCard";

const featuredNews = {
  category: "EXCLUSIVA",
  categoryColor: "bg-primary",
  title: "BLACKPINK anuncia concierto en Lima para 2026",
  description: "Las reinas del K-pop confirman su regreso a Perú como parte de su gira mundial. Las preventas exclusivas para miembros K-Suerte comenzarán el próximo mes con descuentos especiales.",
  image: newsConcert,
  author: "K-Suerte Team",
  date: "2 Feb 2026",
  readTime: "5 min",
  likes: 1247,
  comments: 89,
};

const news = [
  {
    category: "COMEBACK",
    categoryColor: "bg-accent text-accent-foreground",
    title: "Análisis: El impacto global del nuevo álbum de NewJeans",
    description: "Exploramos cómo el grupo está redefiniendo el sonido del K-pop este año con su propuesta fresca y única.",
    image: newsAlbum,
    date: "1 Feb 2026",
    readTime: "4 min",
    likes: 856,
    trending: true,
  },
  {
    category: "CULTURA",
    categoryColor: "bg-green-600 text-white",
    title: "La guía definitiva del Korean BBQ en Lima",
    description: "Descubre los mejores rincones de San Borja y Lince para disfrutar de una parrillada coreana auténtica.",
    image: newsBbq,
    date: "31 Ene 2026",
    readTime: "6 min",
    likes: 634,
    trending: false,
  },
  {
    category: "EVENTOS",
    categoryColor: "bg-primary text-primary-foreground",
    title: "K-Suerte celebra su primer aniversario con mega sorteo",
    description: "Más de S/. 50,000 en premios incluyendo viajes a Corea del Sur y entradas VIP a conciertos.",
    image: newsConcert,
    date: "30 Ene 2026",
    readTime: "3 min",
    likes: 1102,
    trending: true,
  },
  {
    category: "MODA",
    categoryColor: "bg-pink-600 text-white",
    title: "Las tendencias K-fashion que dominarán el 2026",
    description: "Desde el estilo Y2K hasta el minimalismo coreano, te contamos qué estará de moda este año.",
    image: newsAlbum,
    date: "29 Ene 2026",
    readTime: "7 min",
    likes: 445,
    trending: false,
  },
  {
    category: "MÚSICA",
    categoryColor: "bg-purple-600 text-white",
    title: "Los debuts más esperados del primer trimestre",
    description: "HYBE, JYP y SM preparan nuevos grupos que prometen revolucionar la industria.",
    image: newsBbq,
    date: "28 Ene 2026",
    readTime: "5 min",
    likes: 723,
    trending: true,
  },
  {
    category: "K-DRAMA",
    categoryColor: "bg-orange-600 text-white",
    title: "Los dramas coreanos imperdibles de febrero",
    description: "Romance, acción y fantasía: nuestra selección de los K-dramas que no puedes perderte.",
    image: newsAlbum,
    date: "27 Ene 2026",
    readTime: "8 min",
    likes: 567,
    trending: false,
  },
];

const categories = [
  { name: "Todos", count: 156, active: true },
  { name: "Música", count: 45, active: false },
  { name: "Eventos", count: 28, active: false },
  { name: "K-Drama", count: 32, active: false },
  { name: "Cultura", count: 24, active: false },
  { name: "Moda", count: 18, active: false },
  { name: "Comebacks", count: 9, active: false },
];

const Noticias = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-background to-background">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/15 via-transparent to-transparent" />
        <motion.div
          animate={{ y: [-10, 10, -10], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 left-10 text-5xl"
        >
          📰
        </motion.div>
        <motion.div
          animate={{ y: [10, -10, 10], scale: [1, 1.2, 1] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-32 right-20 text-4xl"
        >
          ✨
        </motion.div>
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="absolute top-16 right-40 text-3xl"
        >
          💜
        </motion.div>

        <div className="container px-4 pt-24 pb-12 relative z-10">
          <Link to="/" className="inline-flex items-center gap-2 text-foreground font-semibold hover:text-primary mb-8 transition-colors bg-card/80 backdrop-blur-sm px-4 py-2 rounded-full border border-border/50">
            <ArrowLeft className="w-5 h-5" />
            Volver al inicio
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-space font-black mb-4">
              HALLYU <span className="text-primary">NEWS</span> PERÚ
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl font-medium">
              Tu fuente #1 de noticias sobre K-pop, K-drama, cultura coreana y todo el universo Hallyu en el Perú.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container px-4 pb-24">
        {/* Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex gap-2 overflow-x-auto pb-4 mb-8 scrollbar-hide"
        >
          {categories.map((cat) => (
            <Button
              key={cat.name}
              variant={cat.active ? "ksuerte" : "outline"}
              size="sm"
              className={`whitespace-nowrap ${!cat.active ? 'border-border text-muted-foreground hover:text-foreground hover:bg-muted' : ''}`}
            >
              {cat.name}
              <Badge variant="secondary" className="ml-2 text-xs">
                {cat.count}
              </Badge>
            </Button>
          ))}
        </motion.div>

        {/* Featured Article */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-12"
        >
          <FeaturedArticle article={featuredNews} />
        </motion.div>

        {/* News Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {news.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
            >
              <NewsCard article={item} />
            </motion.div>
          ))}
        </div>

        {/* Load More */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="text-center mt-12"
        >
          <Button variant="outline" size="lg" className="border-border text-muted-foreground hover:text-foreground hover:bg-muted">
            Cargar más noticias
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default Noticias;
