import { Image } from '@/components/image'
import { toneImage } from '@/lib/site'

export function PageHero({ label, title, lede, tone = 'blue', children }) {
  return (
    <section className="relative isolate flex min-h-[64svh] items-end overflow-hidden bg-ink text-background">
      <Image src={toneImage[tone]} alt="" fill priority sizes="100vw" className="-z-10 object-cover" />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/65 via-ink/25 to-ink/20"
        aria-hidden="true"
      />
      <div className="dot-grid absolute inset-0 -z-10" aria-hidden="true" />
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-6 pb-14 pt-32 md:gap-6 md:pb-20 md:pt-36">
        <p className="animate-fade-up font-mono text-xs uppercase tracking-widest text-background/85">{label}</p>
        <h1
          style={{ animationDelay: '120ms' }}
          className="animate-fade-up max-w-5xl text-balance text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.75rem]"
        >
          {title}
        </h1>
        <p
          style={{ animationDelay: '240ms' }}
          className="animate-fade-up max-w-3xl text-pretty text-base leading-relaxed text-background/90 md:text-xl"
        >
          {lede}
        </p>
        {children && (
          <div style={{ animationDelay: '360ms' }} className="animate-fade-up flex flex-wrap gap-3 pt-2">
            {children}
          </div>
        )}
      </div>
    </section>
  )
}

export function SectionHeading({ label, title, text }) {
  return (
    <div className="flex max-w-3xl flex-col gap-4">
      <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{label}</p>
      <h2 className="text-balance text-4xl font-normal tracking-tight md:text-5xl">{title}</h2>
      {text && <p className="text-pretty text-lg leading-relaxed text-muted-foreground">{text}</p>}
    </div>
  )
}