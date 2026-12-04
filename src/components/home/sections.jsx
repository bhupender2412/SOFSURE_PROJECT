import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Image } from '@/components/image'
import { Link } from 'react-router-dom'
import { CtaLink } from '@/components/cta-link'
import { SectionHeading } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { getService, principles, process, projects, reasons, toneImage } from '@/lib/site'

export function Intro() {
  return (
    <section className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-24 md:grid-cols-[1.5fr_1fr] md:py-32">
      <Reveal className="flex flex-col gap-6">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Technology with Intent</p>
        <p className="text-balance text-3xl font-normal leading-tight tracking-tight md:text-5xl">
          Technology should do more than digitize existing processes. It should make them intelligent, adaptive, and
          capable of delivering meaningful outcomes.
        </p>
        <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
          At Sofsure, we combine artificial intelligence, software engineering, and industry understanding to develop
          solutions for practical business and societal challenges.
        </p>
        <CtaLink href="/about" variant="outline" className="w-fit">
          About Sofsure
          <ArrowRight className="size-4" aria-hidden="true" />
        </CtaLink>
      </Reveal>
      <ul className="flex flex-col self-end border-t">
        {principles.map((principle, index) => (
          <li key={principle}>
            <Reveal delay={index * 80} className="border-b py-4 leading-relaxed">
              {principle}
            </Reveal>
          </li>
        ))}
      </ul>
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
    <section className="mx-auto w-full max-w-6xl px-6 py-24 md:py-32">
      <Reveal>
        <SectionHeading label="Why Sofsure" title="A focused AI and technology company, not a generic agency" />
      </Reveal>
      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reasons.map((reason, index) => (
          <li key={reason.title}>
            <Reveal
              delay={(index % 3) * 100}
              className="flex h-full flex-col gap-3 rounded-2xl border bg-card p-6 transition-shadow duration-500 hover:shadow-xl"
            >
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
    <ul className="grid gap-5 md:grid-cols-2">
      {projects.slice(0, limit).map((project, index) => {
        const service = getService(project.service)
        return (
          <li key={project.title}>
            <Reveal delay={(index % 2) * 120} className="h-full">
              <Link
                to={`/services/${service.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card transition-shadow duration-500 hover:shadow-2xl"
              >
                <div className="relative isolate flex h-44 items-end overflow-hidden p-5 text-background">
                  <Image
                    src={toneImage[service.tone]}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="-z-10 object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="rounded-full bg-card px-3 py-1 font-mono text-xs text-card-foreground">
                    {project.status}
                  </span>
                  <span className="ml-auto font-mono text-xs uppercase tracking-widest">{service.name}</span>
                </div>
                <div className="flex flex-1 flex-col gap-4 p-6">
                  <h3 className="flex items-start justify-between gap-4 text-2xl font-medium tracking-tight">
                    {project.title}
                    <ArrowUpRight
                      className="mt-1 size-5 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </h3>
                  <dl className="flex flex-col gap-3 leading-relaxed">
                    <div>
                      <dt className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Problem</dt>
                      <dd>{project.problem}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Approach</dt>
                      <dd>{project.approach}</dd>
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
