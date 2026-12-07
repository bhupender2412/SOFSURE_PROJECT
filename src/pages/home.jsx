import { usePageMeta } from '@/lib/use-page-meta'
import { Faq } from '@/components/faq'
import { Hero } from '@/components/home/hero'
import { Intro } from '@/components/home/sections'
import { Showcase } from '@/components/home/showcase'
import { Spotlights } from '@/components/home/spotlights'
import { TechOrbit } from '@/components/home/tech-orbit'

export default function HomePage() {
  usePageMeta()
  return (
    <>
      <Hero />
      <Showcase />
      <Intro />
      <Spotlights />
      <TechOrbit />
      <Faq />
    </>
  )
}