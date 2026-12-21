import { useState } from 'react'
import { Link } from 'react-router-dom'
import {X,Menu,ArrowRight,Briefcase,Compass,Mic,FileUser,ShieldCheck,Workflow,Users,LineChart,Bell,CheckCircle2} from 'lucide-react'

import {Logo,Button,Badge,BetaBadge} from '../../components/common/ui'

const modules = [
  { icon: Briefcase, name: 'PlaceX', tag: 'Core', text: 'Run campus drives end to end: eligibility, applications, shortlists and offers in one workspace.' },
  { icon: Compass, name: 'JobX', tag: 'Beta', text: 'Discover openings beyond campus and get recommendations matched to your profile.' },
  { icon: Mic, name: 'InterviewX', tag: 'Beta', text: 'Practise technical and HR rounds with AI mock interviews and structured feedback.' },
  { icon: FileUser, name: 'ResumeX', tag: 'Beta', text: 'Build recruiter-ready resumes with templates and improvement suggestions.' },
]

const features = [
  { icon: ShieldCheck, title: 'Automatic eligibility checks', text: 'Branch and CGPA criteria are evaluated for every student, so no one applies to a drive they cannot attend.' },
  { icon: Workflow, title: 'Transparent application tracking', text: 'Students see exactly where they stand, from applied through assessment, interview and offer.' },
  { icon: Users, title: 'Recruiter workspace', text: 'Companies post roles, review verified profiles and shortlist candidates without email chains.' },
  { icon: LineChart, title: 'Live placement analytics', text: 'Branch-wise outcomes, offer trends and drive status give the placement cell a clear picture.' },
  { icon: Bell, title: 'Announcements that reach everyone', text: 'Schedules, deadlines and policy updates are published once and visible to every student.' },
  { icon: CheckCircle2, title: 'One verified student profile', text: 'Academic records, skills and resume stay in a single profile that every drive uses.' },
]

const steps = [
  { title: 'Placement cell sets up drives', text: 'Companies are onboarded and drives are created with eligibility, package and deadline.' },
  { title: 'Students discover and apply', text: 'Students browse drives they are eligible for and apply in a click from a complete profile.' },
  { title: 'Recruiters review and shortlist', text: 'Recruiters screen applicants, shortlist candidates and move them through rounds.' },
  { title: 'Offers and outcomes recorded', text: 'Results flow back to the dashboard so placement stats are always current.' },
]

export const landingStats = [
  { value: '94%', label: 'Placement rate' },
  { value: '612', label: 'Offers rolled out' },
  { value: '₹32 LPA', label: 'Highest package' },
  { value: '148', label: 'Recruiting companies' },
]

export default function Landing(){
    const [menuOpen,setMenuOpen] = useState(false)
    const links = [['Platform', '#platform'], ['Features', '#features'], ['Results', '#results'], ['How it works', '#how']]

    return(
        <div className="min-h-screen bg-white">

        {/*Header or navbar section */}
            <header className ="sticky top-0 z-30 border-b border-line bg-white/90 backdrop-blur">
                <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
                    <Logo />
                    <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
                        {links.map(([getByLabelText,href])=><a key={href} href={href} className="text-m text-slate-600 hover:text-ink">{getByLabelText}</a>)}
                    </nav>
                    <div className = "hidden items-center gap-2 md:flex">
                        <Button as={Link} to='/Login' variant="ghost">
                            Log in 
                        </Button>
                        <Button as={Link} to='/Signup'>
                            Get Started
                        </Button>
                    </div>
                    <button onClick={()=> setMenuOpen((open)=>!open)} className=
                    "rounded-md p-2 md:hidden" aria-label="Toggle menu" >
                        {menuOpen? <X className='size-5'/> :<Menu className='size-5'/>}
                    </button>
                </div>
                {menuOpen && (
                <div className="border-t border-line px-4 py-3 md:hidden">
                    {links.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)} className="block py-2 text-sm text-slate-700">{label}</a>)}
                    <div className="mt-2 flex gap-2">
                        <Button  as={Link} to='/Login'  variant="secondary" className="flex-1">Log in</Button>
                        <Button  as={Link} to='/Signup' className="flex-1">Get started</Button>
                    </div>
                </div>
                )}
            </header>
        {/* Main section */}
            <section className="border-b border-line bg-gradient-to-b from-brand-soft/60 to-white">
                <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
                    <div>
                            <Badge tone="indigo" className="mb-5">Unified campus career platform</Badge>
                            <h1 className="text-balance text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl">
                                From first application to final offer, in one place.
                            </h1>
                            <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-slate-600">
                                PlaceX connects students, placement cells and recruiters on a single platform, with tools for job discovery, interview practice and resume building built right in.
                            </p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <Button as={Link} to="/Signup" size="lg">Get started <ArrowRight className="size-4" /></Button>
                            <Button as="a" href="#platform" size="lg" variant="secondary">Explore the platform</Button>
                        </div>
                        <p className="mt-5 text-sm text-slate-500">Sign in as a student, placement in-charge or recruiter.</p>
                    </div>
                    <div >
                        <img className="rounded-2xl border border-line bg-white p-4 shadow-pop" src="https://res.cloudinary.com/koodkafk/image/upload/f_auto,q_auto/placements_image" />
                    </div>
                </div>
            </section>
        {/* four modules modules section */}
            <section id="platform" className="mx-auto max-w-6xl scroll-mt-16 px-4 py-20 sm:px-6">
                <div className="max-w-2xl">
                <h2 className="text-balance text-3xl font-semibold tracking-tight">Four modules, one career journey</h2>
                <p className="mt-3 text-slate-600">PlaceX manages campus placements today, and grows with each student into the wider job market.</p>
                </div>
                <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {modules.map((module) => (
                    <div key={module.name} className="rounded-xl border border-line bg-white p-5 shadow-card">
                    <div className="flex items-center justify-between">
                        <div className="flex size-10 items-center justify-center rounded-lg bg-brand-soft text-brand"><module.icon className="size-5" /></div>
                        {module.tag === 'Beta' ? <BetaBadge /> : <Badge tone="green">Live</Badge>}
                    </div>
                    <h3 className="mt-4 font-semibold">{module.name}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{module.text}</p>
                    </div>
                ))}
                </div>
            </section>

        {/*features section*/}
            <section id="features" className="scroll-mt-16 border-y border-line bg-surface">
                <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
                <h2 className="max-w-2xl text-balance text-3xl font-semibold tracking-tight">Built for how placement offices actually work</h2>
                <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                    {features.map((feature) => (
                    <div key={feature.title}>
                        <feature.icon className="size-5 text-brand" />
                        <h3 className="mt-3 font-semibold">{feature.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{feature.text}</p>
                    </div>
                    ))}
                </div>
                </div>
            </section>
        {/* results section */}
            <section id="results" className="scroll-mt-16 bg-ink text-white">
                <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
                <p className="text-sm text-slate-400">Placement season 2025–26 · sample data</p>
                <dl className="mt-6 grid grid-cols-2 gap-8 lg:grid-cols-4">
                    {landingStats.map((stat) => (
                    <div key={stat.label}>
                        <dd className="text-3xl font-semibold tracking-tight sm:text-4xl">{stat.value}</dd>
                        <dt className="mt-1 text-sm text-slate-400">{stat.label}</dt>
                    </div>
                    ))}
                </dl>
                </div>
            </section>
        {/*how section*/}
            <section id="how" className="mx-auto max-w-6xl scroll-mt-16 px-4 py-20 sm:px-6">
                <h2 className="max-w-2xl text-balance text-3xl font-semibold tracking-tight">How PlaceX works</h2>
                <ol className="mt-10 grid gap-6 md:grid-cols-4">
                {steps.map((step, index) => (
                    <li key={step.title} className="border-t-2 border-brand pt-4">
                    <p className="text-xs font-medium text-brand">Step {index + 1}</p>
                    <h3 className="mt-1 font-semibold">{step.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{step.text}</p>
                    </li>
                ))}
                </ol>
                <div className="mt-14 flex flex-col items-start justify-between gap-4 rounded-2xl border border-line bg-brand-soft/50 p-8 sm:flex-row sm:items-center">
                <div>
                    <h3 className="text-xl font-semibold">See PlaceX in action</h3>
                    <p className="mt-1 text-sm text-slate-600">Log in with any email and password and pick a role to explore the prototype.</p>
                </div>
                <Button as={Link} to="/Login" size="lg">Open the demo <ArrowRight className="size-4" /></Button>
                </div>
            </section>

        {/*Footer section */}

            <footer className="border-t border-line">
                <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6">
                <Logo />
                <p className="text-sm text-slate-500">2026 PlaceX a campus career platform powered by AI.</p>
                </div>
            </footer>
        </div>
    )
    
}