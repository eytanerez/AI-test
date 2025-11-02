import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-cream-secondary">
        <div className="container-custom py-6 flex items-center justify-between">
          <Link href="/" className="font-serif text-3xl font-light tracking-widest text-navy-primary">
            CALIBRE
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="/watches" className="text-sm tracking-wider uppercase hover:text-gold-primary transition-colors">
              Browse Watches
            </Link>
            <Link href="/dealers" className="text-sm tracking-wider uppercase hover:text-gold-primary transition-colors">
              Dealers
            </Link>
            <Link href="/vault" className="text-sm tracking-wider uppercase hover:text-gold-primary transition-colors">
              Watch Vault
            </Link>
            <Link href="/about" className="text-sm tracking-wider uppercase hover:text-gold-primary transition-colors">
              About
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/auth/signin" className="text-sm tracking-wider uppercase hover:text-gold-primary transition-colors">
              Sign In
            </Link>
            <Link href="/auth/signup" className="btn-primary">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[80vh] bg-navy-primary flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-primary via-navy-secondary to-navy-primary opacity-90" />

        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-6">
          <h1 className="font-serif text-display-1 md:text-[96px] font-light mb-6 text-balance">
            Authenticated Luxury Watches
          </h1>
          <p className="text-body-large md:text-2xl font-light mb-12 text-cream-primary/90 text-balance">
            Every watch authenticated by experts. Every transaction protected by escrow.
            Welcome to the future of luxury watch trading.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/watches" className="btn-primary bg-gold-primary hover:bg-gold-hover text-navy-primary">
              Explore Watches
            </Link>
            <Link href="/dealers/register" className="btn-secondary border-white text-white hover:bg-white hover:text-navy-primary">
              Become a Dealer
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-cream-primary">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-serif text-heading-1 mb-4">Why Calibre?</h2>
            <p className="text-body-large text-gray-medium max-w-2xl mx-auto">
              The marketplace built by watch enthusiasts, for watch enthusiasts
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-serif text-heading-3 mb-3">100% Authenticated</h3>
              <p className="text-body text-gray-medium">
                Every watch passes through our authentication center. No exceptions.
                No fakes. Ever.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gold-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-navy-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="font-serif text-heading-3 mb-3">Secure Escrow</h3>
              <p className="text-body text-gray-medium">
                Payments held in escrow until you receive and verify your watch.
                Complete buyer protection.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-burgundy-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-serif text-heading-3 mb-3">Lower Fees</h3>
              <p className="text-body text-gray-medium">
                Just 5% commission (vs 6.5%+ elsewhere). More money for dealers,
                better prices for buyers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-24 bg-white">
        <div className="container-custom">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-serif text-heading-1 mb-2">Featured Collections</h2>
              <p className="text-body-large text-gray-medium">Curated selections from our editors</p>
            </div>
            <Link href="/collections" className="btn-ghost hidden md:inline-block">
              View All Collections
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Dive Watches", count: "124 watches", image: "dive" },
              { name: "Dress Watches", count: "89 watches", image: "dress" },
              { name: "Sport Chronographs", count: "156 watches", image: "chrono" },
            ].map((collection) => (
              <Link
                key={collection.name}
                href={`/collections/${collection.name.toLowerCase().replace(' ', '-')}`}
                className="group relative h-96 overflow-hidden bg-gray-lightest"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-navy-primary/90 via-navy-primary/40 to-transparent z-10" />
                <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
                  <h3 className="font-serif text-heading-2 text-white mb-2">{collection.name}</h3>
                  <p className="text-body text-cream-primary/80">{collection.count}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Listings */}
      <section className="py-24 bg-cream-primary">
        <div className="container-custom">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-serif text-heading-1 mb-2">New Arrivals</h2>
              <p className="text-body-large text-gray-medium">Fresh listings from verified dealers</p>
            </div>
            <Link href="/watches" className="btn-ghost hidden md:inline-block">
              Browse All Watches
            </Link>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="watch-card">
                <div className="aspect-square bg-gray-lightest relative">
                  <span className="badge badge-certified absolute top-4 left-4 z-10">
                    Certified
                  </span>
                </div>
                <div className="watch-card-content">
                  <div className="watch-card-brand">Rolex</div>
                  <h3 className="watch-card-model">Submariner Date</h3>
                  <div className="watch-card-price">$12,500</div>
                  <p className="text-body-small text-gray-medium mt-2">Ref. 126610LN • 2023</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Watch Vault CTA */}
      <section className="py-32 bg-navy-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-secondary via-navy-primary to-navy-secondary opacity-50" />

        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-heading-1 md:text-[64px] mb-6">
              Track Your Collection's Value
            </h2>
            <p className="text-body-large text-cream-primary/90 mb-8">
              Add your watches to the Vault. Track market values in real-time.
              Get insights on your portfolio. See your collection grow.
            </p>
            <Link href="/vault" className="btn-primary bg-gold-primary hover:bg-gold-hover text-navy-primary">
              Open Your Vault
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy-secondary text-cream-primary py-16">
        <div className="container-custom">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <h3 className="font-serif text-2xl mb-4">CALIBRE</h3>
              <p className="text-body-small text-cream-primary/70">
                The authenticated luxury watch marketplace
              </p>
            </div>

            <div>
              <h4 className="text-caption mb-4">MARKETPLACE</h4>
              <ul className="space-y-2 text-body-small">
                <li><Link href="/watches" className="hover:text-gold-primary transition-colors">Browse Watches</Link></li>
                <li><Link href="/dealers" className="hover:text-gold-primary transition-colors">Verified Dealers</Link></li>
                <li><Link href="/vault" className="hover:text-gold-primary transition-colors">Watch Vault</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-caption mb-4">COMPANY</h4>
              <ul className="space-y-2 text-body-small">
                <li><Link href="/about" className="hover:text-gold-primary transition-colors">About Us</Link></li>
                <li><Link href="/authentication" className="hover:text-gold-primary transition-colors">Authentication</Link></li>
                <li><Link href="/contact" className="hover:text-gold-primary transition-colors">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-caption mb-4">LEGAL</h4>
              <ul className="space-y-2 text-body-small">
                <li><Link href="/terms" className="hover:text-gold-primary transition-colors">Terms of Service</Link></li>
                <li><Link href="/privacy" className="hover:text-gold-primary transition-colors">Privacy Policy</Link></li>
                <li><Link href="/buyer-protection" className="hover:text-gold-primary transition-colors">Buyer Protection</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-cream-primary/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-body-small text-cream-primary/50">
              © 2025 Calibre. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-cream-primary/50 hover:text-gold-primary transition-colors">Instagram</a>
              <a href="#" className="text-cream-primary/50 hover:text-gold-primary transition-colors">Twitter</a>
              <a href="#" className="text-cream-primary/50 hover:text-gold-primary transition-colors">YouTube</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
