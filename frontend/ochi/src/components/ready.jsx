// import React, { useState, useEffect } from 'react'
// import { FaLocationArrow, FaArrowUp } from "react-icons/fa";
// import { motion } from 'motion/react'

// function Ready() {
//   const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

//   useEffect(() => {
//     const handleMouseMove = (e) => {
//       setMousePosition({ x: e.clientX, y: e.clientY });
//     };

//     window.addEventListener('mousemove', handleMouseMove);
//     return () => window.removeEventListener('mousemove', handleMouseMove);
//   }, []);

//   const calculateEyePosition = (eyeX, eyeY) => {
//     const angle = Math.atan2(mousePosition.y - eyeY, mousePosition.x - eyeX);
//     const distance = 20;
//     return {
//       x: Math.cos(angle) * distance,
//       y: Math.sin(angle) * distance,
//     };
//   };

//   const leftEyePos = calculateEyePosition(window.innerWidth / 4, window.innerHeight / 2);
//   const rightEyePos = calculateEyePosition((window.innerWidth * 3) / 4, window.innerHeight / 2);

//   return (
//     <div className='w-full min-h-screen bg-[#CDEA68] text-black py-20 flex items-center justify-center relative overflow-hidden --font-family-sans'>
//         <motion.div 
//           className='max-w-7xl mx-auto px-20 w-full'
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           transition={{ duration: 0.8 }}
//         >
//             {/* Eyes Animation - Above Heading */}
//             <motion.div 
//               className='flex justify-center gap-20 mb-20'
//               initial={{ opacity: 0, scale: 0.8 }}
//               whileInView={{ opacity: 1, scale: 1 }}
//               transition={{ duration: 0.8, delay: 0.2 }}
//             >
//               {/* Left Eye */}
//               <div className='w-40 h-40 bg-white rounded-full flex items-center justify-center shadow-lg'>
//                 <motion.div 
//                   className='w-24 h-24 bg-black rounded-full flex items-center justify-center relative'
//                   animate={{ x: leftEyePos.x, y: leftEyePos.y }}
//                   transition={{ type: 'spring', stiffness: 100, damping: 10 }}
//                 >
//                   <motion.div className='w-6 h-6 bg-white rounded-full'></motion.div>
//                 </motion.div>
//               </div>

//               {/* Right Eye */}
//               <div className='w-40 h-40 bg-white rounded-full flex items-center justify-center shadow-lg'>
//                 <motion.div 
//                   className='w-24 h-24 bg-black rounded-full flex items-center justify-center relative'
//                   animate={{ x: rightEyePos.x, y: rightEyePos.y }}
//                   transition={{ type: 'spring', stiffness: 100, damping: 10 }}
//                 >
//                   <motion.div className='w-6 h-6 bg-white rounded-full'></motion.div>
//                 </motion.div>
//               </div>
//             </motion.div>

//             {/* Heading */}
//             <div className='text-center mb-20'>
//               <motion.h2 
//                 className='text-[12rem] font-black uppercase leading-none'
//                 initial={{ opacity: 0, y: 50 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.8, delay: 0.4 }}
//               >
//                 Ready
//               </motion.h2>
//               <motion.h2 
//                 className='text-[12rem] font-black uppercase leading-none'
//                 initial={{ opacity: 0, y: 50 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.8, delay: 0.5 }}
//               >
//                 to start
//               </motion.h2>
//               <motion.h2 
//                 className='text-[12rem] font-black uppercase leading-none'
//                 initial={{ opacity: 0, y: 50 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.8, delay: 0.6 }}
//               >
//                 the project?
//               </motion.h2>
//             </div>

//             {/* Action Buttons */}
//             <motion.div 
//               className='flex flex-col items-center justify-center gap-8 mt-20'
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.8, delay: 0.7 }}
//             >
//               <button className='group bg-black text-white px-8 py-6 rounded-full mt-4 flex items-center gap-10 uppercase text-BOLD'>
//                                           sTART THE PROJECT     
//                           <               span className='flex items-center justify-center w-3 h-3 rounded-full bg-white text-black transition-all duration-300 group-hover:scale-[5]'>
//                                               <FaArrowUp className="transition-transform duration-300 group-hover:rotate-45 text-[4px]" />
//                                           </span>
//                                       </button>
              
//               <motion.span 
//                 className='font-bold'
//                 initial={{ opacity: 0 }}
//                 whileInView={{ opacity: 1 }}
//                 transition={{ delay: 0.8 }}
//               >
//                 OR
//               </motion.span>
              
//               <motion.a 
//                 href='mailto:hello@ochi.design' 
//                 className='px-10 py-4  text-white  border-zinc-300 rounded-full text-lg uppercase font-bold flex items-center gap-3 border-2 hover:scale-105 transition-all'
//               >
//                 hello@jami.design
//                 <FaLocationArrow className='text-sm' />
//               </motion.a>
//             </motion.div>
//         </motion.div>
//     </div>
//   )
// }

// export default Ready



/// RESPONSIVE VERSION
import React, { useState, useEffect } from 'react'
import { FaLocationArrow, FaArrowUp } from "react-icons/fa";
import { motion } from 'motion/react'

function Ready() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const calculateEyePosition = (eyeX, eyeY) => {
    const angle = Math.atan2(mousePosition.y - eyeY, mousePosition.x - eyeX);
    const distance = 20;
    return {
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance,
    };
  };

  const leftEyePos = calculateEyePosition(window.innerWidth / 4, window.innerHeight / 2);
  const rightEyePos = calculateEyePosition((window.innerWidth * 3) / 4, window.innerHeight / 2);

  return (
    <div className='w-full min-h-screen bg-[#CDEA68] text-black py-10 md:py-20 flex items-center justify-center relative overflow-hidden --font-family-sans'>
        <motion.div 
          className='max-w-7xl mx-auto px-4 sm:px-10 md:px-20 w-full'
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
            {/* Eyes Animation - Above Heading */}
            <motion.div 
              className='flex justify-center gap-8 sm:gap-14 md:gap-20 mb-10 md:mb-20'
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {/* Left Eye */}
              <div className='w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 bg-white rounded-full flex items-center justify-center shadow-lg'>
                <motion.div 
                  className='w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-black rounded-full flex items-center justify-center relative'
                  animate={{ x: leftEyePos.x, y: leftEyePos.y }}
                  transition={{ type: 'spring', stiffness: 100, damping: 10 }}
                >
                  <motion.div className='w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 bg-white rounded-full'></motion.div>
                </motion.div>
              </div>

              {/* Right Eye */}
              <div className='w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 bg-white rounded-full flex items-center justify-center shadow-lg'>
                <motion.div 
                  className='w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-black rounded-full flex items-center justify-center relative'
                  animate={{ x: rightEyePos.x, y: rightEyePos.y }}
                  transition={{ type: 'spring', stiffness: 100, damping: 10 }}
                >
                  <motion.div className='w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 bg-white rounded-full'></motion.div>
                </motion.div>
              </div>
            </motion.div>

            {/* Heading */}
            <div className='text-center mb-10 md:mb-20'>
              <motion.h2 
                className='text-5xl sm:text-7xl md:text-9xl lg:text-[12rem] font-black uppercase leading-none'
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Ready
              </motion.h2>
              <motion.h2 
                className='text-5xl sm:text-7xl md:text-9xl lg:text-[12rem] font-black uppercase leading-none'
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                to start
              </motion.h2>
              <motion.h2 
                className='text-5xl sm:text-7xl md:text-9xl lg:text-[12rem] font-black uppercase leading-none'
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                the project?
              </motion.h2>
            </div>

            {/* Action Buttons */}
            <motion.div 
              className='flex flex-col items-center justify-center gap-6 md:gap-8 mt-10 md:mt-20'
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              <button className='group bg-black text-white px-6 py-4 md:px-8 md:py-6 rounded-full mt-4 flex items-center gap-6 md:gap-10 uppercase font-bold text-sm md:text-base'>
                START THE PROJECT     
                <span className='flex items-center justify-center w-3 h-3 rounded-full bg-white text-black transition-all duration-300 group-hover:scale-[5]'>
                  <FaArrowUp className="transition-transform duration-300 group-hover:rotate-45 text-[4px]" />
                </span>
              </button>
              
              <motion.span 
                className='font-bold'
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                OR
              </motion.span>
              
              <motion.a 
                href='mailto:hello@ochi.design' 
                className='px-6 py-3 md:px-10 md:py-4 bg-black text-white border-zinc-300 rounded-full text-base md:text-lg uppercase font-bold flex items-center gap-2 md:gap-3 border-2 hover:scale-105 transition-all'
              >
                hello@jami.design
                <FaLocationArrow className='text-sm' />
              </motion.a>
            </motion.div>
        </motion.div>
    </div>
  )
}

export default Ready