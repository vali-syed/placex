import { useId } from "react"
import {cn} from '../../utils/format'

const controlClass =
  'w-full rounded-lg border bg-white px-3 text-sm text-ink placeholder:text-slate-400 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20'


export function Input({ label, error, hint, className, ...props }) {
  const id = useId()
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      {label && <label htmlFor={id} className="text-sm font-medium text-slate-700">{label}</label>}
      <input id={id} aria-invalid={!!error} className={cn(controlClass, 'h-10', error ? 'border-red-400' : 'border-line')} {...props} />
      {hint && !error && <p className="text-xs text-slate-500">{hint}</p>}
      {error && <p className="text-xs text-red-600" role="alert">{error}</p>}
    </div>
  )
}