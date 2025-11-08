import React from 'react'

const About = () => {
  return (
    <section id="about" className="py-16 bg-slate-50 dark:bg-slate-900">
<div className="max-w-4xl mx-auto px-6">
<h2 className="text-2xl font-bold">About me</h2>
<p className="mt-4 text-slate-600 dark:text-slate-300">I’m a frontend engineer with a focus on building accessible component libraries and performant web apps. I enjoy turning
complex UI into simple, delightful experiences. When I’m not coding I’m sketching UI ideas or contributing to open source.</p>


<div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
<div className="p-4 rounded-lg bg-white/60 dark:bg-slate-800/60">
<h4 className="font-semibold">Experience</h4>
<p className="text-sm text-slate-500 mt-1">5+ years working on web products</p>
</div>
<div className="p-4 rounded-lg bg-white/60 dark:bg-slate-800/60">
<h4 className="font-semibold">Skills</h4>
<p className="text-sm text-slate-500 mt-1">React, Tailwind CSS, TypeScript, Vite, Performance</p>
</div>
<div className="p-4 rounded-lg bg-white/60 dark:bg-slate-800/60">
<h4 className="font-semibold">Open Source</h4>
<p className="text-sm text-slate-500 mt-1">Maintainer of small UI packages</p>
</div>
</div>
</div>
</section>
);
}





  


export default About