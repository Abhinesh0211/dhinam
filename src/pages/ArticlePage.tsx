import { useParams, Link } from "react-router-dom";
import { getArticleBySlug, mockArticles } from "@/lib/mockData";
import { relativeTime } from "@/lib/formatTime";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CommentSection from "@/components/CommentSection";
import NewsCard from "@/components/NewsCard";
import { MessageSquare, Share2 } from "lucide-react";

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : undefined;

  if (!article) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="font-headline text-2xl font-bold text-foreground">Article not found</h1>
          <Link to="/" className="font-body text-sm text-signal hover:underline mt-4 inline-block">
            ← Back to Home
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const relatedArticles = mockArticles
    .filter((a) => a.category === article.category && a.id !== article.id)
    .slice(0, 3);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: article.title, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4">
        <article className="py-10 max-w-3xl mx-auto">
          {/* Category */}
          <Link
            to={`/category/${article.category}`}
            className="font-body text-xs font-bold uppercase tracking-wider text-signal hover:underline"
          >
            {article.category}
          </Link>

          {/* Headline */}
          <h1 className="font-headline text-3xl md:text-4xl font-black text-foreground mt-3 leading-tight">
            {article.title}
          </h1>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 mt-4 font-body text-sm text-stone">
            <span className="font-semibold text-foreground">{article.author}</span>
            <span>{article.source}</span>
            <span>{relativeTime(article.publishedAt)}</span>
            <span>{article.readingTime} min read</span>
            <span className="flex items-center gap-1">
              <MessageSquare size={14} />
              {article.commentCount} Comments
            </span>
          </div>

          {/* Share */}
          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 font-body text-xs font-semibold text-stone hover:text-signal mt-4 transition-colors"
          >
            <Share2 size={14} />
            Share
          </button>

          {/* Image */}
          <div className="mt-6 border border-border overflow-hidden">
            <img
              src={article.image}
              alt={article.title}
              className="w-full aspect-[16/9] object-cover"
            />
          </div>

          {/* Description */}
          <p className="font-body text-lg text-stone mt-6 leading-relaxed italic border-l-2 border-signal pl-4">
            {article.description}
          </p>

          {/* Content */}
          <div className="mt-8 font-body text-base text-foreground leading-relaxed space-y-4">
            {article.content.split("\n\n").map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          {/* Comments */}
          <CommentSection articleId={article.id} />
        </article>

        {/* Related News */}
        {relatedArticles.length > 0 && (
          <section className="py-10 border-t border-border max-w-3xl mx-auto">
            <h2 className="font-body text-xs font-bold uppercase tracking-widest text-stone mb-6 pb-3 border-b border-border">
              Related News
            </h2>
            <div className="space-y-6">
              {relatedArticles.map((a) => (
                <NewsCard key={a.id} article={a} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
