import { Link } from "react-router-dom";
import { NewsArticle } from "@/types/news";
import { relativeTime } from "@/lib/formatTime";
import { MessageSquare } from "lucide-react";

interface NewsCardProps {
  article: NewsArticle;
  variant?: "default" | "compact" | "featured";
}

export default function NewsCard({ article, variant = "default" }: NewsCardProps) {
  if (variant === "compact") {
    return (
      <Link to={`/news/${article.slug}`} className="group block py-4 border-b border-border last:border-0">
        <span className="font-body text-xs font-bold uppercase tracking-wider text-signal">
          {article.category}
        </span>
        <h3 className="font-headline text-base font-bold text-foreground mt-1 group-hover:text-signal transition-colors leading-snug">
          {article.title}
        </h3>
        <div className="flex items-center gap-3 mt-2 font-body text-xs text-stone">
          <span>{relativeTime(article.publishedAt)}</span>
          <span className="flex items-center gap-1">
            <MessageSquare size={12} />
            {article.commentCount} Comments
          </span>
        </div>
      </Link>
    );
  }

  if (variant === "featured") {
    return (
      <Link to={`/news/${article.slug}`} className="group block">
        <div className="aspect-[16/9] overflow-hidden border border-border">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        <div className="mt-4">
          <span className="font-body text-xs font-bold uppercase tracking-wider text-signal">
            {article.category}
          </span>
          <h2 className="font-headline text-2xl md:text-3xl font-black text-foreground mt-2 leading-tight group-hover:text-signal transition-colors">
            {article.title}
          </h2>
          <p className="font-body text-base text-stone mt-3 leading-relaxed">
            {article.description}
          </p>
          <div className="flex items-center gap-4 mt-4 font-body text-xs text-stone">
            <span className="font-semibold">{article.author}</span>
            <span>{relativeTime(article.publishedAt)}</span>
            <span>{article.readingTime} min read</span>
            <span className="flex items-center gap-1">
              <MessageSquare size={12} />
              {article.commentCount} Comments
            </span>
          </div>
        </div>
      </Link>
    );
  }

  // Default variant
  return (
    <Link
      to={`/news/${article.slug}`}
      className="group block border-b border-border pb-6 last:border-0 last:pb-0"
    >
      <div className="flex gap-4">
        <div className="flex-1 min-w-0">
          <span className="font-body text-xs font-bold uppercase tracking-wider text-signal">
            {article.category}
          </span>
          <h3 className="font-headline text-lg font-bold text-foreground mt-1 leading-snug group-hover:text-signal transition-colors">
            {article.title}
          </h3>
          <p className="font-body text-sm text-stone mt-2 leading-relaxed line-clamp-2">
            {article.description}
          </p>
          <div className="flex items-center gap-3 mt-3 font-body text-xs text-stone">
            <span className="font-semibold">{article.source}</span>
            <span>{relativeTime(article.publishedAt)}</span>
            <span className="flex items-center gap-1">
              <MessageSquare size={12} />
              {article.commentCount} Comments
            </span>
          </div>
        </div>
        <div className="shrink-0 w-28 h-20 md:w-36 md:h-24 overflow-hidden border border-border">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
      </div>
    </Link>
  );
}
