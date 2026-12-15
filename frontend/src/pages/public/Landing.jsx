import { useState } from 'react'
import { Link } from 'react-router-dom'
import {X,Menu} from 'lucide-react'

import {Logo,Button} from '../../components/common/ui'

export default function Landing(){
    const [menuOpen,setMenuOpen] = useState(false)
    const links = [['Platform', '#platform'], ['Features', '#features'], ['Results', '#results'], ['How it works', '#how']]

    return(
        <div className="min-h-screen bg-white">
            <header className ="sticky top-0 z-30 border-b border-line bg-white/90 backdrop-blur">
                <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
                    <Logo />
                    <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
                        {links.map(([getByLabelText,href])=><a key={href} href={href} className="text-sm text-slate-600 hover:text-ink">{getByLabelText}</a>)}
                    </nav>
                    <div className = "hidden items-center gap-2 md:flex">
                        <Button as={Link} to='/' variant="ghost">
                            Log in 
                        </Button>
                        <Button as={Link} to='/'>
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
                        <Button  as={Link} to='/'  variant="secondary" className="flex-1">Log in</Button>
                        <Button  as={Link} to='/' className="flex-1">Get started</Button>
                    </div>
                </div>
                )}
            </header>
        </div>
    )
}