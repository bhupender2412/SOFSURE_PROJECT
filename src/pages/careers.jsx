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

      <section className="mx-auto w-full max-w-6xl px-6 py-24">
        <Reveal>
          <SectionHeading
            label="Role areas"
            title="Where people contribute"
            text="These are the disciplines we hire into. Specific openings and internships are listed here when they are available."
          />
        </Reveal>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {roleAreas.map((role, index) => (
            <li key={role}>
              <Reveal
                delay={(index % 3) * 90}
                className="flex h-full items-center justify-between gap-4 rounded-2xl border bg-card p-6 text-xl font-medium"
              >
                {role}
                <span className="rounded-full bg-muted px-3 py-1 font-mono text-xs font-normal">No open listing</span>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-muted">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-24 md:grid-cols-2">
          <Reveal>
            <SectionHeading label="How we work" title="The principles behind the work" />
          </Reveal>
          <ul className="border-t">
            {principles.map((principle, index) => (
              <li key={principle}>
                <Reveal delay={index * 70} className="border-b py-4 leading-relaxed">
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
