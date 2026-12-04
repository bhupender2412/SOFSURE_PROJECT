import { BrainCircuit, GraduationCap, Landmark, Truck } from 'lucide-react'
import { toneBg } from '@/lib/site'
import { cn } from '@/lib/utils'

const icons = {
  edtech: GraduationCap,
  governance: Landmark,
  'ai-model': BrainCircuit,
  logistics: Truck,
}

export function ServiceIcon({ slug, tone, className }) {
  const Icon = icons[slug] ?? BrainCircuit
  return (
    <span
      className={cn(
        'inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-background',
        toneBg[tone],
        className,
      )}
    >
      <Icon className="size-5" aria-hidden="true" />
    </span>
  )
}
