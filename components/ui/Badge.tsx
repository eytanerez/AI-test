import { HTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'certified' | 'new' | 'auction' | 'sale' | 'default'
}

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', children, ...props }, ref) => {
    const variants = {
      certified: 'badge-certified',
      new: 'badge-new',
      auction: 'badge-auction',
      sale: 'bg-burgundy-primary text-white',
      default: 'bg-gray-light text-navy-primary',
    }

    return (
      <span
        ref={ref}
        className={cn('badge', variants[variant], className)}
        {...props}
      >
        {children}
      </span>
    )
  }
)

Badge.displayName = 'Badge'

export default Badge
