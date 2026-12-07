import { usePageMeta } from '@/lib/use-page-meta'
import { CtaLink } from '@/components/cta-link'
import { Why } from '@/components/home/sections'
import { PageHero, SectionHeading } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { principles } from '@/lib/site'

const metadata = {
  title: 'About',
  description:
    'Sofsure is an AI-first technology company combining artificial intelligence, software engineering, and industry understanding.',
}

const model = [
  {
    step: '01',
    title: 'Build',
    text: 'Custom AI and software solutions for a specific organization and problem.',
  },
  {
    step: '02',
    title: 'Productize',
    text: 'Reusable enterprise platforms developed for recurring needs.',
  },
  {
    step: '03',
    title: 'Apply',
    text: 'Technology applied to defined industry problems, with context.',
  },
]

export default function AboutPage() {
  usePageMeta(metadata)
  return (
    <>
      <PageHero
        label="About"
        title="Technology with Intent"
        lede="Sofsure is an AI-first technology company building intelligent models, enterprise platforms, and connected digital solutions that help organizations operate smarter."
      >
        <CtaLink href="/services" variant="light">
          Explore our services
        </CtaLink>
      </PageHero>

      <section className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-24 md:grid-cols-[1.45fr_1fr] md:py-28">
        <div className="flex flex-col gap-6">
          <Reveal delay={0}>
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">What we believe</p>
          </Reveal>
          <Reveal delay={140}>
            <p className="text-balance text-3xl leading-[1.18] tracking-tight md:text-[2.65rem]">
              Technology should do more than digitize existing processes. It should make them intelligent, adaptive, and
              capable of delivering meaningful outcomes.
            </p>
          </Reveal>
          <Reveal delay={280}>
            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
              We combine artificial intelligence, software engineering, and industry understanding to develop solutions
              for practical business and societal challenges.
            </p>
          </Reveal>
        </div>
        <ul className="flex flex-col self-end border-t">
          {principles.map((principle, index) => (
            <li key={principle}>
              <Reveal delay={220 + index * 130} className="border-b py-5 text-base leading-relaxed md:text-lg">
                {principle}
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-muted">
        <div className="mx-auto w-full max-w-6xl px-6 py-20 md:py-24">
          <Reveal>
            <SectionHeading label="How we work" title="Three ways we deliver" />
          </Reveal>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {model.map((item, index) => (
              <li key={item.title}>
                <Reveal
                  delay={index * 110}
                  className="flex h-full flex-col gap-3 rounded-2xl border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg md:p-7"
                >
                  <span className="font-mono text-xs text-muted-foreground">{item.step}</span>
                  <h3 className="text-2xl font-medium tracking-tight">{item.title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{item.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Why />
    </>
  )
}