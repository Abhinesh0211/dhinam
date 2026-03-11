import { useParams, Link } from "react-router-dom";
import { getArticlesByCategory } from "@/lib/mockData";
import { CATEGORIES } from "@/types/news";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NewsCard from "@/components/NewsCard";
import { useState } from "react";

export default function CategoryPage() {
  const { category } = useParams<{ category: string }>();
  const allArticles = category ? getArticlesByCategory(category) : [];
  const [visibleCount, setVisibleCount] = useState(6);

  const catInfo = CATEGORIES.find((c) => c.key === category);
  const visibleArticles = allArticles.slice(0, visibleCount);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4">
        <section className="py-10">
          <div className="mb-6 pb-3 border-b border-border">
            <Link to="/" className="font-body text-xs text-stone hover:text-signal transition-colors">
              ← Home
            </Link>
            <h1 className="font-headline text-3xl font-black text-foreground mt-2">
              {catInfo?.label || category}
            </h1>
          </div>

          {visibleArticles.length === 0 ? (
            <p className="font-body text-sm text-stone py-10">No articles found in this category.</p>
          ) : (
            <div className="space-y-6">
              {visibleArticles.map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>
          )}

          {visibleCount < allArticles.length && (
            <div className="text-center mt-10">
              <button
                onClick={() => setVisibleCount((c) => c + 6)}
                className="font-body text-sm font-semibold text-foreground border border-border px-8 py-3 hover:border-signal hover:text-signal transition-colors"
              >
                Load More
              </button>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
