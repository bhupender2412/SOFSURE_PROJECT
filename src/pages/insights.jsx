import { usePageMeta } from '@/lib/use-page-meta'
import { CtaLink } from '@/components/cta-link'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { ServiceIcon } from '@/components/service-icon'
import { getService, insightTopics } from '@/lib/site'

const metadata = {
  title: 'Insights',
  description:
    'Articles and technical explainers on EdTech, governance technology, AI models and agentic AI, logistics, financial solutions, supply chain, health solutions, and media tech.',
}

export default function InsightsPage() {
  usePageMeta(metadata)
  return (
    <>
      <PageHero
        label="Insights"
        title="Useful writing on the systems we build"
        lede="Technical explainers and practical guides across our eight services. These pieces are in preparation and will be published here."
        tone="copper"
      />
      <section className="mx-auto w-full max-w-6xl px-6 py-24">
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {insightTopics.map((topic, index) => {
            const service = getService(topic.service)
            return (
              <li key={topic.title}>
                <Reveal
                  delay={(index % 3) * 100}
                  className="flex h-full flex-col gap-6 rounded-2xl border bg-card p-6 transition-shadow duration-500 hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <ServiceIcon slug={service.slug} tone={service.tone} />
                    <span className="rounded-full bg-muted px-3 py-1 font-mono text-xs">In preparation</span>
                  </div>
                  <h2 className="text-balance text-2xl font-medium tracking-tight">{topic.title}</h2>
                  <p className="mt-auto font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    {service.name}
                  </p>
                </Reveal>
              </li>
            )
          })}
        </ul>
        <div className="mt-12 flex flex-col items-start gap-4">
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
            Have a question you would like us to write about? Tell us what you are working on.
          </p>
          <CtaLink href="/contact">Suggest a topic</CtaLink>
        </div>
      </section>
    </>
  )
}