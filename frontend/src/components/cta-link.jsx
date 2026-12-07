import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

const variants = {
  light: 'bg-card text-foreground hover:bg-card/85',
  dark: 'bg-foreground text-background hover:bg-foreground/85',
  ghost: 'border border-background/40 text-background hover:bg-background/10',
  outline: 'border border-input text-foreground hover:bg-muted',
}

export function CtaLink({ href, variant = 'dark', className, children }) {
  return (
    <Link
      to={href}
      className={cn(
        'inline-flex h-12 items-center justify-center gap-2 rounded-xl px-6 text-base font-medium transition-colors duration-300',
        variants[variant],
        className,
      )}
    >
      {children}
    </Link>
  )
}
