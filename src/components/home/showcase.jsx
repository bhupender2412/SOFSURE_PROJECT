import { ArrowRight } from 'lucide-react'
import { Image } from '@/components/image'
import { Link } from 'react-router-dom'
import { Fragment, useCallback, useEffect, useRef, useState } from 'react'
import { Reveal } from '@/components/reveal'
import { services, toneBg, toneImage, toneText } from '@/lib/site'
import { cn } from '@/lib/utils'

function stepPath(series, width, height) {
  const max = Math.max(...series)
  const step = width / series.length
  const y = (value) => height - (value / max) * (height - 8)
  let line = `M0 ${y(series[0])}`
  series.slice(1).forEach((value, index) => {
    line += ` H${(index + 1) * step} V${y(value)}`
  })
  line += ` H${width}`
  return { line, area: `${line} V${height} H0 Z` }
}

function TemplateCard({ service, index, className }) {
  const template = service.mock.templates[index]
  return (
    <div className={cn('animate-float', className)} style={{ animationDelay: `${index * -1.7}s` }}>
      <Link
        key={service.slug}
        to={`/services/${service.slug}`}
        style={{ animationDelay: `${index * 90}ms` }}
        className="animate-swap-in relative isolate flex w-52 flex-col gap-2 overflow-hidden rounded-xl p-3 text-background shadow-xl transition-transform duration-500 hover:scale-105"
      >
        <Image src={toneImage[service.tone]} alt="" fill sizes="208px" className="-z-10 object-cover" />
        <span className="text-sm font-medium">{template.title}</span>
        <span className="flex flex-col gap-1 rounded-lg bg-card p-2 text-card-foreground">
          {template.lines.map(([label, value]) => (
            <span key={label} className="flex items-baseline justify-between gap-2 text-xs">
              <span className="text-muted-foreground">{label}</span>
              <span className="font-mono text-xs font-medium">{value}</span>
            </span>
          ))}
        </span>
      </Link>
    </div>
  )
}

export function Showcase() {
  const sectionRef = useRef(null)
  const [active, setActive] = useState(0)
  const prevYRef = useRef(typeof window !== 'undefined' ? window.scrollY : 0)
  const programmaticScrollRef = useRef(false)
  const scrollUnlockTimerRef = useRef(null)

  const service = services[active]
  const { line, area } = stepPath(service.mock.series, 520, 96)

  const getRunwayMetrics = useCallback(() => {
    const el = sectionRef.current
    if (!el) return null
    const rect = el.getBoundingClientRect()
    const docTop = rect.top + window.scrollY
    const vh = window.innerHeight || 1
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches
    const startOffset = isDesktop ? vh * 0.35 : vh * 0.42
    const totalTravel = Math.max(1, isDesktop ? rect.height - vh * 0.85 : rect.height - vh * 0.72)
    return { docTop, startOffset, totalTravel, isDesktop }
  }, [])

  useEffect(() => {
    const el = sectionRef.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let rafId = 0

    const updateFromScroll = () => {
      rafId = 0
      const currentY = window.scrollY
      const scrollingDown = currentY >= prevYRef.current
      prevYRef.current = currentY

      if (programmaticScrollRef.current) {
        return
      }

      const metrics = getRunwayMetrics()
      if (!metrics) return

      const { docTop, startOffset, totalTravel } = metrics
      const currentRectTop = docTop - currentY
      const traveled = startOffset - currentRectTop
      const rawProgress = Math.min(1, Math.max(0, traveled / totalTravel))

      const pacedProgress = Math.pow(rawProgress, 1.15)
      const segments = services.length
      const scaled = pacedProgress * (segments - 0.25)
      let targetIndex = Math.min(segments - 1, Math.max(0, Math.floor(scaled)))

      if (rawProgress >= 0.95 && scrollingDown) {
        targetIndex = segments - 1
      } else if (rawProgress <= 0.04 && !scrollingDown) {
        targetIndex = 0
      }

      setActive((prev) => (prev === targetIndex ? prev : targetIndex))
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateFromScroll)
      }
    }

    const onWheelOrTouch = () => {
      programmaticScrollRef.current = false
      if (scrollUnlockTimerRef.current) {
        clearTimeout(scrollUnlockTimerRef.current)
      }
    }

    updateFromScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    window.addEventListener('wheel', onWheelOrTouch, { passive: true })
    window.addEventListener('touchstart', onWheelOrTouch, { passive: true })

    return () => {
      cancelAnimationFrame(rafId)
      if (scrollUnlockTimerRef.current) {
        clearTimeout(scrollUnlockTimerRef.current)
      }
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.removeEventListener('wheel', onWheelOrTouch)
      window.removeEventListener('touchstart', onWheelOrTouch)
    }
  }, [getRunwayMetrics])

  const handleSelect = (index) => {
    setActive(index)
    const metrics = getRunwayMetrics()
    if (!metrics) return

    const { docTop, totalTravel } = metrics
    const segments = services.length
    const segmentFraction = index === 0 ? 0 : (index + 0.35) / segments
    const targetPaced = Math.min(1, (segmentFraction * segments) / (segments - 0.25))
    const targetRaw = index === 0 ? 0 : Math.min(1, Math.max(0, Math.pow(targetPaced, 1 / 1.15)))
    const sectionAnchorY = Math.max(0, docTop - 64)
    const targetScrollY = sectionAnchorY + targetRaw * totalTravel

    programmaticScrollRef.current = true
    if (scrollUnlockTimerRef.current) {
      clearTimeout(scrollUnlockTimerRef.current)
    }

    window.scrollTo({
      top: targetScrollY,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    })

    prevYRef.current = targetScrollY
    scrollUnlockTimerRef.current = setTimeout(() => {
      programmaticScrollRef.current = false
      prevYRef.current = window.scrollY
    }, 850)
  }

  return (
    <section
      ref={sectionRef}
      id="services"
      style={{ '--showcase-runway': `${services.length * 105}svh` }}
      className="relative min-h-[280svh] py-10 lg:min-h-[var(--showcase-runway)] lg:py-16"
    >
      <div className="sticky top-16 z-10 lg:top-[max(4.25rem,calc(50vh-20.5rem))]">
        <Reveal className="mx-auto w-full max-w-4xl px-6 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Our services</p>
          <h2 className="mt-2 text-balance text-2xl font-normal leading-snug tracking-tight md:text-[2.15rem]">
            <span role="tablist" aria-label="Services">
              {services.map((item, index) => {
                const isLast = index === services.length - 1
                const isSecondLast = index === services.length - 2
                return (
                  <Fragment key={item.slug}>
                    <span className="whitespace-nowrap">
                      <button
                        type="button"
                        role="tab"
                        aria-selected={index === active}
                        aria-controls="showcase-panel"
                        onClick={() => handleSelect(index)}
                        className={cn(
                          'rounded-md transition-colors duration-500',
                          index === active ? toneText[item.tone] : 'hover:text-muted-foreground',
                        )}
                      >
                        {item.name}
                      </button>
                      {!isLast && !isSecondLast ? ',' : ''}
                    </span>
                    {isSecondLast ? ' and ' : !isLast ? ' ' : ''}
                  </Fragment>
                )
              })}
            </span>
          </h2>
        </Reveal>

        <div
          id="showcase-panel"
          role="tabpanel"
          aria-label={service.name}
          className="relative mx-auto mt-6 grid w-full max-w-6xl items-center gap-6 px-6 lg:mt-7 lg:grid-cols-[1fr_minmax(0,36rem)_1fr]"
        >
          <div
            aria-hidden="true"
            className={cn(
              'absolute left-1/2 top-1/2 -z-10 h-4/5 w-4/5 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-3xl transition-colors duration-1000',
              toneBg[service.tone],
            )}
          />

          <div className="hidden flex-col items-end gap-4 lg:flex">
            <TemplateCard key={`${service.slug}-0`} service={service} index={0} />
            <TemplateCard key={`${service.slug}-1`} service={service} index={1} className="mr-8" />
          </div>

          <div className="overflow-hidden rounded-2xl border bg-card/80 shadow-2xl backdrop-blur-xl">
            <div className="relative flex h-8 items-center gap-1.5 bg-muted px-4">
              <span className="size-2 rounded-full bg-foreground/15" />
              <span className="size-2 rounded-full bg-foreground/15" />
              <span className="size-2 rounded-full bg-foreground/15" />
              <span className="absolute inset-x-0 text-center font-mono text-xs text-muted-foreground">
                {service.mock.window}
              </span>
            </div>

            <div key={service.slug} className="animate-swap-in flex flex-col gap-2.5 p-4">
              <div>
                <h3 className="text-lg font-medium tracking-tight">{service.mock.title}</h3>
                <p className="text-xs text-muted-foreground">{service.mock.meta}</p>
              </div>

              <dl className="grid grid-cols-3 gap-2">
                {service.mock.stats.map((stat) => (
                  <div key={stat.label} className="rounded-lg border bg-card p-2">
                    <dt className="text-[11px] text-muted-foreground">{stat.label}</dt>
                    <dd className="text-lg font-medium tracking-tight">{stat.value}</dd>
                    <dd className="text-[11px] text-muted-foreground">{stat.note}</dd>
                  </div>
                ))}
              </dl>

              <div className={cn('rounded-lg border bg-card p-2', toneText[service.tone])}>
                <svg viewBox="0 0 520 96" className="h-16 w-full" preserveAspectRatio="none" aria-hidden="true">
                  <path d={area} fill="currentColor" opacity="0.1" />
                  <path d={line} fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                </svg>
              </div>

              <ul className="rounded-lg border bg-card px-3">
                {service.mock.rows.map((row) => (
                  <li key={row.a} className="flex items-center gap-3 border-b py-1.5 text-xs last:border-b-0">
                    <span className="w-28 shrink-0 font-medium">{row.a}</span>
                    <span className="hidden flex-1 text-muted-foreground sm:block">{row.b}</span>
                    <span className="ml-auto rounded-full bg-muted px-2 py-0.5 font-mono text-[11px]">{row.pill}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-[11px] text-muted-foreground">Illustrative interface, sample data</p>
                <Link
                  to={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium hover:underline"
                >
                  Explore {service.name}
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <div className="hidden flex-col items-start gap-4 lg:flex">
            <TemplateCard key={`${service.slug}-2`} service={service} index={2} className="ml-8" />
            <TemplateCard key={`${service.slug}-3`} service={service} index={3} />
          </div>
        </div>
      </div>
    </section>
  )
}