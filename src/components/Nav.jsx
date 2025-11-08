
import MobileMenu from './MobileMenu'

const Nav = () => {
  return (
    <nav className="backdrop-blur-md bg-slate-100/80 dark:bg-slate-900/60 fixed w-full z-30">
<div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
<div className="flex items-center gap-3">
<div className="rounded-md w-10 h-10 px-6 py-2 bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-white font-bold">Ippty</div>
{/* <span className="font-semibold">KHAN</span> */}
</div>
<div className="hidden md:flex items-center gap-6 font-semibold text-sm">

<a href="#about" className="hover:underline">About</a>
<a href="#skill" className="hover:underline">Skill</a>
<a href="#projects" className="hover:underline">Projects</a>
<a href="#contact" className="hover:underline">Contact</a>
<a href="#" className="px-4 py-2 bg-slate-800 text-white rounded-md">Resume</a>

</div>
<MobileMenu />
</div>
</nav>
  )
}

export default Nav