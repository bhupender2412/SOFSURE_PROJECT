import { ContactForm } from '@/components/contact-form'
import { PageHero } from '@/components/page-hero'
import { getService } from '@/lib/site'
import { usePageMeta } from '@/lib/use-page-meta'
import { useSearchParams } from 'react-router-dom'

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
      <section className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-24 md:grid-cols-[1fr_1.4fr]">
        <div className="flex flex-col gap-6">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">What happens next</p>
          <ol className="border-t">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-5 border-b py-5">
                <span className="font-mono text-sm text-muted-foreground">{index + 1}</span>
                <div className="flex flex-col gap-1">
                  <h2 className="text-xl font-medium">{step.title}</h2>
                  <p className="leading-relaxed text-muted-foreground">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <ContactForm defaultService={defaultService} />
      </section>
    </>
  )
}