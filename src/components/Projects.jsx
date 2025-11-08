import React from 'react'

const Projects = () => {

    const projects = [
{
title: 'Project Aurora',
description: 'A modern UI library built with accessibility in mind.',
tags: ['React', 'Design System', 'Accessibility'],
url: '#',
},
{
title: 'DataViz Pro',
description: 'Interactive data visualizations using D3 + React.',
tags: ['D3', 'React', 'SVG'],
url: '#',
},
{
title: 'E‑commerce UI',
description: 'Fast, responsive shopping experience with PWA support.',
tags: ['PWA', 'Performance', 'Tailwind'],
url: '#',
},
];

  return (
    <section id="projects" className="py-16">
<div className="max-w-6xl mx-auto px-6">
<h2 className="text-2xl font-bold">Selected projects</h2>
<p className="text-slate-500 mt-2">A handful of projects showcasing UI, performance, and architecture.</p>


<div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
{projects.map((p) => (
<article key={p.title} className="rounded-2xl p-6 bg-white/60 dark:bg-slate-800/60 shadow hover:shadow-md transition">
<h3 className="font-semibold text-lg">{p.title}</h3>
<p className="text-sm text-slate-600 dark:text-slate-300 mt-2">{p.description}</p>
<div className="mt-4 flex flex-wrap gap-2">
{p.tags.map((t) => (
<span key={t} className="text-xs px-2 py-1 border rounded-full">{t}</span>
))}
</div>
<div className="mt-4">
<a href={p.url} className="text-sm underline">View project →</a>
</div>
</article>
))}
</div>
</div>
</section>
  )
}

export default Projects