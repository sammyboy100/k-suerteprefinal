import { Calendar, Clock, Heart, MessageCircle, Share2, Bookmark, Star, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface FeaturedArticleProps {
  article: {
    category: string;
    categoryColor: string;
    title: string;
    description: string;
    image: string;
    date: string;
    readTime: string;
    likes: number;
    comments: number;
  };
}

export const FeaturedArticle = ({ article }: FeaturedArticleProps) => {
  return (
    <article className="group cursor-pointer overflow-hidden rounded-2xl bg-card border border-border shadow-sm hover:shadow-lg transition-all">
      <div className="grid lg:grid-cols-2">
        <div className="relative overflow-hidden aspect-video lg:aspect-auto lg:min-h-[360px]">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          <Badge className={`absolute top-4 left-4 ${article.categoryColor}`}>
            <Star className="w-3 h-3 mr-1" />
            {article.category}
          </Badge>
        </div>

        <div className="p-8 flex flex-col justify-center">
          <h2 className="text-2xl md:text-3xl font-space font-bold mb-4 group-hover:text-primary transition-colors">
            {article.title}
          </h2>
          <p className="text-muted-foreground mb-6">
            {article.description}
          </p>

          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {article.date}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {article.readTime}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors">
                <Heart className="w-5 h-5" />
                <span className="text-sm">{article.likes}</span>
              </button>
              <button className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors">
                <MessageCircle className="w-5 h-5" />
                <span className="text-sm">{article.comments}</span>
              </button>
              <button className="text-muted-foreground hover:text-primary transition-colors">
                <Share2 className="w-5 h-5" />
              </button>
              <button className="text-muted-foreground hover:text-primary transition-colors">
                <Bookmark className="w-5 h-5" />
              </button>
            </div>

            <Button variant="ksuerte" size="sm">
              Leer más
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
};
