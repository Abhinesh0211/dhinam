import { breakingHeadlines } from "@/lib/mockData";

export default function BreakingTicker() {
  return (
    <div className="bg-signal overflow-hidden">
      <div className="container mx-auto flex items-center">
        <span className="shrink-0 bg-foreground text-background font-body text-xs font-bold uppercase tracking-wider px-4 py-2">
          Breaking
        </span>
        <div className="overflow-hidden flex-1">
          <div className="ticker-animate flex whitespace-nowrap py-2 pl-4">
            {[...breakingHeadlines, ...breakingHeadlines].map((headline, i) => (
              <span
                key={i}
                className="font-body text-sm font-medium text-primary-foreground mx-8"
              >
                {headline}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
