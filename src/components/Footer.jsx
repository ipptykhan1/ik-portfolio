
import { FaGithub } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { BsLinkedin } from "react-icons/bs";


const Footer = () => {
  return (
   <footer className="py-8 border-t bg-white/40 dark:bg-slate-900/40">
<div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
<div className="text-sm">© {new Date().getFullYear()} Ippty Khan </div>
<div className="flex gap-3 text-sm">

<a className='text-black' href="https://github.com/ipptykhan1"> < FaGithub size={25} /> </a>
<a className='text-blue-500' href="https://www.linkedin.com/in/ippty-khan-07aa8424a/"> <BsLinkedin size={25} /> </a>
<a className='text-pink-400' href="#"> <FaInstagram size={25} /></a>
</div>
</div>
</footer>
  )
}

export default Footer