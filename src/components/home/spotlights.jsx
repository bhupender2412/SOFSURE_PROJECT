import { ArrowRight, Check } from 'lucide-react'
import { Image } from '@/components/image'
import { useState } from 'react'
import { CtaLink } from '@/components/cta-link'
import { Reveal } from '@/components/reveal'
import { services, toneImage, tones } from '@/lib/site'
import { cn } from '@/lib/utils'

export function Spotlights() {
  const [active, setActive] = useState(0)
  const service = services[active]

  return (
    <section id="spotlights" className="scroll-mt-16 bg-ink text-background">
      <Reveal className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-6 pb-8 pt-12 text-center md:pb-10 md:pt-14">
        <h2 className="text-balance text-3xl font-normal tracking-tight md:text-4xl">Each service, in depth</h2>

        <div
          role="tablist"
          aria-label="Service spotlights"
          className="grid w-full max-w-5xl grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4 md:gap-x-8"
        >
          {services.map((item, index) => (
            <button
              key={item.slug}
              type="button"
              role="tab"
              aria-selected={index === active}
              aria-controls="spotlight-panel"
              onClick={() => setActive(index)}
              className={cn(
                'flex flex-col gap-2 rounded-md text-left text-sm transition-opacity duration-300 md:text-base',
                index === active ? 'opacity-100' : 'opacity-50 hover:opacity-80',
              )}
            >
              {item.name}
              <span className="h-0.5 w-full overflow-hidden rounded-full bg-background/25">
                {index === active && (
                  <span
                    onAnimationEnd={() => setActive((value) => (value + 1) % services.length)}
                    className="animate-progress block h-full rounded-full bg-background"
                  />
                )}
              </span>
            </button>
          ))}
        </div>

        <p
          key={service.slug}
          className="animate-swap-in max-w-2xl text-pretty text-sm leading-relaxed text-background/80 md:text-base"
        >
          {service.positioning}
        </p>
      </Reveal>

      <div className="mx-auto w-full max-w-7xl px-6">
        <div
          id="spotlight-panel"
          role="tabpanel"
          aria-label={service.name}
          className="grid gap-5 md:grid-cols-3 lg:gap-6"
        >
          {service.groups.map((group, index) => (
            <article
              key={`${service.slug}-${group.title}`}
              className="relative isolate flex flex-col items-center gap-2.5 overflow-hidden rounded-2xl border border-background/15 px-6 py-8 text-center md:px-7 md:py-9"
            >
              <Image
                src={toneImage[tones[(active + index) % tones.length]]}
                alt=""
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="-z-10 object-cover"
              />
              <div className="absolute inset-0 -z-10 bg-ink/25" aria-hidden="true" />
              <h3
                style={{ animationDelay: `${index * 110}ms` }}
                className="animate-swap-in text-2xl font-normal tracking-tight md:text-[1.65rem]"
              >
                {group.title}
              </h3>
              <p
                style={{ animationDelay: `${index * 110 + 80}ms` }}
                className="animate-swap-in max-w-xs text-xs leading-relaxed text-background/90 md:text-sm"
              >
                {group.blurb}
              </p>
              <ul
                style={{ animationDelay: `${index * 110 + 160}ms` }}
                className="animate-swap-in mt-5 flex w-full flex-col gap-2"
              >
                {group.items.slice(0, 5).map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 rounded-xl bg-card/90 px-3.5 py-2 text-left text-[13px] text-card-foreground backdrop-blur"
                  >
                    <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full border">
                      <Check className="size-3" aria-hidden="true" />
                    </span>
                    <span className="line-clamp-1">{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>

      <div className="flex justify-center px-6 py-7">
        <CtaLink href={`/services/${service.slug}`} variant="light" className="h-11 px-6 text-sm">
          Explore {service.name}
          <ArrowRight className="size-4" aria-hidden="true" />
        </CtaLink>
      </div>
    </section>
  )
}