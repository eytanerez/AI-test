import Link from 'next/link'

export default function Footer() {
  return (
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
              <li>
                <Link href="/watches" className="hover:text-gold-primary transition-colors">
                  Browse Watches
                </Link>
              </li>
              <li>
                <Link href="/dealers" className="hover:text-gold-primary transition-colors">
                  Verified Dealers
                </Link>
              </li>
              <li>
                <Link href="/vault" className="hover:text-gold-primary transition-colors">
                  Watch Vault
                </Link>
              </li>
              <li>
                <Link href="/collections" className="hover:text-gold-primary transition-colors">
                  Collections
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-caption mb-4">COMPANY</h4>
            <ul className="space-y-2 text-body-small">
              <li>
                <Link href="/about" className="hover:text-gold-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/authentication" className="hover:text-gold-primary transition-colors">
                  Authentication
                </Link>
              </li>
              <li>
                <Link href="/dealers/register" className="hover:text-gold-primary transition-colors">
                  Become a Dealer
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-caption mb-4">LEGAL</h4>
            <ul className="space-y-2 text-body-small">
              <li>
                <Link href="/terms" className="hover:text-gold-primary transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-gold-primary transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/buyer-protection" className="hover:text-gold-primary transition-colors">
                  Buyer Protection
                </Link>
              </li>
              <li>
                <Link href="/seller-agreement" className="hover:text-gold-primary transition-colors">
                  Seller Agreement
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-cream-primary/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-body-small text-cream-primary/50">
            © 2025 Calibre. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cream-primary/50 hover:text-gold-primary transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cream-primary/50 hover:text-gold-primary transition-colors"
            >
              Twitter
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cream-primary/50 hover:text-gold-primary transition-colors"
            >
              YouTube
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
