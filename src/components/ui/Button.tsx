import { cn } from '@/lib/utils'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'ai' | 'success' | 'danger'
  size?: 'sm' | 'md' | 'lg'
}

export function Button({ 
  className, 
  variant = 'primary', 
  size = 'md',
  children, 
  ...props 
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-accent-blue/50 disabled:opacity-50 disabled:cursor-not-allowed'
  
  const variants = {
    primary: 'bg-accent-blue hover:bg-accent-blue/90 text-white',
    secondary: 'bg-background-secondary hover:bg-background-tertiary text-text-primary border border-border-light',
    ghost: 'hover:bg-background-secondary text-text-primary',
    outline: 'border border-border-light hover:bg-background-secondary text-text-primary',
    ai: 'bg-gradient-to-r from-accent-blue to-accent-purple hover:from-accent-blue/90 hover:to-accent-purple/90 text-white',
    success: 'bg-success hover:bg-success/90 text-white',
    danger: 'bg-error hover:bg-error/90 text-white',
  }
  
  const sizes = {
    sm: 'px-3 py-1.5 text-sm rounded-md',
    md: 'px-4 py-2 text-body rounded-md',
    lg: 'px-6 py-3 text-body-lg rounded-lg',
  }
  
  return (
    <button 
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  )
}
