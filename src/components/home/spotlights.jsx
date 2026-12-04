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
    <section className="group/spot bg-ink text-background">
      <Reveal className="mx-auto flex w-full max-w-6xl flex-col items-center gap-12 px-6 pb-16 pt-24 text-center md:pt-32">
        <h2 className="text-balance text-4xl font-normal tracking-tight md:text-6xl">Each service, in depth</h2>

        <div
          role="tablist"
          aria-label="Service spotlights"
          className="grid w-full max-w-5xl grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3 lg:grid-cols-4"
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
                'flex flex-col gap-3 rounded-md text-left text-lg transition-opacity duration-300 md:text-xl',
                index === active ? 'opacity-100' : 'opacity-50 hover:opacity-80',
              )}
            >
              {item.name}
              <span className="h-1 w-full overflow-hidden rounded-full bg-background/25">
                {index === active && (
                  <span
                    onAnimationEnd={() => setActive((value) => (value + 1) % services.length)}
                    className="animate-progress block h-full rounded-full bg-background group-hover/spot:[animation-play-state:paused]"
                  />
                )}
              </span>
            </button>
          ))}
        </div>

        <p
          key={service.slug}
          className="animate-swap-in max-w-2xl text-pretty text-lg leading-relaxed text-background/80"
        >
          {service.positioning}
        </p>
      </Reveal>

      <div id="spotlight-panel" role="tabpanel" aria-label={service.name} className="grid md:grid-cols-3">
        {service.groups.map((group, index) => (
          <article
            key={`${service.slug}-${group.title}`}
            className="relative isolate flex flex-col items-center gap-4 overflow-hidden px-6 py-16 text-center md:px-10 md:py-20"
          >
            <Image
              src={toneImage[tones[(active + index) % tones.length]]}
              alt=""
              fill
              sizes="(min-width: 768px) 33vw, 100vw"
              className="-z-10 object-cover"
            />
            <div className="absolute inset-0 -z-10 bg-ink/20" aria-hidden="true" />
            <h3
              style={{ animationDelay: `${index * 110}ms` }}
              className="animate-swap-in text-3xl font-normal tracking-tight"
            >
              {group.title}
            </h3>
            <p
              style={{ animationDelay: `${index * 110 + 80}ms` }}
              className="animate-swap-in max-w-xs leading-relaxed text-background/90"
            >
              {group.blurb}
            </p>
            <ul
              style={{ animationDelay: `${index * 110 + 160}ms` }}
              className="animate-swap-in mt-8 flex w-full max-w-sm flex-col gap-2"
            >
              {group.items.slice(0, 5).map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 rounded-xl bg-card/90 px-4 py-3 text-left text-sm text-card-foreground backdrop-blur"
                >
                  <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full border">
                    <Check className="size-3.5" aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="flex justify-center px-6 py-12">
        <CtaLink href={`/services/${service.slug}`} variant="light">
          Explore {service.name}
          <ArrowRight className="size-4" aria-hidden="true" />
        </CtaLink>
      </div>
    </section>
  )
}