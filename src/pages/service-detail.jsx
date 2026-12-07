import { ArrowRight, Check } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { CtaLink } from '@/components/cta-link'
import { Image } from '@/components/image'
import { PageHero, SectionHeading } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { getService, services, toneBg, toneImage } from '@/lib/site'
import { usePageMeta } from '@/lib/use-page-meta'
import { cn } from '@/lib/utils'
import NotFoundPage from '@/pages/not-found'

const trust = [
  'Secured backend services, authentication, and permissions.',
  'Controlled data access scoped strictly to what the solution needs.',
  'Accessible interfaces with readable contrast and keyboard support.',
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

      <section className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.4fr_1fr] md:items-start md:py-24">
        <div className="flex flex-col gap-5">
          <Reveal delay={0}>
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Overview</p>
          </Reveal>
          <Reveal delay={140}>
            <p className="text-balance text-3xl font-normal leading-[1.15] tracking-tight sm:text-4xl lg:text-[2.5rem]">
              {service.overview}
            </p>
          </Reveal>
        </div>

        <div className="flex flex-col gap-4 md:mt-8">
          <Reveal delay={180}>
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Designed for</p>
          </Reveal>
          <ul className="border-t">
            {service.audience.map((item, index) => (
              <li key={item}>
                <Reveal delay={220 + index * 110} className="border-b py-4 text-base leading-relaxed md:text-lg">
                  {item}
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-muted">
        <div className="mx-auto w-full max-w-6xl px-6 py-16 md:py-24">
          <Reveal>
            <SectionHeading label="Challenges" title="The problems this service addresses" />
          </Reveal>
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {service.challenges.map((challenge, index) => (
              <li key={challenge}>
                <Reveal
                  delay={(index % 2) * 90}
                  className="flex h-full items-start gap-3.5 rounded-2xl border bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md md:p-6"
                >
                  <span
                    className={cn('mt-2 size-2.5 shrink-0 rounded-full', toneBg[service.tone])}
                    aria-hidden="true"
                  />
                  <p className="text-base leading-relaxed">{challenge}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="capabilities" className="mx-auto w-full max-w-6xl scroll-mt-20 px-6 py-16 md:py-24">
        <Reveal>
          <SectionHeading
            label="Capabilities"
            title={`What ${service.name} covers`}
            text="Scoped and confirmed per engagement."
          />
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {service.groups.map((group, index) => (
            <Reveal key={group.title} delay={index * 100} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
                <div className="relative isolate flex h-28 items-end overflow-hidden p-5 text-background">
                  <Image
                    src={toneImage[service.tone]}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="-z-10 object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/70 via-ink/25 to-ink/10"
                  />
                  <h3 className="text-xl font-medium tracking-tight md:text-2xl">{group.title}</h3>
                </div>
                <div className="flex flex-1 flex-col gap-4 p-5 md:p-6">
                  <p className="text-sm leading-relaxed text-muted-foreground">{group.blurb}</p>
                  <ul className="mt-auto flex flex-col gap-2 border-t pt-4">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed">
                        <Check className="mt-1 size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
                        <span>{item}</span>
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
        <div className="mx-auto w-full max-w-6xl px-6 py-16 md:py-24">
          <Reveal className="flex max-w-3xl flex-col gap-3">
            <p className="font-mono text-xs uppercase tracking-widest text-background/70">Solution workflow</p>
            <h2 className="text-balance text-3xl font-normal tracking-tight md:text-5xl">How the solution operates</h2>
          </Reveal>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-flow-col lg:auto-cols-fr lg:gap-5">
            {service.workflow.map((step, index) => (
              <li key={step.title}>
                <Reveal
                  delay={index * 90}
                  className="flex h-full flex-col gap-2.5 rounded-2xl border border-background/15 bg-background/5 p-5"
                >
                  <span className="font-mono text-xs text-background/70">0{index + 1}</span>
                  <h3 className="text-xl font-medium tracking-tight">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-background/80">{step.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-12 px-6 pt-16 pb-12 md:grid-cols-2 md:pt-24 md:pb-16">
        <Reveal className="flex flex-col gap-4">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Technology and integrations
          </p>
          <ul className="flex flex-wrap gap-2">
            {service.technology.map((item) => (
              <li key={item} className="rounded-xl border bg-card px-3.5 py-2 font-mono text-xs shadow-sm sm:text-sm">
                {item}
              </li>
            ))}
          </ul>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Selected around your existing systems and engagement scope.
          </p>
        </Reveal>

        <Reveal delay={120} className="flex flex-col gap-4">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Trust</p>
          <ul className="border-t">
            {trust.map((item, index) => (
              <li key={item}>
                <Reveal delay={160 + index * 80} className="border-b py-3.5 text-base leading-relaxed">
                  {item}
                </Reveal>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pt-4 pb-20 md:pb-24">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Other services</p>
        <ul className="mt-4 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((item, index) => (
            <li key={item.slug}>
              <Reveal delay={(index % 4) * 70} className="h-full">
                <Link
                  to={`/services/${item.slug}`}
                  className="group flex h-full items-center justify-between gap-3 rounded-2xl border bg-card p-4 text-base font-medium shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md md:text-lg"
                >
                  <span className="flex items-center gap-2.5">
                    <span className={cn('size-2.5 shrink-0 rounded-full', toneBg[item.tone])} aria-hidden="true" />
                    <span>{item.name}</span>
                  </span>
                  <ArrowRight
                    className="size-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:text-foreground"
                    aria-hidden="true"
                  />
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}