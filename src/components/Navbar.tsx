import { Link } from "react-router-dom";
import { CATEGORIES } from "@/types/news";
import { useState } from "react";
import { Search, Menu, X } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  return (
    <header className="border-b border-border">
      {/* Top bar */}
      <div className="container mx-auto flex items-center justify-between py-4 px-4">
        <Link to="/" className="flex flex-col">
          <span className="font-headline text-3xl font-black tracking-tight text-foreground md:text-4xl">
            DHINAM
          </span>
          <span className="font-body text-xs tracking-widest text-stone uppercase">
            Real-Time News, Real Stories
          </span>
        </Link>

        <div className="flex items-center gap-4">
          {/* Search toggle */}
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="flex items-center gap-1.5 font-body text-sm text-stone hover:text-signal transition-colors"
            aria-label="Search"
          >
            <Search size={18} />
            <span className="hidden sm:inline">Search</span>
          </button>

          {/* Mobile menu toggle - only on small screens */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex items-center gap-1.5 font-body text-sm text-stone hover:text-signal"
            aria-label="Menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Search bar */}
      {searchOpen && (
        <div className="border-t border-border">
          <form onSubmit={handleSearch} className="container mx-auto flex py-3 px-4">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles by keyword..."
              className="flex-1 bg-transparent font-body text-sm text-foreground placeholder:text-stone outline-none"
              autoFocus
            />
            <button type="submit" className="font-body text-sm font-semibold text-signal hover:underline">
              Search
            </button>
          </form>
        </div>
      )}

      {/* Category navigation - visible on md+ */}
      <nav className="hidden md:block border-t border-border">
        <div className="container mx-auto flex items-center gap-0 px-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.key}
              to={`/category/${cat.key}`}
              className="font-body text-sm font-semibold text-foreground px-4 py-3 hover:text-signal transition-colors border-b-2 border-transparent hover:border-signal"
            >
              {cat.label}
            </Link>
          ))}
        </div>
      </nav>

      {/* Mobile nav */}
      {menuOpen && (
        <nav className="md:hidden border-t border-border">
          <div className="container mx-auto px-4 py-2">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.key}
                to={`/category/${cat.key}`}
                onClick={() => setMenuOpen(false)}
                className="block font-body text-sm font-semibold text-foreground py-3 border-b border-border last:border-0 hover:text-signal transition-colors"
              >
                {cat.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
