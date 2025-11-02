'use client'

import Link from 'next/link'
import { useState } from 'react'
import Button from '@/components/ui/Button'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-cream-secondary">
      <div className="container-custom py-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="font-serif text-3xl font-light tracking-widest text-navy-primary">
            CALIBRE
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/watches"
              className="text-sm tracking-wider uppercase hover:text-gold-primary transition-colors"
            >
              Browse Watches
            </Link>
            <Link
              href="/dealers"
              className="text-sm tracking-wider uppercase hover:text-gold-primary transition-colors"
            >
              Dealers
            </Link>
            <Link
              href="/vault"
              className="text-sm tracking-wider uppercase hover:text-gold-primary transition-colors"
            >
              Watch Vault
            </Link>
            <Link
              href="/about"
              className="text-sm tracking-wider uppercase hover:text-gold-primary transition-colors"
            >
              About
            </Link>
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/auth/signin"
              className="text-sm tracking-wider uppercase hover:text-gold-primary transition-colors"
            >
              Sign In
            </Link>
            <Button asChild size="sm">
              <Link href="/auth/signup">Get Started</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pt-6 pb-4 border-t border-cream-secondary mt-6">
            <div className="flex flex-col gap-4">
              <Link
                href="/watches"
                className="text-sm tracking-wider uppercase hover:text-gold-primary transition-colors py-2"
              >
                Browse Watches
              </Link>
              <Link
                href="/dealers"
                className="text-sm tracking-wider uppercase hover:text-gold-primary transition-colors py-2"
              >
                Dealers
              </Link>
              <Link
                href="/vault"
                className="text-sm tracking-wider uppercase hover:text-gold-primary transition-colors py-2"
              >
                Watch Vault
              </Link>
              <Link
                href="/about"
                className="text-sm tracking-wider uppercase hover:text-gold-primary transition-colors py-2"
              >
                About
              </Link>
              <div className="border-t border-cream-secondary pt-4 mt-2">
                <Link
                  href="/auth/signin"
                  className="text-sm tracking-wider uppercase hover:text-gold-primary transition-colors py-2 block"
                >
                  Sign In
                </Link>
                <Button asChild fullWidth className="mt-4">
                  <Link href="/auth/signup">Get Started</Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
