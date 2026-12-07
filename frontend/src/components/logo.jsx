import { cn } from '@/lib/utils'

const SOURCES = {
  dark: '/sofsure-white-logo.PNG',
  light: '/sofsure-black-logo.PNG',
}

export function LogoMark({ variant = 'light', className }) {
  return (
    <img
      src={SOURCES[variant] ?? SOURCES.light}
      alt=""
      aria-hidden="true"
      className={cn('h-6 w-auto shrink-0 object-contain object-left', className)}
    />
  )
}

export function Logo({ variant = 'light', className, imgClassName }) {
  return (
    <span className={cn('inline-flex items-center select-none', className)}>
      <img
        src={SOURCES[variant] ?? SOURCES.light}
        alt="sofsure"
        className={cn('h-11 w-auto object-contain', imgClassName)}
      />
    </span>
  )
}