
import './App.css'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Nav from './components/Nav'
import Projects from './components/Projects'
import Skill from './components/Skill'



function App() {

  return (
    <>  

   <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 dark:from-slate-900 dark:to-slate-800 text-slate-900 dark:text-slate-100"> 
    <Nav />
    <main className="pt-20">  
    <Hero /> 
    <About />
    <Skill />
   <Projects/>
    
    <Contact />
    </main>
    <Footer />
 </div>
</>

   
  )
}

export default App
