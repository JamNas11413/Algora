// import React from 'react'
// import { FaLocationArrow } from "react-icons/fa";
// import { motion } from 'framer-motion';

// function LandingPage() {
//   return (
//     <div className='w-full h-screen bg-white text-black'>
//         <div className='masker mt-30 px-16'>
//             <h1 className="uppercase text-[9vw] leading-[.8] --font-family-sans font-bold tracking-[-.07em] text-[#212121]">
//                 We Create <br />
//                 <div className="flex items-center">
//                     <motion.span 
//                     initial={{width: 0}} 
//                     animate={{width: '10%'}} 
//                     transition={{ ease: [0.76, 0, 0.24, 1], duration: 1 }} className=" mr-3 mt-2 w-[8vw] h-[5.5vw] rounded-md overflow-hidden bg-red-500">
//                         <img src="./src/assets/logo.jpg" alt="logo" className="w-full h-full object-cover"/>
//                     </motion.span>
//                     <span className="whitespace-nowrap">Eye-Opening</span>
//                 </div>
//                 Presentations
//             </h1>
//         </div>

//         <div className='flex items-center justify-between px-20 py-5 border-t border-zinc-700 mt-30'>
//             <motion.p 
//               className="text-md font-light tracking-tight leading-none w-1/3"
//               initial={{ opacity: 0, x: -30 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               transition={{ duration: 0.8, delay: 0.2 }}
//             >
//                 Presentation and storytelling agency
//             </motion.p>
//             <motion.p 
//               className="text-md font-light tracking-tight leading-none w-1/3 text-center"
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.8, delay: 0.3 }}
//             >
//                 For innovation teams and global brands
//             </motion.p>
//             <motion.div 
//               className="w-1/3 flex justify-end font-NeueMontreal font-bold"
//               initial={{ opacity: 0, x: 30 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               transition={{ duration: 0.8, delay: 0.4 }}
//             >
//                 <button className='px-5 py-2 border border-zinc-400 rounded-full text-sm uppercase font-light hover:bg-black hover:text-white transition-all duration-300 flex items-center gap-5 group'>
//                     Start the project
//                     <div className='w-2 h-2 bg-zinc-100 rounded-full flex items-center justify-center group-hover:scale-[2] transition-all duration-300'>
//                         <FaLocationArrow className='opacity-0 group-hover:opacity-100 text-[6px] text-black' />
//                     </div>
//                 </button>
//             </motion.div>
//         </div>

//         <div className="flex flex-col items-center gap-2">
//             <motion.span
//                 className=" --font-NeueMontreal pt-25 scroll-down-indicator__text text-sm font-medium text-2xl tracking-widest text-zinc-500"
//                 animate={{ 
//                 opacity: [0, 1.5, 0],
//                 y: [0, -20, 0] 
//                 }}
//                 transition={{
//                 duration: 3,
//                 repeat: Infinity,
//                 ease: "easeInOut",
//                 }}
//             >
//                 Scroll down
//             </motion.span>
      
//         </div>
//     </div>
//   )
// }

// export default LandingPage

//responcive version
import React from 'react'
import { FaLocationArrow } from "react-icons/fa";
import { motion } from 'framer-motion';

function LandingPage() {
  return (
    <div className='w-full h-screen bg-white text-black'>
        <div className='masker mt-30 px-4 md:px-8 lg:px-16'>
            <h1 className="uppercase text-[9vw] leading-[.8] --font-family-sans font-bold tracking-[-.07em] text-[#212121]">
                We Create <br />
                <div className="flex items-center">
                    <motion.span 
                    initial={{width: 0}} 
                    animate={{width: '10%'}} 
                    transition={{ ease: [0.76, 0, 0.24, 1], duration: 1 }} className=" mr-3 mt-2 w-[8vw] h-[5.5vw] rounded-md overflow-hidden bg-red-500">
                        <img src="./src/assets/logo.jpg" alt="logo" className="w-full h-full object-cover"/>
                    </motion.span>
                    <span className="whitespace-nowrap">Eye-Opening</span>
                </div>
                Presentations
            </h1>
        </div>

        <div className='flex flex-col md:flex-row items-center justify-between px-4 md:px-8 lg:px-20 py-5 border-t border-zinc-700 mt-30 gap-4 md:gap-0'>
            <motion.p 
              className="text-md font-light tracking-tight leading-none w-full md:w-1/3"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
                Presentation and storytelling agency
            </motion.p>
            <motion.p 
              className="text-md font-light tracking-tight leading-none w-full md:w-1/3 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
                For innovation teams and global brands
            </motion.p>
            <motion.div 
              className="w-full md:w-1/3 flex justify-center md:justify-end font-NeueMontreal font-bold"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
                <button className='px-5 py-2 border border-zinc-400 rounded-full text-sm uppercase font-light hover:bg-black hover:text-white transition-all duration-300 flex items-center gap-5 group'>
                    Start the project
                    <div className='w-2 h-2 bg-zinc-100 rounded-full flex items-center justify-center group-hover:scale-[2] transition-all duration-300'>
                        <FaLocationArrow className='opacity-0 group-hover:opacity-100 text-[6px] text-black' />
                    </div>
                </button>
            </motion.div>
        </div>

        <div className="flex flex-col items-center gap-2">
            <motion.span
                className=" --font-NeueMontreal pt-25 scroll-down-indicator__text text-sm font-medium text-2xl tracking-widest text-zinc-500"
                animate={{ 
                opacity: [0, 1.5, 0],
                y: [0, -20, 0] 
                }}
                transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
                }}
            >
                Scroll down
            </motion.span>
      
        </div>
    </div>
  )
}

export default LandingPage
