import Navbar from "@/components/Navbar";
import BreakingTicker from "@/components/BreakingTicker";
import FeaturedNews from "@/components/FeaturedNews";
import TrendingSidebar from "@/components/TrendingSidebar";
import NewsCard from "@/components/NewsCard";
import Footer from "@/components/Footer";
import { CATEGORIES } from "@/types/news";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchTopNews } from "@/lib/api";

const Index = () => {

  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const latestArticles = articles.slice(0, 6);

  useEffect(() => {
    async function loadNews() {
      try {
        const news = await fetchTopNews();
        setArticles(news);
      } catch (error) {
        console.error("Error fetching news:", error);
      } finally {
        setLoading(false);
      }
    }

    loadNews();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg font-semibold">Loading Latest News...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <BreakingTicker />

      <main className="container mx-auto px-4">

        {/* Featured Section */}
        <FeaturedNews />

        {/* Divider */}
        <div className="border-t border-border" />

        {/* Latest + Trending */}
        <section className="py-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

            {/* Latest News */}
            <div className="lg:col-span-8">
              <h2 className="font-body text-xs font-bold uppercase tracking-widest text-stone mb-6 pb-3 border-b border-border">
                Latest News
              </h2>

              <div className="space-y-6">
                {latestArticles.map((article) => (
                  <NewsCard key={article.id} article={article} />
                ))}
              </div>
            </div>

            {/* Trending Sidebar */}
            <div className="lg:col-span-4 border-l-0 lg:border-l border-border lg:pl-8">
              <TrendingSidebar />
            </div>

          </div>
        </section>

        {/* Divider */}
        <div className="border-t border-border" />

        {/* Category Sections */}
        {CATEGORIES.slice(0, 4).map((cat) => {

          const articlesByCategory = articles.filter(
            (a) => a.category === cat.key
          );

          if (articlesByCategory.length === 0) return null;

          return (
            <section
              key={cat.key}
              className="py-10 border-b border-border last:border-0"
            >

              <div className="flex items-center justify-between mb-6 pb-3 border-b border-border">
                <h2 className="font-body text-xs font-bold uppercase tracking-widest text-stone">
                  {cat.label}
                </h2>

                <Link
                  to={`/category/${cat.key}`}
                  className="font-body text-xs font-semibold text-signal hover:underline"
                >
                  View All →
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                {articlesByCategory.slice(0, 3).map((article) => (
                  <div
                    key={article.id}
                    className="border-b border-border pb-4 md:border-b-0 md:pb-0 md:border-r md:pr-6 last:border-r-0 last:pr-0"
                  >

                    <Link
                      to={`/news/${article.slug}`}
                      className="group block"
                    >

                      <div className="aspect-[16/10] overflow-hidden border border-border mb-3">
                        <img
                          src={article.image}
                          alt={article.title}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </div>

                      <h3 className="font-headline text-base font-bold text-foreground leading-snug group-hover:text-signal transition-colors">
                        {article.title}
                      </h3>

                      <p className="font-body text-xs text-stone mt-2">
                        {article.source}
                      </p>

                    </Link>

                  </div>
                ))}

              </div>
            </section>
          );
        })}

      </main>

      <Footer />
    </div>
  );
};

export default Index;