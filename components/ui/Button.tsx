import { ButtonHTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', fullWidth = false, children, ...props }, ref) => {
    const baseStyles = 'font-sans font-medium tracking-wider uppercase transition-all duration-base cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed'

    const variants = {
      primary: 'bg-navy-primary text-white hover:bg-navy-secondary hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(26,31,46,0.3)]',
      secondary: 'bg-transparent text-navy-primary border-2 border-navy-primary hover:bg-navy-primary hover:text-white',
      ghost: 'bg-transparent text-navy-primary border-none underline underline-offset-4 decoration-1 hover:decoration-2',
      danger: 'bg-burgundy-primary text-white hover:bg-burgundy-primary/90',
    }

    const sizes = {
      sm: 'px-4 py-2 text-xs',
      md: 'px-8 py-4 text-sm',
      lg: 'px-10 py-5 text-base',
    }

    return (
      <button
        ref={ref}
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          fullWidth && 'w-full',
          className
        )}
        {...props}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'

export default Button
