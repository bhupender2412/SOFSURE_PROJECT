
import { ArrowRight, ArrowUpRight, Check, CheckCircle2, Clock, MapPin, Search, Upload, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { CtaLink } from '@/components/cta-link'
import { PageHero, SectionHeading } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { principles } from '@/lib/site'
import { usePageMeta } from '@/lib/use-page-meta'

const metadata = {
  title: 'Careers',
  description: 'Work on AI models, enterprise platforms, and connected digital solutions.',
}

const initialForm = {
  full_name: '',
  email: '',
  phone: '',
  portfolio_url: '',
  introduction: '',
  consent: false,
  resume: null,
}

function normalizeRole(role) {
  const requirements = Array.isArray(role.requirements)
    ? role.requirements
    : typeof role.requirements === 'string' && role.requirements.trim()
      ? role.requirements.split(/\r?\n/).map((item) => item.trim()).filter(Boolean)
      : []

  return {
    id: role.id,
    title: role.title || 'Untitled position',
    status: role.employment_type || 'Open role',
    employment_type: role.employment_type || 'Not specified',
    work_mode: role.work_mode || 'Not specified',
    location: role.location || 'Not specified',
    department: role.department || 'General',
    overview: role.description || '',
    requirements,
  }
}

function getApiError(data, fallback) {
  if (Array.isArray(data?.detail)) {
    return data.detail
      .map((item) => item.msg || item.message || 'Invalid form data')
      .join(', ')
  }

  return data?.detail || data?.message || fallback
}

function RoleModal({ role, apiBase, companySlug, companyName, onClose }) {
  const closeBtnRef = useRef(null)
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!role) return

    setForm(initialForm)
    setSubmitted(false)
    setSubmitting(false)
    setError('')

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtnRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [role, onClose])

  if (!role) return null

  const handleChange = (field) => (event) => {
    const value = field === 'consent'
      ? event.target.checked
      : event.target.value

    setForm((previous) => ({ ...previous, [field]: value }))
  }

  const handleFile = (event) => {
    const file = event.target.files?.[0] ?? null

    if (!file) {
      setForm((previous) => ({ ...previous, resume: null }))
      return
    }

    const isPdf =
      file.type === 'application/pdf' ||
      file.name.toLowerCase().endsWith('.pdf')

    const maxBytes = 5 * 1024 * 1024

    if (!isPdf) {
      setError('Please upload your resume as a PDF file.')
      event.target.value = ''
      return
    }

    if (file.size > maxBytes) {
      setError('Resume file must be 5 MB or smaller.')
      event.target.value = ''
      return
    }

    setError('')
    setForm((previous) => ({ ...previous, resume: file }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const trimmedName = form.full_name.trim()
    const trimmedEmail = form.email.trim()
    const trimmedPhone = form.phone.trim()

    if (trimmedName.length < 2) {
      setError('Please enter your full name.')
      return
    }

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.')
      return
    }

    if (!/^\d{5,10}$/.test(trimmedPhone)) {
      setError('Please enter a phone number using 5 to 10 digits, without the country code.')
      return
    }

    if (!form.resume) {
      setError('Please attach your resume as a PDF.')
      return
    }

    if (!form.consent) {
      setError(`Please confirm consent so ${companyName} can review your application.`)
      return
    }

    setSubmitting(true)
    setError('')

    try {
      const payload = new FormData()

      payload.append('full_name', trimmedName)
      payload.append('email', trimmedEmail)
      payload.append('phone', trimmedPhone)

      if (form.portfolio_url.trim()) {
        payload.append('portfolio_url', form.portfolio_url.trim())
      }

      if (form.introduction.trim()) {
        payload.append('introduction', form.introduction.trim())
      }

      payload.append('resume', form.resume)

      const response = await fetch(
        `${apiBase}/public/${companySlug}/jobs/${role.id}/apply`,
        {
          method: 'POST',
          body: payload,
        },
      )

      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(
          getApiError(data, 'Failed to submit application. Please try again.'),
        )
      }

      setSubmitted(true)
    } catch (submitError) {
      setError(
        submitError.message || 'Something went wrong while submitting.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="role-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-ink/45 backdrop-blur-md transition-opacity"
      />

      <div className="relative z-10 flex max-h-[90svh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b px-6 py-5 sm:px-8">
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              {role.status}
            </span>

            <h2
              id="role-modal-title"
              className="text-2xl font-medium tracking-tight sm:text-3xl"
            >
              {role.title}
            </h2>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close role details"
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border bg-muted/60 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-6 sm:px-8">
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="flex items-start gap-3 rounded-xl border bg-muted/50 p-4">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-foreground/80" aria-hidden="true" />
              <div className="flex flex-col gap-0.5">
                <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                  Employment type
                </span>
                <span className="text-sm font-medium leading-snug">
                  {role.employment_type}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl border bg-muted/50 p-4">
              <Clock className="mt-0.5 size-4 shrink-0 text-foreground/80" aria-hidden="true" />
              <div className="flex flex-col gap-0.5">
                <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                  Work mode
                </span>
                <span className="text-sm font-medium leading-snug">
                  {role.work_mode}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl border bg-muted/50 p-4">
              <MapPin className="mt-0.5 size-4 shrink-0 text-foreground/80" aria-hidden="true" />
              <div className="flex flex-col gap-0.5">
                <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                  Location
                </span>
                <span className="text-sm font-medium leading-snug">
                  {role.location}
                </span>
              </div>
            </div>
          </div>

          {role.overview && (
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {role.overview}
            </p>
          )}

          {role.requirements.length > 0 && (
            <div className="mt-6">
              <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                Requirements
              </h3>

              <ul className="mt-3 flex flex-col gap-2.5">
                {role.requirements.map((item, index) => (
                  <li
                    key={`${index}-${item}`}
                    className="flex items-start gap-3 text-sm leading-relaxed"
                  >
                    <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full border bg-muted">
                      <Check className="size-3" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-7 border-t pt-6">
            {submitted ? (
              <div className="flex flex-col items-start gap-3 rounded-2xl border bg-muted/50 p-5">
                <div className="inline-flex items-center gap-2 text-base font-medium">
                  <CheckCircle2 className="size-5 text-emerald-600" aria-hidden="true" />
                  <span>Application received for {role.title}</span>
                </div>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  Thank you, {form.full_name}. Our team will review your profile
                  and reach out at{' '}
                  <span className="font-medium text-foreground">
                    {form.email}
                  </span>.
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
              <form
                onSubmit={handleSubmit}
                noValidate
                className="flex flex-col gap-4"
              >
                <div className="flex flex-col gap-0.5">
                  <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    Apply for this role
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Fill in your details and attach your resume as a PDF.
                  </p>
                </div>

                {error && (
                  <p
                    role="alert"
                    className="rounded-lg border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-sm text-red-600"
                  >
                    {error}
                  </p>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-1.5 text-sm">
                    <span className="font-medium">Full name *</span>
                    <input
                      type="text"
                      name="full_name"
                      required
                      value={form.full_name}
                      onChange={handleChange('full_name')}
                      placeholder="Your name"
                      className="h-10 rounded-lg border bg-background px-3.5 text-sm outline-none transition-colors focus:border-foreground"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5 text-sm">
                    <span className="font-medium">Email *</span>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange('email')}
                      placeholder="you@example.com"
                      className="h-10 rounded-lg border bg-background px-3.5 text-sm outline-none transition-colors focus:border-foreground"
                    />
                  </label>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-1.5 text-sm">
                    <span className="font-medium">Phone number *</span>
                    <input
                      type="tel"
                      name="phone"
                      required
                      maxLength={10}
                      inputMode="numeric"
                      value={form.phone}
                      onChange={(event) => {
                        const digitsOnly = event.target.value
                          .replace(/\D/g, '')
                          .slice(0, 10)

                        setForm((previous) => ({
                          ...previous,
                          phone: digitsOnly,
                        }))
                      }}
                      placeholder="9876543210"
                      className="h-10 rounded-lg border bg-background px-3.5 text-sm outline-none transition-colors focus:border-foreground"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5 text-sm">
                    <span className="flex items-baseline justify-between font-medium">
                      <span>LinkedIn / Portfolio</span>
                      <span className="text-xs font-normal text-muted-foreground">
                        (optional)
                      </span>
                    </span>
                    <input
                      type="url"
                      name="portfolio_url"
                      value={form.portfolio_url}
                      onChange={handleChange('portfolio_url')}
                      placeholder="https://"
                      className="h-10 rounded-lg border bg-background px-3.5 text-sm outline-none transition-colors focus:border-foreground"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1.5 text-sm">
                  <span className="font-medium">Short introduction</span>
                  <textarea
                    name="introduction"
                    rows={3}
                    value={form.introduction}
                    onChange={handleChange('introduction')}
                    placeholder="Why are you interested in this role?"
                    className="rounded-lg border bg-background p-3.5 text-sm outline-none transition-colors focus:border-foreground"
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-sm">
                  <span className="font-medium">Resume (PDF) *</span>
                  <div className="flex items-center gap-3 rounded-lg border bg-background px-3.5 py-2">
                    <Upload className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                    <input
                      type="file"
                      name="resume"
                      accept=".pdf,application/pdf"
                      required
                      onChange={handleFile}
                      className="w-full text-xs text-muted-foreground file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-muted file:px-3 file:py-1.5 file:font-mono file:text-xs file:font-medium file:text-foreground hover:file:bg-muted/80"
                    />
                  </div>
                  <span className="text-xs text-muted-foreground">
                    PDF only · Maximum 5 MB
                  </span>
                </label>

                <label className="flex items-start gap-2.5 text-xs leading-relaxed text-muted-foreground">
                  <input
                    type="checkbox"
                    checked={form.consent}
                    onChange={handleChange('consent')}
                    className="mt-0.5 size-4 accent-foreground"
                  />
                  <span>
                    I agree that {companyName} may review the information I
                    provide for this application.
                  </span>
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
                    {submitting ? 'Submitting...' : 'Submit application'}
                    {!submitting && (
                      <ArrowRight className="size-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}

export default function CareersPage({ companySlug, companyName }) {
  usePageMeta(metadata)

  const [roles, setRoles] = useState([])
  const [selectedRole, setSelectedRole] = useState(null)
  const [search, setSearch] = useState('')
  const [department, setDepartment] = useState('')
  const [workMode, setWorkMode] = useState('')
  const [loading, setLoading] = useState(true)
  const [apiError, setApiError] = useState('')

  const apiBase = (
    import.meta.env.VITE_API_URL || 'http://localhost:5000'
  ).replace(/\/$/, '')

  const configuredCompanySlug = (
    import.meta.env.VITE_COMPANY_SLUG || 'sofsure'
  ).trim().toLowerCase()

  const configuredCompanyName = (
    import.meta.env.VITE_COMPANY_NAME || 'Sofsure'
  ).trim()

  const activeCompanySlug = companySlug || configuredCompanySlug
  const activeCompanyName = companyName || configuredCompanyName

  useEffect(() => {
    const controller = new AbortController()

    async function fetchRoles() {
      setLoading(true)
      setApiError('')

      try {
        const params = new URLSearchParams()

        if (search.trim()) params.set('search', search.trim())
        if (department) params.set('department', department)
        if (workMode) params.set('work_mode', workMode)

        const queryString = params.toString()

        const url = `${apiBase}/public/${activeCompanySlug}/jobs/${
          queryString ? `?${queryString}` : ''
        }`

        const response = await fetch(url, {
          signal: controller.signal,
        })

        const data = await response.json().catch(() => ({}))

        if (!response.ok) {
          throw new Error(
            getApiError(data, 'Unable to load open positions.'),
          )
        }

        if (!Array.isArray(data.items)) {
          throw new Error('The jobs API returned an unexpected response.')
        }

        setRoles(data.items.map(normalizeRole))
      } catch (error) {
        if (error.name !== 'AbortError') {
          setApiError(
            error.message || 'Unable to load open positions.',
          )
          setRoles([])
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchRoles()

    return () => controller.abort()
  }, [apiBase, activeCompanySlug, search, department, workMode])

  const departments = useMemo(
    () =>
      Array.from(
        new Set(roles.map((role) => role.department).filter(Boolean)),
      ),
    [roles],
  )

  const workModes = useMemo(
    () =>
      Array.from(
        new Set(roles.map((role) => role.work_mode).filter(Boolean)),
      ),
    [roles],
  )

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

      <section className="mx-auto w-full max-w-6xl px-6 py-20 md:py-28">
        <Reveal>
          <SectionHeading
            label="Role areas"
            title="Open Positions"
            text="Select an open position to view its details and apply directly."
          />
        </Reveal>

        <div className="mt-8 grid gap-3 sm:grid-cols-[1fr_200px_180px]">
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search roles or skills..."
              className="h-11 w-full rounded-xl border bg-card pr-4 pl-10 text-sm outline-none transition-colors focus:border-foreground"
            />
          </div>

          <select
            value={department}
            onChange={(event) => setDepartment(event.target.value)}
            aria-label="Filter by team"
            className="h-11 rounded-xl border bg-card px-3.5 text-sm outline-none transition-colors focus:border-foreground"
          >
            <option value="">All teams</option>
            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>

          <select
            value={workMode}
            onChange={(event) => setWorkMode(event.target.value)}
            aria-label="Filter by mode"
            className="h-11 rounded-xl border bg-card px-3.5 text-sm outline-none transition-colors focus:border-foreground"
          >
            <option value="">All modes</option>
            {workModes.map((mode) => (
              <option key={mode} value={mode}>
                {mode}
              </option>
            ))}
          </select>
        </div>

        {loading ? (
          <p className="mt-8 text-sm text-muted-foreground" role="status">
            Loading open positions...
          </p>
        ) : apiError ? (
          <p
            className="mt-8 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-600"
            role="alert"
          >
            {apiError}
          </p>
        ) : roles.length === 0 ? (
          <p className="mt-8 rounded-xl border bg-card p-6 text-sm text-muted-foreground">
            No open positions match your search right now. Please check back later.
          </p>
        ) : (
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {roles.map((role, index) => (
              <li key={role.id ?? role.title}>
                <Reveal delay={(index % 3) * 90} className="h-full">
                  <button
                    type="button"
                    onClick={() => setSelectedRole(role)}
                    className="group flex h-full w-full cursor-pointer flex-col justify-between gap-6 rounded-2xl border bg-card p-6 text-left shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/25 hover:shadow-xl"
                  >
                    <div className="flex w-full items-center justify-between gap-3">
                      <span className="font-mono text-xs text-muted-foreground">
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border bg-muted px-3 py-1 font-mono text-xs font-normal text-foreground/85 transition-colors group-hover:bg-foreground group-hover:text-background">
                        View &amp; apply
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </span>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <h3 className="text-balance text-xl font-medium tracking-tight">
                        {role.title}
                      </h3>

                      <p className="font-mono text-xs text-muted-foreground">
                        {role.employment_type} · {role.work_mode}
                      </p>
                    </div>
                  </button>
                </Reveal>
              </li>
            ))}
          </ul>
        )}

        <Reveal delay={150} className="mt-14">
          <div className="flex flex-col justify-between gap-6 rounded-2xl border bg-card p-6 shadow-sm sm:flex-row sm:items-center md:p-8">
            <div className="flex max-w-xl flex-col gap-1.5">
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                Open applications
              </p>

              <p className="text-lg leading-relaxed text-muted-foreground">
                Don&apos;t see a listed opening yet? Share what you build and
                the problems you want to work on.
              </p>
            </div>

            <CtaLink href="/contact" className="w-fit shrink-0">
              Send an introduction
              <ArrowRight className="size-4" aria-hidden="true" />
            </CtaLink>
          </div>
        </Reveal>
      </section>

      <section className="bg-muted">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
          <Reveal>
            <SectionHeading
              label="How we work"
              title="The principles behind the work"
            />
          </Reveal>

          <ul className="border-t">
            {principles.map((principle, index) => (
              <li key={principle}>
                <Reveal
                  delay={120 + index * 110}
                  className="border-b py-5 text-base leading-relaxed md:text-lg"
                >
                  {principle}
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <RoleModal
        role={selectedRole}
        apiBase={apiBase}
        companySlug={activeCompanySlug}
        companyName={activeCompanyName}
        onClose={() => setSelectedRole(null)}
      />
    </>
  )
}
