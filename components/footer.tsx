import Link from 'next/link'
import { SocialIcons } from '@/components/social-icons'

const footerLinks = {
  explore: [
    { href: '/catalog', label: 'All Fragrances' },
    { href: '/catalog?category=fresh', label: 'Fresh' },
    { href: '/catalog?category=woody', label: 'Woody' },
    { href: '/catalog?category=oriental', label: 'Oriental' },
    { href: '/catalog?category=floral', label: 'Floral' },
  ],
  about: [
    { href: '/about', label: 'Our Story' },
    { href: '/about#philosophy', label: 'Philosophy' },
    { href: '/about#vault', label: 'The Vault Concept' },
  ],
  support: [
    { href: '#', label: 'Contact Us' },
    { href: '#', label: 'Shipping & Returns' },
    { href: '#', label: 'FAQ' },
  ],
}

export function Footer() {
  return (
    <footer className="w-full bg-background border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-24">
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-12 mb-8 sm:mb-12">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-1 sm:row-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2 sm:gap-3">
              <div className="w-8 sm:w-10 h-8 sm:h-10 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="font-serif text-accent text-sm sm:text-lg font-light">OV</span>
              </div>
              <span className="font-serif text-base sm:text-lg tracking-wide text-foreground font-light">
                Olfactory Vault
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-xs">
              Curated designer, niche, and Middle Eastern fragrances. Authentic products, premium presentation, and nationwide delivery across Pakistan.
            </p>
            <SocialIcons size="sm" layout="horizontal" />
          </div>

          {/* Explore */}
          <div>
            <h4 className="font-serif text-xs sm:text-sm uppercase tracking-widest text-muted-foreground mb-3 sm:mb-4">Explore</h4>
            <ul className="space-y-2">
              {footerLinks.explore.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs sm:text-sm text-muted-foreground hover:text-accent transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="font-serif text-xs sm:text-sm uppercase tracking-widest text-muted-foreground mb-3 sm:mb-4">About</h4>
            <ul className="space-y-2">
              {footerLinks.about.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs sm:text-sm text-muted-foreground hover:text-accent transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-serif text-xs sm:text-sm uppercase tracking-widest text-muted-foreground mb-3 sm:mb-4">Support</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-xs sm:text-sm text-muted-foreground hover:text-accent transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 sm:mt-12 pt-6 sm:pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6">
          <p className="text-xs text-muted-foreground order-2 sm:order-1 w-full sm:w-auto text-center sm:text-left">
            &copy; {new Date().getFullYear()} Olfactory Vault. All rights reserved.
          </p>
          <div className="flex items-center gap-4 sm:gap-6 order-1 sm:order-2 w-full sm:w-auto justify-center sm:justify-end">
            <Link href="#" className="text-xs text-muted-foreground hover:text-accent transition-colors">
              Privacy
            </Link>
            <span className="text-border">•</span>
            <Link href="#" className="text-xs text-muted-foreground hover:text-accent transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
