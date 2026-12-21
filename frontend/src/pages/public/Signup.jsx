import { useState } from 'react'
import {Button , Logo } from '../../components/common/ui'
import { Input } from '../../components/forms/field'
import { GraduationCap,Building2,ShieldCheck,Eye,EyeOff } from 'lucide-react'
import {Link} from 'react-router-dom'
import { cn } from '../../utils/format'

const roles = [
  { value: 'student', label: 'Student', icon: GraduationCap, email: 'aarav.sharma@gcet.edu.in' },
  { value: 'admin', label: 'Placement In-charge', icon: ShieldCheck, email: 'placements@gcet.edu.in' },
  { value: 'recruiter', label: 'Recruiter', icon: Building2, email: 'campus@nimbustech.example.com' },
]

export default function Signup (){
    const [role,setRole] = useState('student')
    const [email,setEmail] = useState(roles[0].email)
    const [password,setPassword] = useState('')
    const [showPassword,setShowPassword] = useState(false)
    const [errors,setError] = useState({})

    return (
        <div className="grid min-h-screen lg:grid-cols-[1fr_1.1fr]">
        <div className="flex flex-col px-4 py-8 sm:px-10">
            <Link to="/" className="w-fit"><Logo /></Link>
            <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10">
            <h1 className="text-2xl font-semibold tracking-tight">Get Started</h1>
            <p className="mt-1.5 text-sm text-slate-500">Sign up to create to your PlaceX workspace.</p>

            <form className="mt-8 space-y-5" noValidate>
                <fieldset>
                <legend className="mb-1.5 text-sm font-medium text-slate-700">I am a</legend>
                <div className="grid gap-2">
                    {roles.map((item) => (
                    <label
                        key={item.value}
                        className={cn(
                        'flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2.5 text-sm transition-colors',
                        role === item.value ? 'border-brand bg-brand-soft text-brand' : 'border-line bg-white text-slate-700 hover:bg-slate-50',
                        )}
                    >
                        <input type="radio" name="role" value={item.value} checked={role === item.value} onChange={() => selectRole(item)} className="sr-only" />
                        <item.icon className="size-4" />
                        <span className="font-medium">{item.label}</span>
                    </label>
                    ))}
                </div>
                </fieldset>

                <Input label="Email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} />
                <div>
                <div className="relative">
                    <Input label="Password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" placeholder="Enter any password" value={password} onChange={(e) => setPassword(e.target.value)} error={errors.password} />
                    <button type="button" onClick={() => setShowPassword((v) => !v)} aria-label={showPassword ? 'Hide password' : 'Show password'} className="absolute right-3 top-[34px] text-slate-400 hover:text-ink">
                    {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                </div>
                <div className="mt-2 text-right">
                    <a href="#reset" onClick={(e) => e.preventDefault()} className="text-xs font-medium text-brand hover:underline">Forgot password?</a>
                </div>
                </div>

                <Button type="submit" size="lg" className="w-full">Sign Up</Button>
            </form>
             <p className="mt-6 text-center text-s text-slate-600">Already registered then please <Link to='/login'> <span className = "text-s font-medium text-brand hover:underline">Sign in</span> </Link> </p>
            <p className="mt-6 text-center text-xs text-slate-500">Demo only. No real authentication. Use any password of 4+ characters.</p>
            </div>
        </div>

        <aside className="hidden flex-col justify-between bg-ink p-12 text-white lg:flex">
            <div />
            <div>
            <p className="text-balance text-3xl font-semibold leading-snug tracking-tight">
                One platform for every step of campus hiring.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-slate-300">
                {['Eligibility-aware opportunities for every student', 'Shortlisting and tracking without spreadsheets', 'Placement analytics the whole office can trust'].map((line) => (
                <li key={line} className="flex gap-2.5"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-indigo-400" />{line}</li>
                ))}
            </ul>
            </div>
            <p className="text-xs text-slate-500">Placement season 2025–26</p>
        </aside>
    </div>
    )
}