import { usePageMeta } from '@/lib/use-page-meta'
import { ProjectCards } from '@/components/home/sections'
import { PageHero } from '@/components/page-hero'

const metadata = {
  title: 'Projects',
  description:
    'Concept demonstrations and case studies across EdTech, Governance, AI Model & Agentic AI, Logistics, Financial Solutions, Supply Chain, Health Solutions, and Media Tech.',
}

export default function ProjectsPage() {
  usePageMeta(metadata)
  return (
    <>
      <PageHero
        label="Projects"
        title="Problems, approaches, and what we learn"
        lede="Each entry is labelled for what it is. Concept demonstrations show how we approach a problem; verified case studies and measured outcomes are added as they are approved for publication."
        tone="green"
      />
      <section className="mx-auto w-full max-w-6xl px-6 py-20 md:py-28">
        <ProjectCards />
      </section>
    </>
  )
}