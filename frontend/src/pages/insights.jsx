import { ArrowRight, ArrowUpRight, BookOpen, Check, CheckCircle2, Clock, Lightbulb, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { ServiceIcon } from '@/components/service-icon'
import { getService, insightDetails, insightTopics, services, toneText } from '@/lib/site'
import { cn } from '@/lib/utils'
import { usePageMeta } from '@/lib/use-page-meta'

const metadata = {
  title: 'Insights',
  description: 'Technical explainers and practical guides on AI models, agentic workflows, and enterprise systems.',
}

function TopicModal({ topic, onClose }) {
  const closeBtnRef = useRef(null)

  useEffect(() => {
    if (!topic) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtnRef.current?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [topic, onClose])

  if (!topic) return null

  const service = getService(topic.service)
  const details = insightDetails[topic.title] ?? {
    readTime: '5 min outline',
    summary: 'Practical notes and architectural considerations currently being prepared by the Sofsure team.',
    takeaways: [
      'Problem framing grounded in real operational workflows.',
      'System boundaries, reliability guardrails, and measurable outcomes.',
    ],
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="insight-topic-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-ink/45 backdrop-blur-md transition-opacity"
      />

      <div className="relative z-10 flex max-h-[88svh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b px-6 py-5 sm:px-8">
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2.5">
              {service && <ServiceIcon slug={service.slug} tone={service.tone} />}
              <span className="rounded-full border bg-muted px-3 py-0.5 font-mono text-xs text-muted-foreground">
                In preparation
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground">
                <Clock className="size-3.5" aria-hidden="true" />
                {details.readTime}
              </span>
            </div>
            <h2 id="insight-topic-title" className="text-xl font-medium tracking-tight sm:text-2xl">
              {topic.title}
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close topic preview"
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border bg-muted/60 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-6 sm:px-8">
          <p className="text-sm leading-relaxed text-foreground/90 sm:text-base">{details.summary}</p>

          <div className="mt-6">
            <h3 className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-muted-foreground">
              <BookOpen className="size-3.5" aria-hidden="true" />
              Planned focus areas
            </h3>
            <ul className="mt-3 flex flex-col gap-2.5">
              {details.takeaways.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm leading-relaxed">
                  <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full border bg-muted">
                    <Check className="size-3" aria-hidden="true" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t pt-5">
            {service ? (
              <Link
                to={`/services/${service.slug}`}
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-lg border bg-muted/70 px-3.5 py-2 font-mono text-xs text-foreground transition-colors hover:bg-foreground hover:text-background"
              >
                Explore {service.name}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            ) : (
              <span />
            )}

            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-9 items-center rounded-lg bg-foreground px-4 text-sm font-medium text-background transition-colors hover:bg-foreground/85"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}

const initialSuggestion = {
  topic: '',
  service: services[0]?.slug ?? 'ai-model',
  email: '',
  context: '',
}

function SuggestTopicModal({ open, onClose }) {
  const closeBtnRef = useRef(null)
  const [form, setForm] = useState(initialSuggestion)
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!open) return
    setForm(initialSuggestion)
    setSubmitted(false)
    setSubmitting(false)
    setError('')

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtnRef.current?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    setError('')

    try {
      const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000'
      const response = await fetch(`${apiBase}/api/insights/suggest`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      if (!response.ok) {
        const data = await response.json().catch(() => ({}))
        throw new Error(data.message || 'Could not submit topic suggestion.')
      }

      setSubmitted(true)
    } catch (err) {
      setError(err.message || 'Something went wrong while submitting.')
    } finally {
      setSubmitting(false)
    }
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="suggest-topic-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-ink/45 backdrop-blur-md transition-opacity"
      />

      <div className="relative z-10 flex max-h-[88svh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b px-6 py-5 sm:px-8">
          <div className="flex flex-col gap-1">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-muted-foreground">
              <Lightbulb className="size-3.5" aria-hidden="true" />
              Editorial request
            </span>
            <h2 id="suggest-topic-title" className="text-2xl font-medium tracking-tight">
              Suggest a topic
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close topic suggestion dialog"
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border bg-muted/60 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-6 sm:px-8">
          {submitted ? (
            <div className="flex flex-col items-start gap-3 rounded-2xl border bg-muted/50 p-5">
              <div className="inline-flex items-center gap-2 text-base font-medium">
                <CheckCircle2 className="size-5 text-emerald-600" aria-hidden="true" />
                <span>Topic suggestion noted</span>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Thanks for sharing <span className="font-medium text-foreground">&ldquo;{form.topic}&rdquo;</span>.
                Our engineering and editorial team reviews incoming topic ideas as guides are planned.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-1 inline-flex h-10 items-center rounded-lg bg-foreground px-4 text-sm font-medium text-background transition-colors hover:bg-foreground/85"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {error && (
                <p role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-sm text-red-600">
                  {error}
                </p>
              )}

              <label className="flex flex-col gap-1.5 text-sm">
                <span className="font-medium">Topic or question *</span>
                <input
                  type="text"
                  required
                  value={form.topic}
                  onChange={handleChange('topic')}
                  placeholder="e.g., Structuring human-in-the-loop approvals for multi-agent ops"
                  className="h-10 rounded-lg border bg-background px-3.5 text-sm outline-none transition-colors focus:border-foreground"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-sm">
                <span className="font-medium">Related service area</span>
                <select
                  value={form.service}
                  onChange={handleChange('service')}
                  className="h-10 rounded-lg border bg-background px-3 text-sm outline-none transition-colors focus:border-foreground"
                >
                  {services.map((service) => (
                    <option key={service.slug} value={service.slug}>
                      {service.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5 text-sm">
                <span className="font-medium">Email (optional)</span>
                <input
                  type="email"
                  value={form.email}
                  onChange={handleChange('email')}
                  placeholder="you@company.com"
                  className="h-10 rounded-lg border bg-background px-3.5 text-sm outline-none transition-colors focus:border-foreground"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-sm">
                <span className="font-medium">What problem are you working on?</span>
                <textarea
                  rows={3}
                  value={form.context}
                  onChange={handleChange('context')}
                  placeholder="Share context, workflows, or specific questions you want addressed..."
                  className="rounded-lg border bg-background p-3.5 text-sm outline-none transition-colors focus:border-foreground"
                />
              </label>

              <div className="flex items-center justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  disabled={submitting}
                  className="inline-flex h-10 items-center rounded-lg border px-4 text-sm font-medium transition-colors hover:bg-muted disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-foreground/85 disabled:opacity-50"
                >
                  {submitting ? 'Sending...' : 'Send suggestion'}
                  {!submitting && <ArrowRight className="size-4" aria-hidden="true" />}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>,
    document.body,
  )
}

export default function InsightsPage() {
  usePageMeta(metadata)
  const [selectedTopic, setSelectedTopic] = useState(null)
  const [suggestOpen, setSuggestOpen] = useState(false)

  return (
    <>
      <PageHero
        label="Insights"
        title="Useful writing on the systems we build"
        lede="Technical explainers and practical guides across our eight services. These pieces are in preparation and will be published here."
      />

      <section className="mx-auto w-full max-w-6xl px-6 py-20 md:py-28">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {insightTopics.map((topic, index) => {
            const service = getService(topic.service)
            return (
              <li key={topic.title}>
                <Reveal delay={(index % 3) * 80} className="h-full">
                  <button
                    type="button"
                    onClick={() => setSelectedTopic(topic)}
                    className="group flex h-full w-full cursor-pointer flex-col justify-between gap-6 rounded-2xl border bg-card p-6 text-left shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/25 hover:shadow-xl"
                  >
                    <div className="flex w-full items-center justify-between gap-3">
                      {service && <ServiceIcon slug={service.slug} tone={service.tone} />}
                      <span className="whitespace-nowrap rounded-full border bg-muted px-3 py-1 font-mono text-xs text-muted-foreground">
                        In preparation
                      </span>
                    </div>

                    <h2 className="flex items-start justify-between gap-3 text-balance text-xl font-medium tracking-tight">
                      <span>{topic.title}</span>
                      <ArrowUpRight
                        className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                        aria-hidden="true"
                      />
                    </h2>

                    {service && (
                      <span
                        className={cn(
                          'font-mono text-xs uppercase tracking-widest',
                          toneText[service.tone] ?? 'text-muted-foreground',
                        )}
                      >
                        {service.name}
                      </span>
                    )}
                  </button>
                </Reveal>
              </li>
            )
          })}
        </ul>

        <Reveal delay={140} className="mt-14">
          <div className="flex flex-col justify-between gap-6 rounded-2xl border bg-card p-6 shadow-sm sm:flex-row sm:items-center md:p-8">
            <div className="flex max-w-xl flex-col gap-1.5">
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Editorial request</p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Have a question you would like us to write about? Tell us what you are working on.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSuggestOpen(true)}
              className="inline-flex h-11 w-fit shrink-0 cursor-pointer items-center gap-2 rounded-lg bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-foreground/85"
            >
              Suggest a topic
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </Reveal>
      </section>

      <TopicModal topic={selectedTopic} onClose={() => setSelectedTopic(null)} />
      <SuggestTopicModal open={suggestOpen} onClose={() => setSuggestOpen(false)} />
    </>
  )
}