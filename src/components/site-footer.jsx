import { ArrowRight, ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { CtaLink } from '@/components/cta-link'
import { Image } from '@/components/image'
import { Logo, LogoMark } from '@/components/logo'
import { Reveal } from '@/components/reveal'
import { navLinks, services, toneImage } from '@/lib/site'
import { cn } from '@/lib/utils'

const TAGLINE_WORDS = 'Technology with Intent. An AI engineering and intelligent solutions company.'.split(' ')
const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

function ScrambleHeading({ text, active, delay = 0 }) {
  const [display, setDisplay] = useState(text)

  useEffect(() => {
    if (!active) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(text)
      return
    }

    let frameId = 0
    const timeoutId = setTimeout(() => {
      let step = 0
      const totalSteps = text.length * 2 + 6
      const tick = () => {
        step += 1
        const revealed = Math.floor(step / 2.2)
        const next = text
          .split('')
          .map((char, idx) => {
            if (char === ' ') return ' '
            if (idx < revealed) return char
            return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
          })
          .join('')
        setDisplay(next)

        if (step < totalSteps) {
          frameId = requestAnimationFrame(tick)
        } else {
          setDisplay(text)
        }
      }
      frameId = requestAnimationFrame(tick)
    }, delay)

    return () => {
      clearTimeout(timeoutId)
      cancelAnimationFrame(frameId)
    }
  }, [active, delay, text])

  return (
    <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground" aria-label={text}>
      <span aria-hidden="true">{display}</span>
    </p>
  )
}

function MagneticWrap({ children }) {
  const ref = useRef(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  const handleMove = (event) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const relX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)
    const relY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)
    setOffset({
      x: Math.max(-1, Math.min(1, relX)) * 8,
      y: Math.max(-1, Math.min(1, relY)) * 6,
    })
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
      className="inline-block transition-transform duration-300 ease-out will-change-transform"
    >
      {children}
    </div>
  )
}

function LiveStatus() {
  const [timeStr, setTimeStr] = useState('')

  useEffect(() => {
    const formatIst = () => {
      try {
        return new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        }).format(new Date())
      } catch {
        return ''
      }
    }
    setTimeStr(formatIst())
    const timer = setInterval(() => setTimeStr(formatIst()), 30000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="inline-flex items-center gap-2 rounded-full border bg-card/80 px-3 py-1 font-mono text-xs text-muted-foreground">
      <span className="relative flex size-2" aria-hidden="true">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
        <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
      </span>
      <span>Panchkula{timeStr ? ` · ${timeStr} IST` : ''}</span>
    </div>
  )
}

function BackToTopButton() {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let rafId = 0
    const update = () => {
      rafId = 0
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0
      setProgress(ratio)
      setVisible(scrollTop > 360)
    }
    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const radius = 18
  const circumference = 2 * Math.PI * radius
  const dashOffset = circumference * (1 - progress)

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        })
      }
      className={cn(
        'fixed bottom-6 right-6 z-40 inline-flex size-11 items-center justify-center rounded-full border bg-background/90 text-foreground shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl',
        visible ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0',
      )}
    >
      <svg viewBox="0 0 44 44" className="absolute inset-0 size-full -rotate-90" aria-hidden="true">
        <circle cx="22" cy="22" r={radius} fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="2" />
        <circle
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
        />
      </svg>
      <ArrowUp className="relative size-4" aria-hidden="true" />
    </button>
  )
}

export function SiteFooter() {
  const { pathname } = useLocation()
  const showCtaBanner = pathname !== '/contact'
  const gridRef = useRef(null)
  const bottomLogoRef = useRef(null)
  const [inView, setInView] = useState(false)
  const [copied, setCopied] = useState(false)
  const [logoInView, setLogoInView] = useState(false)
  const [logoCycle, setLogoCycle] = useState(0)

  useEffect(() => {
    const el = gridRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInView(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const el = bottomLogoRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setLogoInView(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLogoCycle((prev) => prev + 1)
          setLogoInView(true)
        } else {
          setLogoInView(false)
        }
      },
      { threshold: 0.2 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const handleCopyEmail = async (event) => {
    event.preventDefault()
    const email = 'info.sofsure@gmail.com'
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  const revealCol = (delayMs) => ({
    transitionDelay: inView ? `${delayMs}ms` : '0ms',
  })

  return (
    <>
      <footer>
        {showCtaBanner && (
          <section className="relative isolate overflow-hidden bg-ink text-background">
            <Image src={toneImage.blue} alt="" fill sizes="100vw" className="-z-10 object-cover" />
            <div className="dot-grid absolute inset-0 -z-10" aria-hidden="true" />
            <Reveal className="mx-auto flex w-full max-w-6xl flex-col items-center gap-8 px-6 py-28 text-center md:py-40">
              <p className="font-mono text-xs uppercase tracking-widest text-background/80">Start a conversation</p>
              <h2 className="max-w-3xl text-balance text-4xl font-medium tracking-tight md:text-6xl">
                Have a challenge worth solving? Let&apos;s build something intelligent.
              </h2>
              <MagneticWrap>
                <CtaLink href="/contact" variant="light">
                  Let&apos;s talk
                  <ArrowRight className="size-4" aria-hidden="true" />
                </CtaLink>
              </MagneticWrap>
            </Reveal>
          </section>
        )}

        <div ref={gridRef} className="mx-auto w-full max-w-7xl px-6 pt-16 md:px-10">
          <div className="grid gap-12 md:grid-cols-[1.15fr_1.6fr_0.9fr_1.35fr] md:gap-12">
            <div
              style={revealCol(0)}
              className={cn(
                'flex flex-col items-start gap-4 transition-all duration-700 ease-out will-change-transform',
                inView ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0',
              )}
            >
              <Logo variant="light" />
              <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
                {TAGLINE_WORDS.map((word, idx) => (
                  <span
                    key={`${word}-${idx}`}
                    style={{ transitionDelay: inView ? `${120 + idx * 45}ms` : '0ms' }}
                    className={cn(
                      'inline-block transition-all duration-500 ease-out',
                      inView ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0',
                    )}
                  >
                    {word}&nbsp;
                  </span>
                ))}
              </p>
              <div className="pt-1">
                <LiveStatus />
              </div>
            </div>

            <nav
              aria-label="Services"
              style={revealCol(90)}
              className={cn(
                'flex flex-col gap-4 transition-all duration-700 ease-out will-change-transform',
                inView ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0',
              )}
            >
              <ScrambleHeading text="Services" active={inView} delay={90} />
              <div className="grid grid-cols-2 gap-x-10 gap-y-3.5 text-sm">
                {services.map((service) => (
                  <Link
                    key={service.slug}
                    to={`/services/${service.slug}`}
                    className="group relative inline-flex w-fit items-center gap-1 whitespace-nowrap text-foreground/85 transition-all duration-300 hover:translate-x-1 hover:text-foreground"
                  >
                    <span>{service.name}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-3.5 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-75"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-foreground/70 transition-transform duration-300 group-hover:scale-x-100"
                    />
                  </Link>
                ))}
              </div>
            </nav>

            <nav
              aria-label="Company"
              style={revealCol(180)}
              className={cn(
                'flex flex-col gap-4 transition-all duration-700 ease-out will-change-transform',
                inView ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0',
              )}
            >
              <ScrambleHeading text="Company" active={inView} delay={180} />
              <div className="flex flex-col gap-3.5 text-sm">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    className="group relative inline-flex w-fit items-center gap-1 text-foreground/85 transition-all duration-300 hover:translate-x-1 hover:text-foreground"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-3.5 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-75"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-foreground/70 transition-transform duration-300 group-hover:scale-x-100"
                    />
                  </Link>
                ))}
              </div>
            </nav>

            <div
              style={revealCol(270)}
              className={cn(
                'flex flex-col gap-4 text-sm transition-all duration-700 ease-out will-change-transform',
                inView ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0',
              )}
            >
              <ScrambleHeading text="Connect" active={inView} delay={270} />
              <div className="flex flex-col gap-2.5">
                <div className="flex flex-wrap items-center gap-2 text-foreground/85">
                  <span className="text-muted-foreground">Email:</span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    title="Click to copy email"
                    className="group inline-flex items-center gap-1.5 text-left transition-colors duration-300 hover:text-foreground hover:underline"
                  >
                    <span>info.sofsure@gmail.com</span>
                    <Copy
                      aria-hidden="true"
                      className="size-3.5 text-muted-foreground opacity-60 transition-opacity group-hover:opacity-100"
                    />
                  </button>
                  <span
                    role="status"
                    aria-live="polite"
                    className={cn(
                      'inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-700 transition-all duration-300',
                      copied ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-1 opacity-0',
                    )}
                  >
                    <Check className="size-3" aria-hidden="true" />
                    Copied
                  </span>
                </div>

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

              <div className="flex items-center gap-2.5 pt-1">
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Sofsure on LinkedIn"
                  className="inline-flex size-8 items-center justify-center rounded-lg border bg-card text-foreground/75 transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/25 hover:text-foreground hover:shadow-sm"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="size-3.5" aria-hidden="true">
                    <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
                  </svg>
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Sofsure on X"
                  className="inline-flex size-8 items-center justify-center rounded-lg border bg-card text-foreground/75 transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/25 hover:text-foreground hover:shadow-sm"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="size-3.5" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Sofsure on GitHub"
                  className="inline-flex size-8 items-center justify-center rounded-lg border bg-card text-foreground/75 transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/25 hover:text-foreground hover:shadow-sm"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="size-3.5" aria-hidden="true">
                    <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-16 pt-8">
            <div
              aria-hidden="true"
              style={{ transitionDelay: inView ? '320ms' : '0ms' }}
              className={cn(
                'h-px w-full origin-left bg-border transition-transform duration-1000 ease-out',
                inView ? 'scale-x-100' : 'scale-x-0',
              )}
            />
            <div className="flex flex-col gap-3 pt-8 pb-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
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
        </div>

        <div ref={bottomLogoRef} aria-hidden="true" className="flex h-24 justify-center overflow-hidden pb-6 md:h-36">
          <span
            key={logoInView ? `logo-active-${logoCycle}` : 'logo-idle'}
            className={cn(
              'flex items-center justify-center will-change-transform',
              logoInView ? 'animate-footer-logo-wipe' : 'opacity-0',
            )}
          >
            <span className={cn('flex items-center justify-center', logoInView && 'animate-footer-logo-breathe')}>
              <LogoMark variant="light" className="h-20 w-auto md:h-32" />
            </span>
          </span>
        </div>
      </footer>

      <BackToTopButton />
    </>
  )
}