import { usePageMeta } from '@/lib/use-page-meta'
import { PageHero } from '@/components/page-hero'

const metadata = { title: 'Privacy policy' }

const sections = [
  {
    title: 'What we collect',
    text: 'When you submit the contact form we receive the details you enter: your name, work email, organization, the service you are interested in, and your project summary. We collect only what is needed to respond.',
  },
  {
    title: 'How we use it',
    text: 'We use these details to reply to your inquiry and to discuss a possible engagement. We do not sell this information.',
  },
  {
    title: 'Analytics',
    text: 'We use privacy-conscious analytics to understand which pages are useful. This measures traffic and engagement in aggregate.',
  },
  {
    title: 'Your choices',
    text: 'You can ask us to correct or delete the details you have sent by contacting us through the contact page.',
  },
]

export default function PrivacyPage() {
  usePageMeta(metadata)
  return (
    <>
      <PageHero label="Legal" title="Privacy policy" lede="A plain summary of what this website collects and why." />
      <section className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-6 py-24">
        {sections.map((section) => (
          <div key={section.title} className="flex flex-col gap-3">
            <h2 className="text-2xl font-medium tracking-tight">{section.title}</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">{section.text}</p>
          </div>
        ))}
      </section>
    </>
  )
}
