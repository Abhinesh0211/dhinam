export default function Footer() {
  return (
    <footer className="border-t border-border mt-16">
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-4">
            <span className="font-headline text-2xl font-black text-foreground">DHINAM</span>
            <p className="font-body text-sm text-stone mt-2 leading-relaxed">
              Real-Time News, Real Stories. Delivering credible journalism with speed, clarity, and authority.
            </p>
          </div>
          <div className="md:col-span-2">
            <h4 className="font-body text-xs font-bold uppercase tracking-widest text-stone mb-3">Sections</h4>
            <ul className="space-y-2 font-body text-sm text-foreground">
              <li><a href="/category/politics" className="hover:text-signal transition-colors">Politics</a></li>
              <li><a href="/category/technology" className="hover:text-signal transition-colors">Technology</a></li>
              <li><a href="/category/business" className="hover:text-signal transition-colors">Business</a></li>
              <li><a href="/category/sports" className="hover:text-signal transition-colors">Sports</a></li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <h4 className="font-body text-xs font-bold uppercase tracking-widest text-stone mb-3">More</h4>
            <ul className="space-y-2 font-body text-sm text-foreground">
              <li><a href="/category/world" className="hover:text-signal transition-colors">World</a></li>
              <li><a href="/category/science" className="hover:text-signal transition-colors">Science</a></li>
              <li><a href="/category/entertainment" className="hover:text-signal transition-colors">Entertainment</a></li>
            </ul>
          </div>
          <div className="md:col-span-4">
            <h4 className="font-body text-xs font-bold uppercase tracking-widest text-stone mb-3">About</h4>
            <p className="font-body text-sm text-stone leading-relaxed">
              DHINAM is committed to delivering accurate, timely, and comprehensive news coverage. Our editorial standards prioritize truth, fairness, and accountability.
            </p>
          </div>
        </div>
        <div className="border-t border-border mt-8 pt-6">
          <p className="font-body text-xs text-stone text-center">
            © {new Date().getFullYear()} DHINAM. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
