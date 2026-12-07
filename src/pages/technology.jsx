import { usePageMeta } from '@/lib/use-page-meta'
import { Process } from '@/components/home/sections'
import { PageHero, SectionHeading } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { architecture, stack } from '@/lib/site'

const metadata = {
  title: 'Technology',
  description: 'Sofsure engineering approach: architecture, stack, integrations, and security principles.',
}

export default function TechnologyPage() {
  usePageMeta(metadata)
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
            text="A proposed stack for planning. It is not a claim that every technology is in production on every project."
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
                <ul className="flex flex-col gap-2 text-base md:text-lg">
                  {group.items.map((item) => (
                    <li key={item} className="rounded-lg bg-muted/60 px-3 py-1.5 text-sm font-medium md:text-[15px]">
                      {item}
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
    </>
  )
}