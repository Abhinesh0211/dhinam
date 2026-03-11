import { useSearchParams, Link } from "react-router-dom";
import { searchArticles } from "@/lib/mockData";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NewsCard from "@/components/NewsCard";

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const results = query ? searchArticles(query) : [];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4">
        <section className="py-10">
          <div className="mb-6 pb-3 border-b border-border">
            <Link to="/" className="font-body text-xs text-stone hover:text-signal transition-colors">
              ← Home
            </Link>
            <h1 className="font-headline text-2xl font-bold text-foreground mt-2">
              Search results for "{query}"
            </h1>
            <p className="font-body text-sm text-stone mt-1">
              {results.length} article{results.length !== 1 ? "s" : ""} found
            </p>
          </div>

          {results.length === 0 ? (
            <p className="font-body text-sm text-stone py-10">
              No articles match your search. Try different keywords.
            </p>
          ) : (
            <div className="space-y-6">
              {results.map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
