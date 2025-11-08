import React from 'react'

const MobileMenu = () => {
  return (
   <div className="md:hidden">
{/* Simple hamburger that links to sections. You can replace with a dialog/menu component */}
<details className="relative">
<summary className="list-none cursor-pointer px-3 py-2 rounded-md">☰</summary>
<div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-md shadow-lg p-3">

<a href="#about" className="block py-2 font-thin">About</a>
<a href="#skill" className="block py-2 font-thin">Skill</a>
<a href="#projects" className="block py-2 font-thin">Projects</a>
<a href="#contact" className="block py-2 font-thin">Contact</a>
<a href="#" className="block py-2 font-thin text-white bg-black rounded px-1">Resume</a>
</div>
</details>
</div>
  )
}

export default MobileMenu