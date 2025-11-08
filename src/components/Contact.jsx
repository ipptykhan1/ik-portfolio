

const Contact = () => {
  return (
   <section id="contact" className="py-16">
<div className="max-w-3xl mx-auto px-6">
<h2 className="text-2xl font-bold">Contact</h2>
<p className="text-slate-600 mt-2">Interested in working together? Send a quick message — or email me at <span className="font-mono text-black">ipptykhancse@gmail.com</span>.</p>


<form className="mt-6 grid gap-4">
<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
<input placeholder="Your name" className="p-3 rounded-md border" />
<input placeholder="Email" className="p-3 rounded-md border" />
</div>
<textarea placeholder="Message" rows={6} className="p-3 rounded-md border" />
<div className="flex items-center gap-4">
<button type="button" className="px-4 py-2 bg-indigo-600 text-white rounded-md">Send message</button>
{/* <span className="text-sm text-slate-500">Or email: hello@example.com</span> */}
</div>
</form>
</div>
</section>
  )
}

export default Contact