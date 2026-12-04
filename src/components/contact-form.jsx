import { ArrowRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { startTransition, useActionState, useEffect, useRef, useState } from 'react'
import { submitInquiry } from '@/lib/contact'
import { services } from '@/lib/site'
import { cn } from '@/lib/utils'

const initial = { status: 'idle', errors: {}, values: {} }
const control =
  'h-12 w-full rounded-xl border border-input bg-card px-4 text-base transition-colors duration-200 placeholder:text-muted-foreground/70 hover:border-foreground/40 aria-invalid:border-destructive'

function Field({ id, label, error, optional, children }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="flex items-baseline justify-between text-sm font-medium">
        {label}
        {optional && <span className="font-mono text-xs font-normal text-muted-foreground">Optional</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

export function ContactForm({ defaultService }) {
  const [state, action, pending] = useActionState(submitInquiry, initial)
  const [serviceSlug, setServiceSlug] = useState(state.values.service ?? defaultService)
  const service = services.find((item) => item.slug === serviceSlug)
  const { errors, values } = state
  const successRef = useRef(null)

  useEffect(() => {
    if (state.status === 'success') successRef.current?.scrollIntoView({ block: 'center' })
  }, [state.status])
  // Submitting through onSubmit instead of `action` keeps what was typed: React resets a form after an
  // action runs, which would clear the controlled service select whenever validation fails.
  const handleSubmit = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    startTransition(() => action(formData))
  }
  const invalid = (key) => (errors[key] ? { 'aria-invalid': true, 'aria-describedby': `${key}-error` } : {})

  if (state.status === 'success') {
    return (
      <div
        ref={successRef}
        role="status"
        className="animate-swap-in flex flex-col items-start gap-5 rounded-2xl border bg-card p-8"
      >
        <span className="inline-flex size-12 items-center justify-center rounded-full bg-green text-background">
          <Check className="size-6" aria-hidden="true" />
        </span>
        <h2 className="text-3xl font-medium tracking-tight">
          Thank you{values.name ? `, ${values.name}` : ''}. Your inquiry is in.
        </h2>
        <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
          We have your details{values.service ? ` about ${values.service}` : ''} and will reply to the email address you
          provided.
        </p>
        <Link to="/services" className="inline-flex items-center gap-1.5 font-medium hover:underline">
          Keep exploring our services
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5 rounded-2xl border bg-card p-6 md:p-8">
      {state.status === 'error' && (
        <p role="alert" className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {state.message ?? 'Please check the highlighted fields and try again.'}
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Name" error={errors.name}>
          <input
            id="name"
            name="name"
            autoComplete="name"
            required
            defaultValue={values.name}
            className={control}
            {...invalid('name')}
          />
        </Field>
        <Field id="email" label="Work email" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            defaultValue={values.email}
            className={control}
            {...invalid('email')}
          />
        </Field>
      </div>

      <Field id="organization" label="Company or organization" error={errors.organization}>
        <input
          id="organization"
          name="organization"
          autoComplete="organization"
          required
          defaultValue={values.organization}
          className={control}
          {...invalid('organization')}
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="service" label="Service of interest" error={errors.service}>
          <select
            id="service"
            name="service"
            required
            value={serviceSlug}
            onChange={(event) => setServiceSlug(event.target.value)}
            className={control}
            {...invalid('service')}
          >
            <option value="">Select a service</option>
            {services.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
        </Field>
        <Field id="subcategory" label="Area" optional>
          <select
            key={serviceSlug}
            id="subcategory"
            name="subcategory"
            disabled={!service}
            defaultValue={values.subcategory ?? ''}
            className={cn(control, 'disabled:opacity-50')}
          >
            <option value="">{service ? 'Any area' : 'Select a service first'}</option>
            {service?.groups.map((group) => (
              <option key={group.title} value={group.title}>
                {group.title}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field id="summary" label="Project summary and expected outcome" error={errors.summary}>
        <textarea
          id="summary"
          name="summary"
          rows={5}
          required
          defaultValue={values.summary}
          placeholder="What are you trying to solve, and what would a good outcome look like?"
          className={cn(control, 'h-auto py-3 leading-relaxed')}
          {...invalid('summary')}
        />
      </Field>

      <Field id="timeline" label="Timeline" optional>
        <select id="timeline" name="timeline" defaultValue={values.timeline ?? ''} className={control}>
          <option value="">Not sure yet</option>
          <option>Within 3 months</option>
          <option>3 to 6 months</option>
          <option>6 months or more</option>
        </select>
      </Field>

      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-2">
        <label className="flex items-start gap-3 leading-relaxed">
          <input
            type="checkbox"
            name="consent"
            required
            className="mt-1 size-4 accent-foreground"
            {...invalid('consent')}
          />
          <span>
            I agree that Sofsure may use these details to respond to my inquiry, as described in the{' '}
            <Link to="/privacy" className="underline">
              privacy policy
            </Link>
            .
          </span>
        </label>
        {errors.consent && (
          <p id="consent-error" className="text-sm text-destructive">
            {errors.consent}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-foreground px-6 text-base font-medium text-background transition-colors duration-300 hover:bg-foreground/85 disabled:opacity-60"
      >
        {pending ? 'Sending…' : 'Send inquiry'}
        <ArrowRight className="size-4" aria-hidden="true" />
      </button>
    </form>
  )
}
