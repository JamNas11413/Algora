import React from 'react';
import { motion, useAnimation } from 'framer-motion';
import { FaArrowUp } from "react-icons/fa";

function Featured() {
  const projects = [
    {
      name: "SALIENCE", // Capitalized for high-impact aesthetic
      img: "https://ochi.design/wp-content/uploads/2025/02/Salience_Website_cover-663x551.png",
      tags: ["Brand Identity", "Pitch Deck"]
    },
    {
      name: "MEDALLIA",
      img: "https://ochi.design/wp-content/uploads/2025/08/Med_Website_0.png",
      tags: ["Conference", "Product Launch"]
    },
    {
        name: "FYDE",
        img: "https://ochi.design/wp-content/uploads/2025/02/Fyde_Front-1-663x551.png",
        tags: ["Audit", "Copywriting", "Sales Deck"]
    },
    {
        name: "VISE",
        img: "https://ochi.design/wp-content/uploads/2025/02/Vise_Front-1-663x551.png",
        tags: ["Agency", "Company Presentation"]
    }
  ];

  // Animation variants for the staggered characters
  const hoverVariants = {
    initial: { y: "100%" },
    animate: { y: "0%" }
  };

  return (
    <section className="w-full py-20 bg-zinc-50 text-zinc-900 ">
      <div className="px-12 border-b border-zinc-300 pb-12">
        <h2 className='text-[4vw] tracking-tight --font-NeueMontreal leading-none'>
          Featured projects
        </h2>
      </div>

      <div className="px-12 mt-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-24">
          {projects.map((project, index) => {
            const controls = useAnimation();

            return (
              <div 
                key={index} 
                onMouseEnter={() => controls.start("animate")}
                onMouseLeave={() => controls.start("initial")}
                className="relative group cursor-pointer"
              >
                {/* Floating Staggered Headline */}
                <div className={`absolute flex overflow-hidden z-[10] text-[#CDEA68] text-8xl font-bold leading-none pointer-events-none ${index % 2 === 0 ? "left-full -translate-x-1/2" : "right-full translate-x-1/2"} top-1/2 -translate-y-1/2`}>
                  {project.name.split('').map((char, i) => (
                    <motion.span 
                      key={i}
                      initial={{ y: "100%" }}
                      animate={controls}
                      transition={{ ease: [0.22, 1, 0.36, 1], delay: i * 0.04 }}
                      className="inline-block"
                    >
                      {char}
                    </motion.span>
                  ))}
                </div>

                {/* Header with Circle Icon */}
                <div className="flex items-center gap-3 mb-6">
                  <span className="w-2.5 h-2.5 bg-zinc-900 rounded-full inline-block transition-transform duration-300 group-hover:scale-[1.5]"></span>
                  <span className="uppercase text-sm font-medium tracking-wide">
                    {project.name}
                  </span>
                </div>

                {/* Main Image Container */}
                <div className="w-full h-[32vw] rounded-2xl overflow-hidden bg-zinc-200">
                  <div className="w-full h-full transition-transform duration-700 ease-[0.16, 1, 0.3, 1] group-hover:scale-95 overflow-hidden rounded-2xl">
                    <img 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                      src={project.img} 
                      alt={project.name} 
                    />
                  </div>
                </div>

                {/* Tags List */}
                <div className="flex flex-wrap gap-2 mt-6">
                  {(project.tags || []).map((tag, i) => (
                    <span 
                      key={i} 
                      className="px-4 py-1.5 border border-zinc-400 rounded-full text-xs uppercase font-medium tracking-tight hover:bg-zinc-900 hover:text-white transition-colors duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
        <div className='flex justify-center'>
            <button className='group bg-black text-white px-8 py-6 rounded-full mt-4 flex items-center gap-10 uppercase text-sm mt-12'>
                VIEW ALL CASE STUDIES     
                    <span className='flex items-center justify-center w-3 h-3 rounded-full bg-white text-black transition-all duration-300 group-hover:scale-[5]'>
                        <FaArrowUp className="transition-transform duration-300 group-hover:rotate-45 text-[4px]" />
                    </span>
            </button>
        </div>
    </section>
  );
}

export default Featured;