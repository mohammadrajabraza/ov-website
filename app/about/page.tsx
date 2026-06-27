import { AboutHero } from '@/components/about/about-hero'
import { OurStory } from '@/components/about/our-story'
import { Philosophy } from '@/components/about/philosophy'
import { VaultConcept } from '@/components/about/vault-concept'
import { FutureVision } from '@/components/about/future-vision'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Olfactory Vault | Luxury Fragrance Discovery',
  description: 'Discover the story behind Olfactory Vault - a curated fragrance destination blending luxury with enthusiast culture.',
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="pt-32 sm:pt-40">
        <AboutHero />
        <OurStory />
        <Philosophy />
        <VaultConcept />
        <FutureVision />
      </div>
    </div>
  )
}
