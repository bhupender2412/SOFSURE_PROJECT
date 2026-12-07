import { usePageMeta } from '@/lib/use-page-meta'
import { ArrowUpRight } from 'lucide-react'
import { Image } from '@/components/image'
import { Link } from 'react-router-dom'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { ServiceIcon } from '@/components/service-icon'
import { Process } from '@/components/home/sections'
import { services, toneImage } from '@/lib/site'

const metadata = {
  title: 'Services',
  description:
    'Eight primary services: EdTech, Governance, AI Model (including Agentic AI & Agents), Logistics, Financial Solutions, Supply Chain, Health Solutions, and Media Tech.',
}

export default function ServicesPage() {
  usePageMeta(metadata)
  return (
    <>
      <PageHero
        label="Services"
        title="Eight services, one way of working"
        lede="EdTech, Governance, AI Model, Logistics, Financial Solutions, Supply Chain, Health Solutions, and Media Tech. Each is a dedicated area with its own depth, built on the same AI and engineering foundation."
      />
      <section className="mx-auto w-full max-w-6xl px-6 py-24">
        <ul className="grid gap-5 md:grid-cols-2">
          {services.map((service, index) => (
            <li key={service.slug}>
              <Reveal delay={(index % 2) * 120} className="h-full">
                <Link
                  to={`/services/${service.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card transition-shadow duration-500 hover:shadow-2xl"
                >
                  <div className="relative isolate flex h-52 items-end overflow-hidden p-6 text-background">
                    <Image
                      src={toneImage[service.tone]}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="-z-10 object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <h2 className="text-4xl font-medium tracking-tight">{service.name}</h2>
                    <ArrowUpRight
                      className="mb-1 ml-auto size-7 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-5 p-6">
                    <div className="flex items-start gap-4">
                      <ServiceIcon slug={service.slug} tone={service.tone} />
                      <p className="text-lg leading-relaxed">{service.positioning}</p>
                    </div>
                    <ul className="mt-auto flex flex-wrap gap-2">
                      {service.groups.map((group) => (
                        <li key={group.title} className="rounded-lg bg-muted px-3 py-1.5 font-mono text-xs">
                          {group.title}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
      <Process />
    </>
  )
}