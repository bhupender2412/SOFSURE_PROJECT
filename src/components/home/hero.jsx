import { ChevronsDown } from 'lucide-react'
import { Image } from '@/components/image'
import { CtaLink } from '@/components/cta-link'
import { FlowCanvas } from '@/components/flow-canvas'
import { toneImage } from '@/lib/site'

export function Hero() {
  return (
    <section className="relative isolate flex min-h-svh items-center justify-center overflow-hidden bg-ink text-background">
      <Image src={toneImage.blue} alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <FlowCanvas />
      </div>
      <div className="dot-grid absolute inset-0 -z-10" aria-hidden="true" />

      <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-7 px-6 py-32 text-center">
        <p className="animate-fade-up font-mono text-xs uppercase tracking-widest text-background/85">
          Technology with Intent
        </p>
        <h1
          style={{ animationDelay: '150ms' }}
          className="animate-fade-up text-balance text-5xl font-medium tracking-tight md:text-7xl"
        >
          Intelligence that moves business forward
        </h1>
        <p
          style={{ animationDelay: '300ms' }}
          className="animate-fade-up max-w-2xl text-pretty text-lg leading-relaxed text-background/90 md:text-xl"
        >
          Sofsure builds intelligent models, agentic AI workflows, enterprise platforms, and connected digital
          solutions that turn complex challenges into meaningful outcomes.
        </p>
        <div style={{ animationDelay: '450ms' }} className="animate-fade-up flex flex-wrap justify-center gap-3 pt-3">
          <CtaLink href="/services" variant="light">
            Explore our services
          </CtaLink>
          <CtaLink href="/contact" variant="ghost">
            Start a conversation
          </CtaLink>
        </div>
      </div>

      <a
        href="#services"
        aria-label="Scroll to services"
        className="animate-nudge absolute bottom-8 left-1/2 -translate-x-1/2 rounded-lg p-2 text-background/80 hover:text-background"
      >
        <ChevronsDown className="size-6" aria-hidden="true" />
      </a>
    </section>
  )
}