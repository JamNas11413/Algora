// import React from 'react'

// function Footer() {
//   return (
//     <div className='w-full bg-white text-black --font-family-sans py-20'>
//         <div className='max-w-7xl mx-auto px-20'>
//             <div className='border-t border-gray-300 pt-20'>
//                 <h1 className='text-7xl font-black mb-6'>PRESENTATION</h1>
//                 <p className='text-lg text-gray-700 max-w-lg leading-relaxed'>
//                     We craft compelling presentation decks and storytelling experiences 
//                     that captivate audiences and drive meaningful engagement.
//                 </p>
//             </div>
//         </div>
//         <div className="fixed bottom-0 right-0 p-8">
//             <div className=" flex font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-500 text-4xl mr-22 mb-12">
//                 jami
//             </div>
//         </div>

//     </div>
//   )
// }

// export default Footer


// RESPONSIVE VERSION + LOGO ONLY TO FOOTER
import React from 'react'

function Footer() {
  return (
    <div className='w-full bg-white text-black --font-family-sans py-10 md:py-20'>
      <div className='max-w-7xl mx-auto px-4 sm:px-10 md:px-20'>
        <div className='border-t border-gray-300 pt-8 md:pt-20'>
          <h1 className='text-4xl sm:text-5xl md:text-7xl font-black mb-4 md:mb-6'>PRESENTATION</h1>
          <p className='text-base md:text-lg text-gray-700 max-w-lg leading-relaxed mb-8'>
            We craft compelling presentation decks and storytelling experiences 
            that captivate audiences and drive meaningful engagement.
          </p>

          {/* Logo – now part of the footer, not fixed */}
          <div className="flex justify-end mt-6 md:mt-0">
            <div className="font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-500 text-3xl sm:text-4xl">
              jami
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer