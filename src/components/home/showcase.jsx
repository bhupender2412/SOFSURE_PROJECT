import { ArrowRight } from 'lucide-react'
import { Image } from '@/components/image'
import { Link } from 'react-router-dom'
import { Fragment, useEffect, useState } from 'react'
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
        className="animate-swap-in relative isolate flex w-56 flex-col gap-3 overflow-hidden rounded-xl p-4 text-background shadow-xl transition-transform duration-500 hover:scale-105"
      >
        <Image src={toneImage[service.tone]} alt="" fill sizes="224px" className="-z-10 object-cover" />
        <span className="text-base font-medium">{template.title}</span>
        <span className="flex flex-col gap-2 rounded-lg bg-card p-3 text-card-foreground">
          {template.lines.map(([label, value]) => (
            <span key={label} className="flex items-baseline justify-between gap-3 text-xs">
              <span className="text-muted-foreground">{label}</span>
              <span className="font-mono text-sm font-medium">{value}</span>
            </span>
          ))}
        </span>
      </Link>
    </div>
  )
}

export function Showcase() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const service = services[active]
  const { line, area } = stepPath(service.mock.series, 520, 96)

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setTimeout(() => setActive((value) => (value + 1) % services.length), 5200)
    return () => clearTimeout(timer)
  }, [active, paused])

  return (
    <section id="services" className="relative overflow-hidden py-24 md:py-32">
      <Reveal className="mx-auto w-full max-w-5xl px-6 text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Our seven services</p>
        <h2 className="mt-5 text-balance text-3xl font-normal tracking-tight md:text-5xl">
          One company, seven services:{' '}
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
                      onClick={() => setActive(index)}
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
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        className="relative mx-auto mt-16 grid w-full max-w-6xl items-center gap-8 px-6 lg:grid-cols-[1fr_minmax(0,36rem)_1fr]"
      >
        <div
          aria-hidden="true"
          className={cn(
            'absolute left-1/2 top-1/2 -z-10 h-4/5 w-4/5 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-3xl transition-colors duration-1000',
            toneBg[service.tone],
          )}
        />

        <div className="hidden flex-col items-end gap-10 lg:flex">
          <TemplateCard key={`${service.slug}-0`} service={service} index={0} />
          <TemplateCard key={`${service.slug}-1`} service={service} index={1} className="mr-10" />
        </div>

        <div className="overflow-hidden rounded-2xl border bg-card/80 shadow-2xl backdrop-blur-xl">
          <div className="relative flex h-10 items-center gap-1.5 bg-muted px-4">
            <span className="size-2 rounded-full bg-foreground/15" />
            <span className="size-2 rounded-full bg-foreground/15" />
            <span className="size-2 rounded-full bg-foreground/15" />
            <span className="absolute inset-x-0 text-center font-mono text-xs text-muted-foreground">
              {service.mock.window}
            </span>
          </div>

          <div key={service.slug} className="animate-swap-in flex flex-col gap-4 p-5">
            <div>
              <h3 className="text-xl font-medium tracking-tight">{service.mock.title}</h3>
              <p className="text-sm text-muted-foreground">{service.mock.meta}</p>
            </div>

            <dl className="grid grid-cols-3 gap-2">
              {service.mock.stats.map((stat) => (
                <div key={stat.label} className="rounded-lg border bg-card p-3">
                  <dt className="text-xs text-muted-foreground">{stat.label}</dt>
                  <dd className="text-xl font-medium tracking-tight md:text-2xl">{stat.value}</dd>
                  <dd className="text-xs text-muted-foreground">{stat.note}</dd>
                </div>
              ))}
            </dl>

            <div className={cn('rounded-lg border bg-card p-3', toneText[service.tone])}>
              <svg viewBox="0 0 520 96" className="h-24 w-full" preserveAspectRatio="none" aria-hidden="true">
                <path d={area} fill="currentColor" opacity="0.1" />
                <path d={line} fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
              </svg>
            </div>

            <ul className="rounded-lg border bg-card px-3">
              {service.mock.rows.map((row) => (
                <li key={row.a} className="flex items-center gap-3 border-b py-2.5 text-sm last:border-b-0">
                  <span className="w-28 shrink-0 font-medium">{row.a}</span>
                  <span className="hidden flex-1 text-muted-foreground sm:block">{row.b}</span>
                  <span className="ml-auto rounded-full bg-muted px-2.5 py-0.5 font-mono text-xs">{row.pill}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-xs text-muted-foreground">Illustrative interface, sample data</p>
              <Link
                to={`/services/${service.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
              >
                Explore {service.name}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="hidden flex-col items-start gap-10 lg:flex">
          <TemplateCard key={`${service.slug}-2`} service={service} index={2} className="ml-10" />
          <TemplateCard key={`${service.slug}-3`} service={service} index={3} />
        </div>
      </div>
    </section>
  )
}