
// import React, { useRef } from 'react';
// import { motion, useMotionValue, useAnimationFrame } from 'framer-motion';

// function Marquee() {
//   const containerRef = useRef(null);
//   const x = useMotionValue(0);

//   useAnimationFrame((_, delta) => {
//     const container = containerRef.current;
//     if (!container) return;

//     const speed = 350;

//     let newX = x.get() - (speed * delta) / 1000;

//     const halfWidth = container.scrollWidth / 2;
//     if (newX <= -halfWidth) {
//       newX += halfWidth;
//     }

//     x.set(newX);
//   });

//   return (
//     <div className="w-full py-30 rounded-tl-3xl rounded-tr-3xl bg-[#004D43]">
//       <div className="border-t-1 border-b-1 border-zinc-300 overflow-hidden">
//         <motion.div
//           ref={containerRef}
//           className="flex"
//           style={{ x }}   // Applies translateX
//         >
//           {/* First pair */}
//           <h1 className="text-[24vw] leading-none font-bold uppercase pl-20 pt-10 pb-5 pr-10 text-white whitespace-nowrap">
//             WE ARE JAMI
//           </h1>
//           <h1 className="text-[24vw] leading-none font-bold uppercase pl-20 pt-10 pb-5 pr-10 text-white whitespace-nowrap">
//             WE ARE JAMI
//           </h1>

//           {/* Duplicate pair – FIX THE TYPO */}
//           <h1 className="text-[24vw] leading-none font-bold uppercase pl-20 pt-10 pb-5 pr-10 text-white whitespace-nowrap">
//             WE ARE JAMI
//           </h1>
//           <h1 className="text-[24vw] leading-none font-bold uppercase pl-20 pt-10 pb-5 pr-10 text-white whitespace-nowrap">
//             WE ARE JAMI   {/* ✅ Was "JMAI" */}
//           </h1>
//         </motion.div>
//       </div>
//     </div>
//   );
// }

// export default Marquee;

// RESPONCIVE VERSION
import React, { useRef } from 'react';
import { motion, useMotionValue, useAnimationFrame } from 'framer-motion';

function Marquee() {
  const containerRef = useRef(null);
  const x = useMotionValue(0);

  useAnimationFrame((_, delta) => {
    const container = containerRef.current;
    if (!container) return;

    const speed = 350;

    let newX = x.get() - (speed * delta) / 1000;

    const halfWidth = container.scrollWidth / 2;
    if (newX <= -halfWidth) {
      newX += halfWidth;
    }

    x.set(newX);
  });

  return (
    <div className="w-full py-16 md:py-24 lg:py-30 rounded-tl-3xl rounded-tr-3xl bg-[#004D43]">
      <div className="border-t-1 border-b-1 border-zinc-300 overflow-hidden">
        <motion.div
          ref={containerRef}
          className="flex"
          style={{ x }}
        >
          {/* First pair */}
          <h1 className="text-[18vw] sm:text-[20vw] md:text-[22vw] lg:text-[24vw] leading-none font-bold uppercase pl-8 sm:pl-12 md:pl-16 lg:pl-20 pt-6 sm:pt-8 md:pt-10 pb-4 sm:pb-5 pr-8 sm:pr-12 md:pr-16 lg:pr-10 text-white whitespace-nowrap">
            WE ARE JAMI
          </h1>
          <h1 className="text-[18vw] sm:text-[20vw] md:text-[22vw] lg:text-[24vw] leading-none font-bold uppercase pl-8 sm:pl-12 md:pl-16 lg:pl-20 pt-6 sm:pt-8 md:pt-10 pb-4 sm:pb-5 pr-8 sm:pr-12 md:pr-16 lg:pr-10 text-white whitespace-nowrap">
            WE ARE JAMI
          </h1>

          {/* Duplicate pair */}
          <h1 className="text-[18vw] sm:text-[20vw] md:text-[22vw] lg:text-[24vw] leading-none font-bold uppercase pl-8 sm:pl-12 md:pl-16 lg:pl-20 pt-6 sm:pt-8 md:pt-10 pb-4 sm:pb-5 pr-8 sm:pr-12 md:pr-16 lg:pr-10 text-white whitespace-nowrap">
            WE ARE JAMI
          </h1>
          <h1 className="text-[18vw] sm:text-[20vw] md:text-[22vw] lg:text-[24vw] leading-none font-bold uppercase pl-8 sm:pl-12 md:pl-16 lg:pl-20 pt-6 sm:pt-8 md:pt-10 pb-4 sm:pb-5 pr-8 sm:pr-12 md:pr-16 lg:pr-10 text-white whitespace-nowrap">
            WE ARE JAMI
          </h1>
        </motion.div>
      </div>
    </div>
  );
}

export default Marquee;