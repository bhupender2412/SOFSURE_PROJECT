import { getService } from '@/lib/site'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT
const DELIVERY_ERROR = 'We could not send your inquiry. Please try again in a moment.'

function field(formData, key, max) {
  const value = formData.get(key)
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

async function deliver(inquiry) {
  if (!ENDPOINT) {
    if (import.meta.env.DEV) {
      console.log('[inquiry]', {
        receivedAt: inquiry.receivedAt,
        service: inquiry.service,
        subcategory: inquiry.subcategory,
        organization: inquiry.organization,
        timeline: inquiry.timeline,
      })
    }
    return
  }

  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(inquiry),
    signal: AbortSignal.timeout(15000),
  })
  if (!response.ok) throw new Error(`Inquiry endpoint responded with ${response.status}`)
}

export async function submitInquiry(_previous, formData) {
  const values = {
    name: field(formData, 'name', 120),
    email: field(formData, 'email', 200),
    organization: field(formData, 'organization', 160),
    service: field(formData, 'service', 40),
    subcategory: field(formData, 'subcategory', 80),
    summary: field(formData, 'summary', 3000),
    timeline: field(formData, 'timeline', 60),
  }

  if (field(formData, 'website', 200)) {
    return { status: 'success', errors: {}, values: {} }
  }

  const errors = {}
  if (values.name.length < 2) errors.name = 'Enter your name.'
  if (!EMAIL.test(values.email)) errors.email = 'Enter a valid work email address.'
  if (values.organization.length < 2) errors.organization = 'Enter your company or organization.'
  const service = getService(values.service)
  if (!service) errors.service = 'Choose the service you are interested in.'
  if (values.summary.length < 20) errors.summary = 'Describe the project in at least 20 characters.'
  if (formData.get('consent') !== 'on') errors.consent = 'Please agree to the privacy notice to continue.'

  if (Object.keys(errors).length > 0) {
    return { status: 'error', errors, values }
  }

  const subcategory = service?.groups.some((group) => group.title === values.subcategory) ? values.subcategory : ''

  try {
    await deliver({ ...values, subcategory, receivedAt: new Date().toISOString() })
  } catch (error) {
    console.error('[inquiry]', error)
    return { status: 'error', errors: {}, values, message: DELIVERY_ERROR }
  }

  return { status: 'success', errors: {}, values: { name: values.name, service: service?.name ?? '' } }
}
