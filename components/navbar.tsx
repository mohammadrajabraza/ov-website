'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Search, ShoppingBag, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { useCartStore } from '@/lib/store/cart-store'
import { SearchModal } from '@/components/search-modal'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/catalog', label: 'Catalog' },
  { href: '/about', label: 'About' },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [cartCount, setCartCount] = useState(0)
  const { getTotalItems } = useCartStore()

  useEffect(() => {
    // Update cart count when store changes
    setCartCount(getTotalItems())
    
    // Subscribe to store changes
    const unsubscribe = useCartStore.subscribe(() => {
      setCartCount(useCartStore.getState().getTotalItems())
    })

    return unsubscribe
  }, [])

  return (
    <header className="w-full bg-background border-b border-border sticky top-20 md:top-0 z-40 md:z-50">
      <nav className="w-full px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between max-w-full">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          <div className="w-8 sm:w-10 h-8 sm:h-10 flex items-center justify-center flex-shrink-0">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/OV%20-%20Icon%20-%20Transparent-JG2StluEfjhSdVM0URw7KQQRyP3mrY.png"
              alt="Olfactory Vault"
              width={40}
              height={40}
              className="w-8 sm:w-10 h-8 sm:h-10"
              priority
            />
          </div>
          <span className="hidden sm:block font-serif text-lg sm:text-xl tracking-wide text-foreground font-light">
            Olfactory Vault
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8 flex-1 justify-center">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs sm:text-sm tracking-wider uppercase text-muted-foreground hover:text-primary transition-colors duration-300"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 sm:gap-4 ml-auto">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setIsSearchOpen(true)}
            className="h-9 w-9 sm:h-10 sm:w-10 text-muted-foreground hover:text-primary"
          >
            <Search className="h-4 sm:h-5 w-4 sm:w-5" />
            <span className="sr-only">Search</span>
          </Button>
          <Button variant="ghost" size="icon" className="h-9 w-9 sm:h-10 sm:w-10 text-muted-foreground hover:text-primary">
            <Heart className="h-4 sm:h-5 w-4 sm:w-5" />
            <span className="sr-only">Wishlist</span>
          </Button>
          <Link href="/cart">
            <Button variant="ghost" size="icon" className="h-9 w-9 sm:h-10 sm:w-10 text-muted-foreground hover:text-primary relative">
              <ShoppingBag className="h-4 sm:h-5 w-4 sm:w-5" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 bg-accent text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center font-semibold">
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
              <span className="sr-only">Cart</span>
            </Button>
          </Link>
          
          {/* Mobile Menu Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden h-9 w-9 sm:h-10 sm:w-10 text-muted-foreground hover:text-primary"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-4 sm:h-5 w-4 sm:w-5" /> : <Menu className="h-4 sm:h-5 w-4 sm:w-5" />}
            <span className="sr-only">Toggle menu</span>
          </Button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-background border-b border-border"
          >
            <div className="w-full px-4 sm:px-6 py-6 sm:py-8 flex flex-col gap-4 sm:gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-base sm:text-lg tracking-wider uppercase text-muted-foreground hover:text-primary transition-colors duration-300 py-2"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Modal */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </header>
  )
}
