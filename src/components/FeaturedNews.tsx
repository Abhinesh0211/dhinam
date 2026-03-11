import { getFeaturedArticles } from "@/lib/mockData";
import NewsCard from "@/components/NewsCard";

export default function FeaturedNews() {
  const featured = getFeaturedArticles();
  const hero = featured[0];
  const secondary = featured.slice(1);

  if (!hero) return null;

  return (
    <section className="py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Hero */}
        <div className="lg:col-span-8">
          <NewsCard article={hero} variant="featured" />
        </div>

        {/* Secondary featured */}
        <div className="lg:col-span-4 border-l-0 lg:border-l border-border lg:pl-8">
          <h2 className="font-body text-xs font-bold uppercase tracking-widest text-stone mb-4">
            Also Featured
          </h2>
          <div className="space-y-0">
            {secondary.map((article) => (
              <NewsCard key={article.id} article={article} variant="compact" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
