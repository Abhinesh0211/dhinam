import { getTrendingArticles } from "@/lib/mockData";
import { Link } from "react-router-dom";
import { relativeTime } from "@/lib/formatTime";
import { MessageSquare } from "lucide-react";

export default function TrendingSidebar() {
  const trending = getTrendingArticles();

  return (
    <aside>
      <h2 className="font-body text-xs font-bold uppercase tracking-widest text-stone mb-4 pb-3 border-b border-border">
        Most Commented
      </h2>
      <ol className="space-y-0">
        {trending.map((article, index) => (
          <Link
            key={article.id}
            to={`/news/${article.slug}`}
            className="group flex gap-4 py-4 border-b border-border last:border-0"
          >
            <span className="font-headline text-2xl font-black text-border shrink-0 w-8 text-right">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="flex-1 min-w-0">
              <h3 className="font-headline text-sm font-bold text-foreground leading-snug group-hover:text-signal transition-colors">
                {article.title}
              </h3>
              <div className="flex items-center gap-3 mt-2 font-body text-xs text-stone">
                <span>{relativeTime(article.publishedAt)}</span>
                <span className="flex items-center gap-1">
                  <MessageSquare size={11} />
                  {article.commentCount}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </ol>
    </aside>
  );
}
