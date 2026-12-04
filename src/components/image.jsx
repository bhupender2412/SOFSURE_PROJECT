import { cn } from '@/lib/utils'

export function Image({ fill = false, priority = false, alt = '', className, ...props }) {
  return (
    <img
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      className={cn(fill && 'absolute inset-0 size-full', className)}
      {...props}
    />
  )
}
