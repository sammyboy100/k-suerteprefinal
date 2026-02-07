import { Calendar, Clock, Heart, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface NewsCardProps {
  article: {
    category: string;
    categoryColor: string;
    title: string;
    description: string;
    image: string;
    date: string;
    readTime: string;
    likes: number;
    trending: boolean;
  };
}

export const NewsCard = ({ article }: NewsCardProps) => {
  return (
    <article className="group cursor-pointer overflow-hidden rounded-2xl bg-card border border-border shadow-sm hover:shadow-lg transition-all h-full flex flex-col">
      <div className="relative overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          className="w-full aspect-video object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <Badge className={`absolute top-3 left-3 ${article.categoryColor}`}>
          {article.category}
        </Badge>
        {article.trending && (
          <Badge className="absolute top-3 right-3 bg-accent text-accent-foreground">
            <TrendingUp className="w-3 h-3 mr-1" />
            Trending
          </Badge>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-lg font-space font-bold mb-2 group-hover:text-primary transition-colors line-clamp-2">
          {article.title}
        </h3>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2 flex-1">
          {article.description}
        </p>

        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {article.date}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {article.readTime}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Heart className="w-3 h-3" />
            {article.likes}
          </div>
        </div>
      </div>
    </article>
  );
};
