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

      <div className="mx-auto w-full max-w-7xl px-6 pt-16 md:px-10">
        <div className="grid gap-12 md:grid-cols-[1.15fr_1.6fr_0.9fr_1.35fr] md:gap-12">
          <div className="flex flex-col gap-4">
            <Logo variant="light" />
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              Technology with Intent. An AI engineering and intelligent solutions company.
            </p>
          </div>

          <nav aria-label="Services" className="flex flex-col gap-4">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Services</p>
            <div className="grid grid-cols-2 gap-x-10 gap-y-3.5 text-sm">
              {services.map((service) => (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  className="group relative w-fit whitespace-nowrap text-foreground/85 transition-all duration-300 hover:translate-x-0.5 hover:text-foreground"
                >
                  <span>{service.name}</span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-foreground/70 transition-transform duration-300 group-hover:scale-x-100"
                  />
                </Link>
              ))}
            </div>
          </nav>

          <nav aria-label="Company" className="flex flex-col gap-4">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Company</p>
            <div className="flex flex-col gap-3.5 text-sm">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="group relative w-fit text-foreground/85 transition-all duration-300 hover:translate-x-0.5 hover:text-foreground"
                >
                  <span>{link.label}</span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-foreground/70 transition-transform duration-300 group-hover:scale-x-100"
                  />
                </Link>
              ))}
            </div>
          </nav>

          <div className="flex flex-col gap-4 text-sm">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Connect</p>
            <div className="flex flex-col gap-2.5">
              <p className="text-foreground/85">
                <span className="text-muted-foreground">Email:</span>{' '}
                <a
                  href="mailto:info.sofsure@gmail.com"
                  className="transition-colors duration-300 hover:text-foreground hover:underline"
                >
                  info.sofsure@gmail.com
                </a>
              </p>
              <p className="text-foreground/85">
                <span className="text-muted-foreground">Website:</span>{' '}
                <a
                  href="https://www.sofsure.com"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors duration-300 hover:text-foreground hover:underline"
                >
                  www.sofsure.com
                </a>
              </p>
            </div>
            <address className="pt-1 not-italic leading-loose text-muted-foreground">
              6th Floor, Plot No. 12A,
              <br />
              HSIIDC IT Park, Sector 22, Panchkula,
              <br />
              134116, Haryana, India
            </address>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Sofsure. All rights reserved.</p>
          <div className="flex gap-8">
            <Link to="/terms" className="transition-colors duration-300 hover:text-foreground">
              Terms of service
            </Link>
            <Link to="/privacy" className="transition-colors duration-300 hover:text-foreground">
              Privacy policy
            </Link>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="relative isolate flex h-24 justify-center overflow-hidden pb-6 md:h-36">
        <div
          style={{ animation: 'footer-glow 9s ease-in-out infinite' }}
          className="animate-footer-glow pointer-events-none absolute left-1/2 top-1/2 -z-10 h-28 w-72 rounded-full bg-gradient-to-r from-[#2563EB]/25 via-[#60A5FA]/20 to-[#6d2878]/25 blur-2xl md:h-36 md:w-96"
        />
        <div className="dot-grid-dark pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-24 opacity-60 [mask-image:radial-gradient(ellipse_60%_80%_at_50%_70%,#000_0%,transparent_75%)]" />
        <span
          style={{ animation: 'footer-logo-drift 8s ease-in-out infinite' }}
          className="animate-footer-logo-drift flex items-center justify-center transition-transform duration-700 hover:scale-[1.03]"
        >
          <LogoMark variant="light" className="h-20 w-auto md:h-32" />
        </span>
      </div>
    </footer>
  )
}