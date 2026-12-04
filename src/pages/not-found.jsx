import { CtaLink } from '@/components/cta-link'
import { PageHero } from '@/components/page-hero'
import { usePageMeta } from '@/lib/use-page-meta'

export default function NotFoundPage() {
  usePageMeta({ title: 'Page not found' })

  return (
    <PageHero
      label="404"
      title="This page could not be found"
      lede="The page you are looking for does not exist or has moved."
    >
      <CtaLink href="/" variant="light">
        Back to home
      </CtaLink>
      <CtaLink href="/services" variant="ghost">
        Explore our services
      </CtaLink>
    </PageHero>
  )
}
