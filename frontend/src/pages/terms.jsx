import { usePageMeta } from '@/lib/use-page-meta'
import { PageHero } from '@/components/page-hero'

const metadata = { title: 'Terms of service' }

const sections = [
  {
    title: 'Using this website',
    text: 'This website provides information about Sofsure and its services. You may browse it and contact us through the form provided.',
  },
  {
    title: 'Content',
    text: 'Interface examples on this site are illustrative and use sample data. Concept demonstrations are labelled as such and do not represent delivered client work.',
  },
  {
    title: 'Engagements',
    text: 'Any project or product engagement with Sofsure is governed by a separate written agreement, not by this page.',
  },
]

export default function TermsPage() {
  usePageMeta(metadata)
  return (
    <>
      <PageHero label="Legal" title="Terms of service" lede="The basic terms for using this website." />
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
