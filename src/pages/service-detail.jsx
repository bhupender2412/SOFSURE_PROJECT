import { ArrowRight, Check } from 'lucide-react'
import { Image } from '@/components/image'
import { Link, useParams } from 'react-router-dom'
import { CtaLink } from '@/components/cta-link'
import { PageHero, SectionHeading } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { getService, services, toneBg, toneImage } from '@/lib/site'
import { usePageMeta } from '@/lib/use-page-meta'
import { cn } from '@/lib/utils'
import NotFoundPage from '@/pages/not-found'

const trust = [
  'Secured backend services, authentication, and permissions.',
  'Only the data a solution needs, with controlled access.',
  'Accessible interfaces with keyboard support and readable contrast.',
  'Human oversight and clear limits on automated decisions.',
]

export default function ServicePage() {
  const { slug } = useParams()
  const service = getService(slug)
  return service ? <ServiceContent service={service} /> : <NotFoundPage />
}

function ServiceContent({ service }) {
  usePageMeta({ title: service.name, description: service.positioning })
  const others = services.filter((item) => item.slug !== service.slug)

  return (
    <>
      <PageHero
        label={`Services / ${service.name}`}
        title={service.positioning}
        lede={service.summary}
        tone={service.tone}
      >
        <CtaLink href={`/contact?service=${service.slug}`} variant="light">
          Request a consultation
        </CtaLink>
        <CtaLink href="#capabilities" variant="ghost">
          See capabilities
        </CtaLink>
      </PageHero>

      <section className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-24 md:grid-cols-[1.4fr_1fr]">
        <Reveal className="flex flex-col gap-6">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Overview</p>
          <p className="text-balance text-3xl leading-tight tracking-tight md:text-4xl">{service.overview}</p>
        </Reveal>
        <Reveal delay={120} className="flex flex-col gap-4 self-end">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Designed for</p>
          <ul className="border-t">
            {service.audience.map((item) => (
              <li key={item} className="border-b py-3.5">
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="bg-muted">
        <div className="mx-auto w-full max-w-6xl px-6 py-24">
          <Reveal>
            <SectionHeading label="Challenges" title="The problems this service addresses" />
          </Reveal>
          <ul className="mt-12 grid gap-4 md:grid-cols-2">
            {service.challenges.map((challenge, index) => (
              <li key={challenge}>
                <Reveal delay={(index % 2) * 100} className="flex h-full gap-4 rounded-2xl border bg-card p-6">
                  <span
                    className={cn('mt-2 size-2.5 shrink-0 rounded-full', toneBg[service.tone])}
                    aria-hidden="true"
                  />
                  <p className="text-lg leading-relaxed">{challenge}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="capabilities" className="mx-auto w-full max-w-6xl scroll-mt-20 px-6 py-24">
        <Reveal>
          <SectionHeading
            label="Capabilities"
            title={`What ${service.name} covers`}
            text="Capability areas are scoped and confirmed for each engagement."
          />
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {service.groups.map((group, index) => (
            <Reveal key={group.title} delay={index * 110} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border bg-card">
                <div className="relative isolate flex h-32 items-end overflow-hidden p-5 text-background">
                  <Image
                    src={toneImage[service.tone]}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="-z-10 object-cover"
                  />
                  <h3 className="text-2xl font-medium tracking-tight">{group.title}</h3>
                </div>
                <div className="flex flex-col gap-4 p-5">
                  <p className="leading-relaxed text-muted-foreground">{group.blurb}</p>
                  <ul className="flex flex-col gap-2.5">
                    {group.items.map((item) => (
                      <li key={item} className="flex gap-3 leading-relaxed">
                        <Check className="mt-1 size-4 shrink-0" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-ink text-background">
        <div className="mx-auto w-full max-w-6xl px-6 py-24">
          <Reveal className="flex max-w-3xl flex-col gap-4">
            <p className="font-mono text-xs uppercase tracking-widest text-background/70">Solution workflow</p>
            <h2 className="text-balance text-4xl font-normal tracking-tight md:text-5xl">How the solution operates</h2>
          </Reveal>
          <ol className="mt-14 grid gap-8 md:auto-cols-fr md:grid-flow-col md:gap-6">
            {service.workflow.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 110} className="flex flex-col gap-3 border-t border-background/40 pt-5">
                  <span className="font-mono text-xs text-background/70">Step {index + 1}</span>
                  <h3 className="text-2xl font-medium tracking-tight">{step.title}</h3>
                  <p className="leading-relaxed text-background/80">{step.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-24 md:grid-cols-2">
        <Reveal className="flex flex-col gap-5">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Technology and integrations
          </p>
          <ul className="flex flex-wrap gap-2">
            {service.technology.map((item) => (
              <li key={item} className="rounded-xl border bg-card px-4 py-2 font-mono text-sm">
                {item}
              </li>
            ))}
          </ul>
          <p className="leading-relaxed text-muted-foreground">
            A planning view of the relevant stack. The final selection depends on project needs and existing systems.
          </p>
        </Reveal>
        <Reveal delay={120} className="flex flex-col gap-5">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Trust</p>
          <ul className="border-t">
            {trust.map((item) => (
              <li key={item} className="border-b py-3.5 leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-24">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Other services</p>
        <ul className="mt-5 grid gap-3 md:grid-cols-3">
          {others.map((item) => (
            <li key={item.slug}>
              <Link
                to={`/services/${item.slug}`}
                className="group flex items-center justify-between rounded-2xl border bg-card p-5 text-xl font-medium transition-shadow duration-300 hover:shadow-lg"
              >
                {item.name}
                <ArrowRight
                  className="size-5 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
