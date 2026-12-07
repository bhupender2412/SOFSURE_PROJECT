import { ArrowRight } from 'lucide-react'
import { Image } from '@/components/image'
import { Link } from 'react-router-dom'
import { CtaLink } from '@/components/cta-link'
import { Logo, LogoMark } from '@/components/logo'
import { Reveal } from '@/components/reveal'
import { navLinks, services, toneImage } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer>
      <section className="relative isolate overflow-hidden bg-ink text-background">
        <Image src={toneImage.blue} alt="" fill sizes="100vw" className="-z-10 object-cover" />
        <div className="dot-grid absolute inset-0 -z-10" aria-hidden="true" />
        <Reveal className="mx-auto flex w-full max-w-6xl flex-col items-center gap-8 px-6 py-28 text-center md:py-40">
          <p className="font-mono text-xs uppercase tracking-widest text-background/80">Start a conversation</p>
          <h2 className="max-w-3xl text-balance text-4xl font-medium tracking-tight md:text-6xl">
            Have a challenge worth solving? Let&apos;s build something intelligent.
          </h2>
          <CtaLink href="/contact" variant="light">
            Let&apos;s talk
            <ArrowRight className="size-4" aria-hidden="true" />
          </CtaLink>
        </Reveal>
      </section>

      <div className="mx-auto w-full max-w-6xl px-6 pt-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="flex flex-col gap-4">
            <Logo variant="light" />
            <p className="max-w-xs leading-relaxed text-muted-foreground">
              Technology with Intent. An AI engineering and intelligent solutions company.
            </p>
          </div>
          <nav aria-label="Services" className="flex flex-col gap-3">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Services</p>
            {services.map((service) => (
              <Link key={service.slug} to={`/services/${service.slug}`} className="w-fit hover:underline">
                {service.name}
              </Link>
            ))}
          </nav>
          <nav aria-label="Company" className="flex flex-col gap-3">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Company</p>
            {navLinks.map((link) => (
              <Link key={link.href} to={link.href} className="w-fit hover:underline">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Sofsure. All rights reserved.</p>
          <div className="flex gap-8">
            <Link to="/terms" className="hover:text-foreground">
              Terms of service
            </Link>
            <Link to="/privacy" className="hover:text-foreground">
              Privacy policy
            </Link>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="flex h-24 justify-center overflow-hidden pb-6 md:h-36">
        <span className="flex items-center justify-center">
          <LogoMark variant="light" className="h-20 w-auto opacity-20 md:h-32" />
        </span>
      </div>
    </footer>
  )
}