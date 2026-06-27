import type { Metadata, Viewport } from 'next'
import { Inter, Cormorant_Garamond } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import Script from 'next/script'
import './globals.css'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { DevelopmentNotice } from '@/components/development-notice'
import { AnnouncementTicker } from '@/components/announcement-ticker'
import { FloatingRecommendation } from '@/components/floating-recommendation'
import { organizationSchema, websiteSchema } from '@/lib/structured-data'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
})

const cormorant = Cormorant_Garamond({ 
  subsets: ["latin"],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
})

export const metadata: Metadata = {
  title: 'Olfactory Vault | Luxury Fragrance Discovery & Authentic Decants Pakistan',
  description: 'Discover handpicked niche and designer fragrances. Authentic decants from the world\'s most sought-after perfumes. Nationwide delivery across Pakistan with premium packaging.',
  keywords: ['fragrance', 'perfume', 'niche', 'designer', 'decants', 'pakistan', 'luxury', 'authentic', 'scent'],
  authors: [{ name: 'Olfactory Vault' }],
  creator: 'Olfactory Vault',
  icons: {
    icon: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/OV%20-%20Icon%20-%20Transparent-JG2StluEfjhSdVM0URw7KQQRyP3mrY.png',
  },
  robots: 'index, follow',
  openGraph: {
    title: 'Olfactory Vault | Luxury Fragrance Discovery',
    description: 'Discover handpicked niche and designer fragrances. Authentic decants from the world\'s most sought-after perfumes.',
    url: 'https://olfactoryvault.pk',
    siteName: 'Olfactory Vault',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Olfactory Vault | Luxury Fragrance Discovery',
    creator: '@olfactoryvault',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#C6A96B',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable} bg-background`}>
      <head>
        <Script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema()) }}
        />
        <Script
          id="website-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema()) }}
        />
      </head>
      <body className="font-sans antialiased min-h-screen flex flex-col">
        <div className="grain-overlay" aria-hidden="true" />
        <DevelopmentNotice />
        <AnnouncementTicker />
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingRecommendation />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
