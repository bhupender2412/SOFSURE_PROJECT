import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { CtaLink } from '@/components/cta-link'
import { Image } from '@/components/image'
import { SectionHeading } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { ServiceIcon } from '@/components/service-icon'
import { getService, principles, process, projects, reasons, services, toneImage } from '@/lib/site'
import { cn } from '@/lib/utils'

export function Intro() {
  return (
    <section className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-24 lg:grid-cols-[1.2fr_0.8fr] lg:items-start md:py-32">
      <div className="flex flex-col gap-6">
        <Reveal delay={0}>
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Technology with Intent</p>
        </Reveal>
        <Reveal delay={140}>
          <p className="max-w-2xl text-balance text-3xl font-normal leading-[1.18] tracking-tight sm:text-4xl lg:text-[2.6rem]">
            Technology should do more than digitize existing processes. It should make them intelligent, adaptive, and
            capable of delivering meaningful outcomes.
          </p>
        </Reveal>
        <Reveal delay={280}>
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            At Sofsure, we combine artificial intelligence, software engineering, and industry understanding to develop
            solutions for practical business and societal challenges.
          </p>
        </Reveal>
        <Reveal delay={420}>
          <CtaLink href="/about" variant="outline" className="mt-1 w-fit">
            About Sofsure
            <ArrowRight className="size-4" aria-hidden="true" />
          </CtaLink>
        </Reveal>
      </div>

      <ul className="flex flex-col border-t lg:mt-6">
        {principles.map((principle, index) => (
          <li key={principle}>
            <Reveal delay={220 + index * 130} className="border-b py-5 text-base leading-relaxed md:text-lg">
              {principle}
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function ServicesGrid() {
  const sectionRef = useRef(null)
  const [hoveredSlug, setHoveredSlug] = useState(null)
  const [focusProgress, setFocusProgress] = useState(0)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const updateProximity = () => {
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || document.documentElement.clientHeight
      const sectionCenter = rect.top + rect.height / 2
      const viewportCenter = vh / 2
      const distance = Math.abs(sectionCenter - viewportCenter)
      const maxDistance = vh * 0.72

      const raw = 1 - Math.min(1, distance / maxDistance)
      const eased = raw * raw * (3 - 2 * raw)
      setFocusProgress(eased)
    }

    updateProximity()
    window.addEventListener('scroll', updateProximity, { passive: true })
    window.addEventListener('resize', updateProximity, { passive: true })

    return () => {
      window.removeEventListener('scroll', updateProximity)
      window.removeEventListener('resize', updateProximity)
    }
  }, [])

  const scrollBlurPx = Number(((1 - focusProgress) * 3.5).toFixed(2))
  const scrollOpacity = Number((0.78 + focusProgress * 0.22).toFixed(3))

  return (
    <section ref={sectionRef} className="bg-muted py-20 md:py-28">
      <div
        style={{
          filter: `blur(${scrollBlurPx}px)`,
          opacity: scrollOpacity,
        }}
        className="mx-auto w-full max-w-6xl px-6 transition-[filter,opacity] duration-200 ease-out motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none"
      >
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" onMouseLeave={() => setHoveredSlug(null)}>
          {services.map((service, index) => {
            const isHovered = hoveredSlug === service.slug
            const hasActiveHover = hoveredSlug !== null

            return (
              <li key={service.slug} onMouseEnter={() => setHoveredSlug(service.slug)}>
                <Reveal delay={(index % 4) * 80} className="h-full">
                  <Link
                    to={`/services/${service.slug}`}
                    className={cn(
                      'group flex h-full flex-col gap-4 rounded-2xl border bg-card p-6 shadow-sm transition-all duration-300 ease-out',
                      'hover:-translate-y-1.5 hover:border-foreground/25 hover:shadow-2xl',
                      hasActiveHover && !isHovered && 'scale-[0.98] opacity-65 blur-[1.5px]',
                      isHovered && 'scale-[1.015] opacity-100 blur-0 shadow-2xl',
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <div className="transition-transform duration-300 ease-out group-hover:scale-110">
                        <ServiceIcon slug={service.slug} tone={service.tone} />
                      </div>
                      <h3 className="text-lg font-medium tracking-tight transition-colors duration-200 group-hover:text-foreground">
                        {service.name}
                      </h3>
                    </div>

                    <p className="text-sm leading-relaxed text-muted-foreground">{service.summary}</p>

                    <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                      {service.groups.map((group) => (
                        <span
                          key={group.title}
                          className="rounded-md bg-muted px-2.5 py-1 font-mono text-[11px] text-muted-foreground transition-colors duration-200 group-hover:bg-muted/90 group-hover:text-foreground"
                        >
                          {group.title}
                        </span>
                      ))}
                    </div>
                  </Link>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export function Process() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-24 md:py-32">
      <Reveal>
        <SectionHeading label="How we build" title="From first conversation to a system that keeps improving" />
      </Reveal>
      <ol className="mt-14 grid gap-8 md:grid-cols-5 md:gap-6">
        {process.map((step, index) => (
          <li key={step.title}>
            <Reveal delay={index * 110} className="flex flex-col gap-3 border-t border-foreground pt-5">
              <span className="font-mono text-xs text-muted-foreground">Step {index + 1}</span>
              <h3 className="text-2xl font-medium tracking-tight">{step.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{step.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function Why() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-20 md:py-28">
      <Reveal>
        <SectionHeading label="Why Sofsure" title="A focused AI and technology company, not a generic agency" />
      </Reveal>
      <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {reasons.map((reason, index) => (
          <li key={reason.title}>
            <Reveal
              delay={(index % 3) * 100}
              className="flex h-full flex-col gap-3 rounded-2xl border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
            >
              <span className="font-mono text-xs text-muted-foreground">0{index + 1}</span>
              <h3 className="text-xl font-medium tracking-tight">{reason.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{reason.text}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function ProjectCards({ limit }) {
  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {projects.slice(0, limit).map((project, index) => {
        const service = getService(project.service)
        return (
          <li key={project.title}>
            <Reveal delay={(index % 2) * 120} className="h-full">
              <Link
                to={`/services/${service.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl"
              >
                <div className="relative isolate flex h-44 items-end overflow-hidden p-5 text-background">
                  <Image
                    src={toneImage[service.tone]}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="-z-10 object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/65 via-ink/20 to-transparent"
                  />
                  <span className="rounded-full bg-card px-3 py-1 font-mono text-xs text-card-foreground shadow-sm">
                    {project.status}
                  </span>
                  <span className="ml-auto font-mono text-xs uppercase tracking-widest text-background/95">
                    {service.name}
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-4 p-6 md:p-7">
                  <div className="flex items-center justify-between gap-2 font-mono text-xs text-muted-foreground">
                    <span>0{index + 1}</span>
                    <span>Service area</span>
                  </div>
                  <h3 className="flex items-start justify-between gap-4 text-2xl font-medium tracking-tight">
                    <span>{project.title}</span>
                    <ArrowUpRight
                      className="mt-1 size-5 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-foreground"
                      aria-hidden="true"
                    />
                  </h3>
                  <dl className="mt-auto flex flex-col gap-3.5 border-t pt-4 leading-relaxed">
                    <div>
                      <dt className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Problem</dt>
                      <dd className="mt-1 text-sm text-foreground/90 md:text-base">{project.problem}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Approach</dt>
                      <dd className="mt-1 text-sm text-muted-foreground md:text-base">{project.approach}</dd>
                    </div>
                  </dl>
                </div>
              </Link>
            </Reveal>
          </li>
        )
      })}
    </ul>
  )
}

export function ProjectsPreview() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-24 md:py-32">
      <Reveal className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          label="Projects"
          title="How we think about the problems we solve"
          text="Concept demonstrations for each service. Verified case studies and outcomes are published here as they are approved."
        />
        <CtaLink href="/projects" variant="outline">
          All projects
          <ArrowRight className="size-4" aria-hidden="true" />
        </CtaLink>
      </Reveal>
      <div className="mt-14">
        <ProjectCards limit={2} />
      </div>
    </section>
  )
}