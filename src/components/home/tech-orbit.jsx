import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { CtaLink } from '@/components/cta-link'
import { LogoMark } from '@/components/logo'
import { Reveal } from '@/components/reveal'

const technologies = [
  { name: 'Python', pill: '/pills/python-pill.svg' },
  { name: 'PyTorch', pill: '/pills/pytorch-pill.svg' },
  { name: 'React', pill: '/pills/react-pill.svg' },
  { name: 'TypeScript', pill: '/pills/typescript-pill.svg' },
  { name: 'PostgreSQL', pill: '/pills/postgresql-pill.svg' },
  { name: 'FastAPI', pill: '/pills/fastapi-pill.svg' },
  { name: 'Node.js', pill: '/pills/nodejs-pill.svg' },
  { name: 'MongoDB', pill: '/pills/mongodb-pill.svg' },
  { name: 'Scikit-learn', pill: '/pills/scikit-learn-pill.svg' },
  { name: 'Webhooks', pill: '/pills/webhooks-pill.svg' },
  { name: 'Embeddings', pill: '/pills/embeddings-pill.svg' },
  { name: 'RAG', pill: '/pills/rag-pill.svg' },
  { name: 'REST APIs', pill: '/pills/rest-apis-pill.svg' },
  { name: 'WebSockets', pill: '/pills/websockets-pill.svg' },
  { name: 'ETL pipelines', pill: '/pills/etl-pipelines-pill.svg' },
  { name: 'Cloud', pill: '/pills/cloud-pill.svg' },
]

const nodes = technologies.map((tech, index) => {
  const inner = index < 6
  const angle = inner ? (index / 6) * Math.PI * 2 + 0.5 : ((index - 6) / 10) * Math.PI * 2 + 0.15
  const radius = inner ? 19 : 39
  return {
    ...tech,
    x: Number((50 + Math.cos(angle) * radius).toFixed(2)),
    y: Number((50 + Math.sin(angle) * radius * 0.86).toFixed(2)),
    delay: -(index % 5) * 1.3,
  }
})

const rays = Array.from({ length: 48 }, (_, index) => {
  const angle = (index / 48) * Math.PI * 2
  return {
    x: Number((50 + Math.cos(angle) * 80).toFixed(2)),
    y: Number((50 + Math.sin(angle) * 80).toFixed(2)),
  }
})

function TechPillContent({ name, pill }) {
  const [failed, setFailed] = useState(false)

  if (pill && !failed) {
    return (
      <img
        src={pill}
        alt={name}
        onError={() => setFailed(true)}
        className="h-9 w-auto object-contain select-none"
      />
    )
  }

  return (
    <span className="inline-flex items-center rounded-xl bg-card px-3.5 py-2 font-mono text-sm shadow-lg">
      {name}
    </span>
  )
}

export function TechOrbit() {
  return (
    <section className="relative isolate overflow-hidden bg-sand py-24 md:py-32">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-2/3 -z-10 size-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-background/70 blur-3xl"
      />
      <Reveal className="mx-auto flex w-full max-w-3xl flex-col items-center gap-5 px-6 text-center">
        <h2 className="text-balance text-4xl font-normal tracking-tight md:text-6xl">
          Engineered across the full stack
        </h2>
        <p className="text-pretty text-lg leading-relaxed text-foreground/80 md:text-xl">
          AI models, autonomous agents, data, backend, frontend, cloud, and integrations, selected to fit each project.
        </p>
      </Reveal>

      <div className="relative mx-auto mt-6 hidden h-[36rem] w-full max-w-6xl md:block">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 size-full text-foreground"
          aria-hidden="true"
        >
          {rays.map((ray, index) => (
            <line
              key={index}
              x1="50"
              y1="50"
              x2={ray.x}
              y2={ray.y}
              stroke="currentColor"
              strokeOpacity="0.07"
              vectorEffect="non-scaling-stroke"
            />
          ))}
          {nodes.map((node) => (
            <line
              key={node.name}
              x1="50"
              y1="50"
              x2={node.x}
              y2={node.y}
              stroke="currentColor"
              strokeOpacity="0.22"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>

        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <span className="animate-pulse-ring absolute inset-0 rounded-full bg-card" aria-hidden="true" />
          <span className="relative flex size-24 items-center justify-center rounded-full bg-card p-3 shadow-2xl">
            <LogoMark variant="light" className="h-auto w-full" />
          </span>
        </div>

        <ul>
          {nodes.map((node) => (
            <li
              key={node.name}
              style={{ left: `${node.x}%`, top: `${node.y}%`, animationDelay: `${node.delay}s` }}
              className="animate-float absolute -translate-x-1/2 -translate-y-1/2"
            >
              <TechPillContent name={node.name} pill={node.pill} />
            </li>
          ))}
        </ul>
      </div>

      <ul className="mx-auto mt-10 flex max-w-xl flex-wrap justify-center gap-2.5 px-6 md:hidden">
        {technologies.map((tech) => (
          <li key={tech.name}>
            <TechPillContent name={tech.name} pill={tech.pill} />
          </li>
        ))}
      </ul>

      <div className="mt-10 flex flex-col items-center gap-4 px-6 md:mt-0">
        <p className="font-mono text-xs uppercase tracking-widest text-foreground/70">
          Proposed stack, confirmed per engagement
        </p>
        <CtaLink href="/technology">
          Our engineering approach
          <ArrowRight className="size-4" aria-hidden="true" />
        </CtaLink>
      </div>
    </section>
  )
}