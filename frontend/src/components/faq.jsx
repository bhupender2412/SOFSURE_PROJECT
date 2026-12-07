import { Plus } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { faqs } from '@/lib/site'

export function Faq() {
  return (
    <section className="mx-auto w-full max-w-3xl px-6 py-24 md:py-32">
      <Reveal>
        <h2 className="text-center text-4xl font-normal tracking-tight md:text-5xl">FAQs</h2>
      </Reveal>
      <div className="mt-12 border-t">
        {faqs.map((faq, index) => (
          <Reveal key={faq.q} delay={index * 50}>
            <details className="group border-b">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg [&::-webkit-details-marker]:hidden">
                {faq.q}
                <Plus
                  className="size-5 shrink-0 transition-transform duration-300 group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="animate-swap-in max-w-2xl pb-6 leading-relaxed text-muted-foreground">{faq.a}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
