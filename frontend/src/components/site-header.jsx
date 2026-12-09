import { ChevronDown, Home, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Logo } from '@/components/logo'
import { ServiceIcon } from '@/components/service-icon'
import { navLinks, services } from '@/lib/site'
import { cn } from '@/lib/utils'

const headerLinks = navLinks.filter((link) => link.href !== '/contact' && link.href !== '/')
const mobileCompanyLinks = navLinks.filter((link) => link.href !== '/')

export function SiteHeader() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [mega, setMega] = useState(false)
  const [mobile, setMobile] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setMega(false)
        setMobile(false)
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  const close = () => {
    setMega(false)
    setMobile(false)
  }

  const solid = scrolled || mega || mobile

  const isActive = (href) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  const linkClass = (href) =>
    cn(
      'rounded-lg px-4 py-2 text-base whitespace-nowrap transition-colors duration-300',
      solid ? 'hover:bg-foreground/5' : 'hover:bg-background/15',
      isActive(href) ? 'opacity-100' : 'opacity-70 hover:opacity-100',
    )

  return (
    <header
      onMouseLeave={() => setMega(false)}
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-500',
        solid ? 'bg-background/85 text-foreground backdrop-blur-xl' : 'text-background',
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-6 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Link
          to="/"
          onClick={close}
          aria-label="Sofsure home"
          className="inline-flex shrink-0 items-center justify-self-start self-center rounded-lg"
        >
          <Logo variant={solid ? 'light' : 'dark'} className="origin-left scale-110 md:scale-125" />
        </Link>

        <nav aria-label="Primary" className="hidden items-center justify-self-center lg:flex">
          <Link to="/" onClick={close} className={cn(linkClass('/'), 'inline-flex items-center gap-1.5')}>
            <Home className="size-4 shrink-0" aria-hidden="true" />
            <span>Home</span>
          </Link>
          <Link to="/about" onClick={close} className={linkClass('/about')}>
            About
          </Link>
          <div
            onMouseEnter={() => setMega(true)}
            className="inline-flex items-center"
          >
            <Link
              to="/services"
              onClick={close}
              className={cn(linkClass('/services'), 'pr-1.5')}
            >
              Services
            </Link>
            <button
              type="button"
              aria-expanded={mega}
              aria-controls="services-menu"
              aria-label="Toggle services menu"
              onClick={() => setMega((open) => !open)}
              className={cn(
                'rounded-lg py-2 pr-2.5 pl-1 transition-colors duration-300',
                solid ? 'hover:bg-foreground/5' : 'hover:bg-background/15',
                isActive('/services') ? 'opacity-100' : 'opacity-70 hover:opacity-100',
              )}
            >
              <ChevronDown className={cn('size-4 transition-transform duration-300', mega && 'rotate-180')} />
            </button>
          </div>
          {headerLinks.slice(1).map((link) => (
            <Link key={link.href} to={link.href} onClick={close} className={linkClass(link.href)}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center justify-self-end gap-2">
          <Link
            to="/contact"
            onClick={close}
            className={cn(
              'hidden h-10 items-center whitespace-nowrap rounded-lg px-4 text-sm font-medium transition-colors duration-300 sm:inline-flex',
              solid
                ? 'bg-foreground text-background hover:bg-foreground/85'
                : 'bg-card text-foreground hover:bg-card/85',
            )}
          >
            Let&apos;s talk
          </Link>
          <button
            type="button"
            aria-expanded={mobile}
            aria-controls="mobile-menu"
            aria-label={mobile ? 'Close menu' : 'Open menu'}
            onClick={() => setMobile((open) => !open)}
            className="inline-flex size-10 items-center justify-center rounded-lg lg:hidden"
          >
            {mobile ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        id="services-menu"
        className={cn(
          'absolute inset-x-0 top-16 max-h-[calc(100svh-4rem)] overflow-y-auto border-y bg-background/95 text-foreground backdrop-blur-xl',
          mega ? 'hidden lg:block' : 'hidden',
        )}
      >
        <div key={String(mega)} className="mx-auto grid w-full max-w-6xl grid-cols-4 gap-3 px-6 py-6">
          {services.map((service, index) => (
            <Link
              key={service.slug}
              to={`/services/${service.slug}`}
              onClick={close}
              style={{ animationDelay: `${index * 45}ms` }}
              className="group animate-swap-in flex flex-col gap-2.5 rounded-xl border bg-card p-4 transition-shadow duration-300 hover:shadow-lg"
            >
              <div className="flex items-center gap-3">
                <ServiceIcon slug={service.slug} tone={service.tone} />
                <span className="text-base font-medium">{service.name}</span>
              </div>
              <span className="text-xs leading-relaxed text-muted-foreground">{service.summary}</span>
              <ul className="mt-auto flex flex-wrap gap-1 pt-1.5">
                {service.groups.map((group) => (
                  <li
                    key={group.title}
                    className="rounded-md bg-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                  >
                    {group.title}
                  </li>
                ))}
              </ul>
            </Link>
          ))}
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!mobile}
        className="max-h-[calc(100svh-4rem)] overflow-y-auto border-t bg-background/95 text-foreground backdrop-blur-xl lg:hidden"
      >
        <nav aria-label="Mobile" className="flex flex-col gap-1 px-6 py-6">
          <p className="px-2 pb-1 font-mono text-xs uppercase tracking-widest text-muted-foreground">Services</p>
          <Link
            to="/services"
            onClick={close}
            className="flex items-center gap-3 rounded-lg px-2 py-3 text-xl font-medium hover:bg-muted"
          >
            All Services
          </Link>
          {services.map((service) => (
            <Link
              key={service.slug}
              to={`/services/${service.slug}`}
              onClick={close}
              className="flex items-center gap-3 rounded-lg px-2 py-3 text-xl hover:bg-muted"
            >
              <ServiceIcon slug={service.slug} tone={service.tone} />
              {service.name}
            </Link>
          ))}
          <p className="px-2 pb-1 pt-5 font-mono text-xs uppercase tracking-widest text-muted-foreground">Company</p>
          <Link
            to="/"
            onClick={close}
            className="flex items-center gap-3 rounded-lg px-2 py-3 text-xl hover:bg-muted"
          >
            <Home className="size-5 shrink-0" aria-hidden="true" />
            <span>Home</span>
          </Link>
          {mobileCompanyLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              onClick={close}
              className="rounded-lg px-2 py-3 text-xl hover:bg-muted"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}