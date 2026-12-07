import { ArrowRight } from 'lucide-react'
import { usePageMeta } from '@/lib/use-page-meta'
import { CtaLink } from '@/components/cta-link'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { ServiceIcon } from '@/components/service-icon'
import { getService, insightTopics, toneText } from '@/lib/site'
import { cn } from '@/lib/utils'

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
      <section className="mx-auto w-full max-w-6xl px-6 py-20 md:py-28">
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {insightTopics.map((topic, index) => {
            const service = getService(topic.service)
            return (
              <li key={topic.title}>
                <Reveal
                  delay={(index % 3) * 100}
                  className="flex h-full flex-col gap-6 rounded-2xl border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
                >
                  <div className="flex items-center justify-between gap-3">
                    <ServiceIcon slug={service.slug} tone={service.tone} />
                    <span className="rounded-full border bg-muted px-3 py-1 font-mono text-xs text-muted-foreground">
                      In preparation
                    </span>
                  </div>
                  <h2 className="text-balance text-xl font-medium leading-snug tracking-tight md:text-2xl">
                    {topic.title}
                  </h2>
                  <p
                    className={cn(
                      'mt-auto border-t pt-4 font-mono text-xs uppercase tracking-widest',
                      toneText[service.tone],
                    )}
                  >
                    {service.name}
                  </p>
                </Reveal>
              </li>
            )
          })}
        </ul>

        <Reveal delay={150} className="mt-14">
          <div className="flex flex-col justify-between gap-6 rounded-2xl border bg-card p-6 shadow-sm sm:flex-row sm:items-center md:p-8">
            <div className="flex max-w-xl flex-col gap-1.5">
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Editorial requests</p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Have a question you would like us to write about? Tell us what you are working on.
              </p>
            </div>
            <CtaLink href="/contact" className="w-fit shrink-0">
              Suggest a topic
              <ArrowRight className="size-4" aria-hidden="true" />
            </CtaLink>
          </div>
        </Reveal>
      </section>
    </>
  )
}