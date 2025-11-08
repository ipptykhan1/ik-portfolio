

const Hero = () => {

  return (


<header className="min-h-[60vh] flex items-center" aria-labelledby="home-heading">
<div className="max-w-6xl mx-auto px-6 py-12 grid gap-8 md:grid-cols-2 items-center">
<div>
<h1 id="home-heading" className="text-4xl md:text-5xl font-extrabold leading-tight">
Hello! I am <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-pink-500">Ippty Khan</span><br/> —  Frontend Developer.
</h1>
<p className="mt-4 text-slate-600 dark:text-slate-300 max-w-xl">
I build responsive, accessible, and fast web experiences with React, Tailwind CSS, and plain JavaScript. I care about performance,
polished interactions, and design systems.
</p>


<div className="mt-6 flex flex-wrap gap-3">
<a href="#projects" className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-indigo-600 text-white">View projects</a>
<a href="#contact" className="inline-flex items-center gap-2 px-4 py-2 rounded-md border">Get in touch</a>
</div>


<ul className="mt-6 flex flex-wrap gap-3 text-sm text-slate-500">
<li>📍 Based in Dhaka, Bangladesh</li>
<li>⚡ Freelance & open source</li>
</ul>
</div>


<div className="order-first md:order-last flex justify-center md:justify-end">
<div className="w-full max-w-sm rounded-2xl p-6 bg-white/70 dark:bg-slate-900/60 shadow-lg backdrop-blur">
<img
src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=60"
alt="Portrait"
className="rounded-lg w-full h-48 object-cover"
/>
<div className="mt-4">
<h3 className="font-semibold">Available for hire</h3>
<p className="text-sm text-slate-500 mt-1">Open to full-time roles and 1–3 month freelance contracts.</p>
<div className="mt-4 flex gap-3">
<a href="#contact" className="text-sm px-3 py-2 border rounded-md">Contact</a>
<a href="#" className="text-sm px-3 py-2 rounded-md bg-indigo-600 text-white">Portfolio PDF</a>
</div>
</div>
</div>
</div>
</div>
</header>
  )
}

export default Hero