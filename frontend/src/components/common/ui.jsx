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


const badgeTones = {
  slate: 'bg-slate-100 text-slate-700 ring-slate-200',
  indigo: 'bg-indigo-50 text-indigo-700 ring-indigo-200',
  green: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  amber: 'bg-amber-50 text-amber-800 ring-amber-200',
  red: 'bg-red-50 text-red-700 ring-red-200',
  blue: 'bg-sky-50 text-sky-700 ring-sky-200',
}

export function Badge({ tone = 'slate', className, children }) {
  return (
    <span className={cn('inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset', badgeTones[tone], className)}>
      {children}
    </span>
  )
}

export function BetaBadge({ className }) {
  return (
    <span className={cn('rounded bg-indigo-100 px-1.5 py-px text-[10px] font-semibold uppercase tracking-wide text-indigo-700', className)}>
      Beta
    </span>
  )
}