import { ArrowRight } from 'lucide-react'
import { usePageMeta } from '@/lib/use-page-meta'
import { CtaLink } from '@/components/cta-link'
import { PageHero, SectionHeading } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { principles, roleAreas } from '@/lib/site'

const metadata = {
  title: 'Careers',
  description: 'Work on AI models, enterprise platforms, and connected digital solutions at Sofsure.',
}

export default function CareersPage() {
  usePageMeta(metadata)
  return (
    <>
      <PageHero
        label="Careers"
        title="Build technology with intent"
        lede="We look for people who care about practical outcomes: engineers, researchers, designers, and analysts who want their work to be used."
      >
        <CtaLink href="/contact" variant="light">
          Introduce yourself
        </CtaLink>
      </PageHero>

      <section className="mx-auto w-full max-w-6xl px-6 py-20 md:py-28">
        <Reveal>
          <SectionHeading
            label="Role areas"
            title="Where people contribute"
            text="These are the disciplines we hire into. Specific openings and internships are listed here when they are available."
          />
        </Reveal>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {roleAreas.map((role, index) => (
            <li key={role}>
              <Reveal
                delay={(index % 3) * 90}
                className="flex h-full flex-col justify-between gap-6 rounded-2xl border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs text-muted-foreground">0{index + 1}</span>
                  <span className="whitespace-nowrap rounded-full border bg-muted px-3 py-1 font-mono text-xs font-normal text-muted-foreground">
                    No open listing
                  </span>
                </div>
                <h3 className="text-balance text-xl font-medium tracking-tight">{role}</h3>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal delay={150} className="mt-14">
          <div className="flex flex-col justify-between gap-6 rounded-2xl border bg-card p-6 shadow-sm sm:flex-row sm:items-center md:p-8">
            <div className="flex max-w-xl flex-col gap-1.5">
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Open applications</p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Don&apos;t see a listed opening yet? Share what you build and the problems you want to work on.
              </p>
            </div>
            <CtaLink href="/contact" className="w-fit shrink-0">
              Send an introduction
              <ArrowRight className="size-4" aria-hidden="true" />
            </CtaLink>
          </div>
        </Reveal>
      </section>

      <section className="bg-muted">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
          <Reveal>
            <SectionHeading label="How we work" title="The principles behind the work" />
          </Reveal>
          <ul className="border-t">
            {principles.map((principle, index) => (
              <li key={principle}>
                <Reveal delay={120 + index * 110} className="border-b py-5 text-base leading-relaxed md:text-lg">
                  {principle}
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}