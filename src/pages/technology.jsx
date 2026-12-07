import { ArrowUpRight, Check, Layers, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { Process } from '@/components/home/sections'
import { PageHero, SectionHeading } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { architecture, services, stack, stackDetails } from '@/lib/site'
import { usePageMeta } from '@/lib/use-page-meta'

const metadata = {
  title: 'Technology',
  description: 'Sofsure engineering approach: architecture, stack, integrations, and security principles.',
}

function TechModal({ item, onClose }) {
  const closeBtnRef = useRef(null)

  useEffect(() => {
    if (!item) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtnRef.current?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [item, onClose])

  if (!item) return null

  const details = stackDetails[item.name] ?? {
    layer: item.layer,
    tagline: `Core ${item.layer.toLowerCase()} capability within Sofsure’s engineering stack.`,
    summary: `${item.name} is used across Sofsure platforms to deliver reliable, maintainable, and scalable systems.`,
    useCases: [
      'Production integration with Sofsure web and API architectures',
      'Configured with role-based access, logging, and automated checks',
    ],
    relatedServices: [],
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="tech-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-ink/45 backdrop-blur-md transition-opacity"
      />

      <div className="relative z-10 flex max-h-[88svh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b px-6 py-5 sm:px-8">
          <div className="flex flex-col gap-1.5">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-muted-foreground">
              <Layers className="size-3.5" aria-hidden="true" />
              {details.layer}
            </span>
            <h2 id="tech-modal-title" className="text-2xl font-medium tracking-tight sm:text-3xl">
              {item.name}
            </h2>
            <p className="text-sm text-muted-foreground">{details.tagline}</p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close technology details"
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border bg-muted/60 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-6 sm:px-8">
          <p className="text-sm leading-relaxed text-foreground/90 sm:text-base">{details.summary}</p>

          <div className="mt-6">
            <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              How we use it at Sofsure
            </h3>
            <ul className="mt-3 flex flex-col gap-2.5">
              {details.useCases.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm leading-relaxed">
                  <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full border bg-muted">
                    <Check className="size-3" aria-hidden="true" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {details.relatedServices.length > 0 && (
            <div className="mt-6 border-t pt-5">
              <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                Applied across services
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {details.relatedServices.map((serviceName) => {
                  const matched = services.find((s) => s.name === serviceName)
                  if (!matched) {
                    return (
                      <span
                        key={serviceName}
                        className="rounded-lg border bg-muted px-3 py-1.5 font-mono text-xs text-muted-foreground"
                      >
                        {serviceName}
                      </span>
                    )
                  }
                  return (
                    <Link
                      key={serviceName}
                      to={`/services/${matched.slug}`}
                      onClick={onClose}
                      className="inline-flex items-center gap-1 rounded-lg border bg-muted/70 px-3 py-1.5 font-mono text-xs text-foreground transition-colors hover:bg-foreground hover:text-background"
                    >
                      {matched.name}
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  )
}

export default function TechnologyPage() {
  usePageMeta(metadata)
  const [selectedTech, setSelectedTech] = useState(null)

  return (
    <>
      <PageHero
        label="Technology"
        title="Engineering you can build on"
        lede="How we structure systems, which technologies we plan with, and the principles that keep products secure and maintainable."
        tone="teal"
      />

      <section className="mx-auto w-full max-w-6xl px-6 py-20 md:py-28">
        <Reveal>
          <SectionHeading
            label="Stack"
            title="Technologies, grouped by layer"
            text="A proposed stack for planning. Click any technology to see how we apply it and which services use it."
          />
        </Reveal>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stack.map((group, index) => (
            <li key={group.layer}>
              <Reveal
                delay={(index % 4) * 90}
                className="flex h-full flex-col gap-4 rounded-2xl border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{group.layer}</h3>
                  <span className="font-mono text-xs text-muted-foreground/70">0{index + 1}</span>
                </div>
                <ul className="flex flex-col gap-2">
                  {group.items.map((item) => (
                    <li key={item}>
                      <button
                        type="button"
                        onClick={() => setSelectedTech({ name: item, layer: group.layer })}
                        className="group flex w-full cursor-pointer items-center justify-between rounded-lg bg-muted/60 px-3 py-2 text-left text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:bg-foreground hover:text-background hover:shadow-sm md:text-[15px]"
                      >
                        <span>{item}</span>
                        <ArrowUpRight
                          className="size-3.5 opacity-0 transition-opacity duration-200 group-hover:opacity-80"
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-ink text-background">
        <div className="mx-auto w-full max-w-6xl px-6 py-20 md:py-28">
          <Reveal className="flex max-w-3xl flex-col gap-4">
            <p className="font-mono text-xs uppercase tracking-widest text-background/70">Architecture principle</p>
            <h2 className="text-balance text-3xl font-normal tracking-tight md:text-5xl">
              The public website stays separate from live AI and enterprise products
            </h2>
            <p className="text-base leading-relaxed text-background/80 md:text-lg">
              Product systems use secured backend services, authentication, permissions, monitoring, and controlled data
              access.
            </p>
          </Reveal>
          <ol className="mt-12 border-t border-background/25">
            {architecture.map((item, index) => (
              <li key={item.layer}>
                <Reveal
                  delay={index * 80}
                  className="grid gap-2 rounded-xl border-b border-background/20 px-3 py-5 transition-colors duration-300 hover:bg-background/5 md:grid-cols-[15rem_1fr] md:items-baseline md:gap-8"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-background/60">0{index + 1}</span>
                    <h3 className="text-lg font-medium md:text-xl">{item.layer}</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-background/80 md:text-base">{item.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Process />

      <TechModal item={selectedTech} onClose={() => setSelectedTech(null)} />
    </>
  )
}