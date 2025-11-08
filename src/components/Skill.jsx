import html from "../assets/portfolio/html.png"
import css from "../assets/portfolio/css.png"
import javascript from "../assets/portfolio/javascript.png"
import reactImage from "../assets/portfolio/react.png"
import tailwind from "../assets/portfolio/tailwind.png"
import node from "../assets/portfolio/node.png"
import github from "../assets/portfolio/github.png"
import bootstrap from "../assets/portfolio/bootstrap.png"
import express from "../assets/portfolio/express.png"
import mongodb from "../assets/portfolio/mongodb.png"
import firebase from "../assets/portfolio/firebase.png"

const Skill = () => {

     const teaches = [
        {
            id:1,
            src: html,
            title:"HTML",
            style: "shadow-orange-400"
        },
        {
            id:2,
            src: css,
            title: "CSS",
            style: "shadow-blue-700"
        },
        {
            id:3,
            src: javascript,
            title: "Javascript",
            style: "shadow-yellow-400"
        },
        {
            id:4,
            src: reactImage,
            title: "ReactJs",
            style: "shadow-sky-300"
        },
        {
            id:5,
            src: node,
            title: "NodeJs",
            style: "shadow-green-200"
        },
        {
            id: 6,
            src: bootstrap,
            title: "Bootstrap",
            style: "shadow-purple-700",
          },
          {
            id: 7,
            src: github,
            title: "GitHub",
            style: "shadow-gray-700",
          },
          {
            id: 8,
            src: tailwind,
            title: "Tailwind",
            style: "shadow-blue-700",
          },
          {
            id: 9,
            src: express,
            title: "Express",
            style: "shadow-white",
          },
          {
            id: 10,
            src: mongodb,
            title: "MongoDB",
            style: "shadow-green-400",
          },
          {
            id: 11,
            src: firebase,
            title: "Firebase",
            style: "shadow-purple-400",
          },
    ];

  return (
       <div 
        name="skill" className='w-full bg-slate-500 experience pt-0'>
          <div 
          className="max-w-screen-lg mx-auto p-2 flex flex-col 
          justify-center w-full text-black">
            <div>
              <h1
               className=
               'text-2xl font-bold p-1 inline'>
                MySkills
                 </h1>

              <p 
              className=
              "text-lg text-slate-600 dark:text-slate-300 py-6">These are the technologies I have worked with and used them in my projects.</p>
            </div>

            <div className='w-full grid grid-cols-2 sm:grid-cols-3 gap-8 text-center py-8 px-12 pb-4 sm:px-0'>
              {teaches.map(({id, src, title, style}) => (
                <div key={id} className={`shadow-md hover:scale-105 duration-500 py-2 rounded-lg ${style}`}>
                  <img src={src} alt="" className="w-20 mx-auto" />
                  <p className='mt-4'>{title}</p>
                </div>
              ))}
            </div>
          </div>

            
        </div>
        
  )
}

export default Skill