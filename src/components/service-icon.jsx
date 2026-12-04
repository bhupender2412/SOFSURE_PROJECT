import { BrainCircuit, GraduationCap, Landmark, Truck } from 'lucide-react'
import { toneBg } from '@/lib/site'
import { cn } from '@/lib/utils'

const lucideIcons = {
  edtech: GraduationCap,
  governance: Landmark,
  'ai-model': BrainCircuit,
  logistics: Truck,
}

const customIcons = {
  'financial-solutions': '/icons/financial-solutions.svg',
  'supply-chain': '/icons/supply-chain.svg',
  'health-solutions': '/icons/health-solutions.svg',
  'media-tech': '/icons/media-tech.svg',
}

export function ServiceIcon({ slug, tone, className }) {
  const customSrc = customIcons[slug]
  const Icon = lucideIcons[slug] ?? BrainCircuit

  return (
    <span
      className={cn(
        'inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-background',
        toneBg[tone],
        className,
      )}
    >
      {customSrc ? (
        <img src={customSrc} alt="" aria-hidden="true" className="size-5 brightness-0 invert" />
      ) : (
        <Icon className="size-5" aria-hidden="true" />
      )}
    </span>
  )
}