import { cn } from '../../utils/format.js'

const buttonVariants = {
  primary: 'bg-brand text-white hover:bg-brand-dark shadow-card',
  secondary: 'bg-white text-ink border border-line hover:bg-slate-50 shadow-card',
  ghost: 'text-slate-600 hover:bg-slate-100',
  danger: 'bg-white text-red-600 border border-red-200 hover:bg-red-50',
  success: 'bg-emerald-600 text-white hover:bg-emerald-700',
}
const buttonSizes = { sm: 'h-8 px-3 text-xs gap-1.5', md: 'h-9 px-4 text-sm gap-2', lg: 'h-11 px-6 text-sm gap-2' }

export function Button({ variant = 'primary', size = 'md', className, as: Tag = 'button', ...props }) {
  return (
    <Tag
      className={cn(
        'inline-flex items-center justify-center rounded-lg font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap',
        buttonVariants[variant], buttonSizes[size], className,
      )}
      {...(Tag === 'button' ? { type: props.type || 'button' } : {})}
      {...props}
    />
  )
}

export function Logo({ className, light }) {
  return (
    <span className={cn('inline-flex items-center gap-2 font-semibold tracking-tight', light ? 'text-white' : 'text-ink', className)}>
      <span className="flex size-7 items-center justify-center rounded-lg bg-brand text-sm font-bold text-white">P</span>
      <span className="text-[17px]">Place<span className="text-brand">X</span></span>
    </span>
  )
}