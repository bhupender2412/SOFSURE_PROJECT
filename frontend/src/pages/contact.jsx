import { Mail, MapPin } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { ContactForm } from '@/components/contact-form'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { getService } from '@/lib/site'
import { usePageMeta } from '@/lib/use-page-meta'

const metadata = {
  title: 'Contact',
  description:
    'Start a conversation with Sofsure about EdTech, Governance, AI Model & Agentic AI, Logistics, Financial Solutions, Supply Chain, Health Solutions, or Media Tech.',
}

const steps = [
  { title: 'You tell us the problem', text: 'A short summary is enough to start.' },
  { title: 'We reply by email', text: 'With questions, or to arrange a conversation.' },
  { title: 'We propose an approach', text: 'Before any build work begins.' },
]

export default function ContactPage() {
  usePageMeta(metadata)
  const [searchParams] = useSearchParams()
  const defaultService = getService(searchParams.get('service') ?? '')?.slug ?? ''

  return (
    <>
      <PageHero
        label="Contact"
        title="Have a challenge worth solving?"
        lede="Tell us what you are working on. Consultation and demo requests for any of our eight services start here."
      />
      <section className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-20 md:py-28 lg:grid-cols-[1fr_1.45fr] lg:items-start">
        <div className="flex flex-col gap-8 lg:sticky lg:top-24">
          <div className="flex flex-col gap-5">
            <Reveal delay={0}>
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">What happens next</p>
            </Reveal>
            <ol className="border-t">
              {steps.map((step, index) => (
                <li key={step.title}>
                  <Reveal delay={100 + index * 110} className="flex gap-5 border-b py-5">
                    <span className="font-mono text-xs text-muted-foreground">0{index + 1}</span>
                    <div className="flex flex-col gap-1.5">
                      <h2 className="text-xl font-medium tracking-tight">{step.title}</h2>
                      <p className="text-sm leading-relaxed text-muted-foreground md:text-base">{step.text}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          <Reveal delay={420}>
            <div className="flex flex-col gap-4 rounded-2xl border bg-card p-6 shadow-sm">
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Direct reach</p>
              <div className="flex flex-col gap-3 text-sm">
                <a
                  href="mailto:info.sofsure@gmail.com"
                  className="inline-flex items-center gap-2.5 font-medium text-foreground/90 transition-colors hover:text-foreground hover:underline"
                >
                  <Mail className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  info.sofsure@gmail.com
                </a>
                <p className="inline-flex items-start gap-2.5 leading-relaxed text-muted-foreground">
                  <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  <span>6th Floor, Plot No. 12A, HSIIDC IT Park, Sector 22, Panchkula, 134116, Haryana</span>
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={140}>
          <ContactForm defaultService={defaultService} />
        </Reveal>
      </section>
    </>
  )
}