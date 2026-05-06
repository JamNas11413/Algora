// import React from 'react'
// import { FaArrowUp } from "react-icons/fa";

// function About() {
//     const linkStyle = "relative inline-block after:content-[''] after:absolute after:w-full after:h-[3px] after:bg-zinc-600 after:bottom-1 after:left-0 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-left cursor-pointer mt-2";
    
//     return (
//         <div className='w-full bg-[#004D43]'>
//             <div className='w-full min-h-screen bg-[#CDEA68] py-20 rounded-tl-3xl rounded-tr-3xl text-black'>
//                 <p className='--font-NeueMontreal text-6xl text-left px-10 leading-none tracking-tight'>
//                     We craft category-defining presentations, brand <br />identities, and digital experiences that 
//                     {" "}<span className={linkStyle}><span className='underline decoration-2 underline-offset-8 decoration-black hover:no-underline'>drive funding</span></span>, <br /> 
//                     {" "}<span className={linkStyle}><span className='underline decoration-2 underline-offset-8 decoration-black hover:no-underline'>sales</span></span>, and 
//                     {" "}<span className={linkStyle}><span className='underline decoration-2 underline-offset-8 decoration-black hover:no-underline'>market leadership</span></span>.
//                 </p>

//                 <hr className='border-t border-zinc-500 mt-20' />

//                 <div className='px-10 py-10 --font-NeueMontreal grid grid-cols-12 gap-5 border-b border-zinc-300'>
                    
//                     <div className='col-span-4'>
//                         <p className='text-lg'>What you can expect:</p>
//                     </div>

//                     <div className='col-start-7 col-span-3 flex flex-col gap-5'>
//                         <p className='text-lg leading-relaxed'>
//                             We create the strategy, design the brand, and build the presentations that help you win.
//                         </p>
//                         <p className='text-lg leading-relaxed'>
//                             Our clients make the world go round – from deep tech and robotics to music festivals and Michelin-starred restaurants.
//                         </p>
//                         <p className='text-lg leading-relaxed'>
//                             Since NOW, we've been the go-to partner for Yahoo, Medallia, Uber, Lexus, Salience Labs, Trawa and AllThingsGo.
//                         </p>
//                     </div>

//                     <div className='col-start-11 col-span-2 flex flex-col justify-end pb-2'>
//                         <p className='mb-4 text-lg'>S:</p>
//                         <div className='flex flex-col items-start'>
//                             {['Instagram', 'Behance', 'Facebook', 'Linkedin'].map((item, index) => (
//                                 <a key={index} href="#" className='text-lg underline decoration-1 underline-offset-2 hover:no-underline transition-all'>
//                                     {item}
//                                 </a>
//                             ))}
//                         </div>
//                     </div>
//                 </div>

//                 <hr className='border-t border-zinc-500 mt-30 col-span-12' />

//                 <div className='px-10 py-10 --font-NeueMontreal flex justify-between group/section'>
//                     <div className='w-1/2'>
//                         <h1 className='text-7xl tracking-tight'>How we can help:</h1>
//                         <button className='group bg-black text-white px-8 py-6 rounded-full mt-4 flex items-center gap-10 uppercase text-sm'>
//                             Read More     
//                             <span className='flex items-center justify-center w-3 h-3 rounded-full bg-white text-black transition-all duration-300 group-hover:scale-475'>
//                                 <FaArrowUp className="transition-transform duration-300 group-hover:rotate-45 text-[4px]" />
//                             </span>
//                         </button>
//                     </div>
    
//                     <div className='w-1/2 h-[70vh] overflow-hidden rounded-3xl'>
//                         <img 
//                             className="w-full h-full object-cover rounded-3xl transition-transform duration-700 ease-in-out group-hover/section:scale-110" 
//                             src="./src/assets/me.jpeg" 
//                             alt="Homepage" 
//                         />
//                     </div>
//                 </div>

//             </div>
//         </div>
//     )
// }

// export default About;

// RESPONCIVE VERSION
import React from 'react'
import { FaArrowUp } from "react-icons/fa";

function About() {
    const linkStyle = "relative inline-block after:content-[''] after:absolute after:w-full after:h-[3px] after:bg-zinc-600 after:bottom-1 after:left-0 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-left cursor-pointer mt-2";
    
    return (
        <div className='w-full bg-[#004D43]'>
            <div className='w-full min-h-screen bg-[#CDEA68] py-10 md:py-20 rounded-tl-3xl rounded-tr-3xl text-black'>
                <p className='--font-NeueMontreal text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-left px-5 md:px-10 leading-none tracking-tight'>
                    We craft category-defining presentations, brand <br className='hidden md:block' />identities, and digital experiences that 
                    {" "}<span className={linkStyle}><span className='underline decoration-2 underline-offset-8 decoration-black hover:no-underline'>drive funding</span></span>, <br className='hidden md:block' /> 
                    {" "}<span className={linkStyle}><span className='underline decoration-2 underline-offset-8 decoration-black hover:no-underline'>sales</span></span>, and 
                    {" "}<span className={linkStyle}><span className='underline decoration-2 underline-offset-8 decoration-black hover:no-underline'>market leadership</span></span>.
                </p>

                <hr className='border-t border-zinc-500 mt-10 md:mt-20' />

                <div className='px-5 md:px-10 py-10 --font-NeueMontreal grid grid-cols-12 gap-5 border-b border-zinc-300'>
                    
                    <div className='col-span-12 md:col-span-4'>
                        <p className='text-lg'>What you can expect:</p>
                    </div>

                    <div className='col-span-12 md:col-start-7 md:col-span-3 flex flex-col gap-5'>
                        <p className='text-lg leading-relaxed'>
                            We create the strategy, design the brand, and build the presentations that help you win.
                        </p>
                        <p className='text-lg leading-relaxed'>
                            Our clients make the world go round – from deep tech and robotics to music festivals and Michelin-starred restaurants.
                        </p>
                        <p className='text-lg leading-relaxed'>
                            Since NOW, we've been the go-to partner for Yahoo, Medallia, Uber, Lexus, Salience Labs, Trawa and AllThingsGo.
                        </p>
                    </div>

                    <div className='col-span-12 md:col-start-11 md:col-span-2 flex flex-col justify-end pb-2'>
                        <p className='mb-4 text-lg'>S:</p>
                        <div className='flex flex-row md:flex-col items-start gap-4 md:gap-0 flex-wrap'>
                            {['Instagram', 'Behance', 'Facebook', 'Linkedin'].map((item, index) => (
                                <a key={index} href="#" className='text-lg underline decoration-1 underline-offset-2 hover:no-underline transition-all'>
                                    {item}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                <hr className='border-t border-zinc-500 mt-10 md:mt-30' />

                <div className='px-5 md:px-10 py-10 flex flex-col md:flex-row justify-between group/section gap-10 md:gap-0'>
                    <div className='w-full md:w-1/2'>
                        <h1 className='text-4xl sm:text-5xl md:text-7xl tracking-tight'>How we can help:</h1>
                        <button className='group bg-black text-white px-6 py-4 md:px-8 md:py-6 rounded-full mt-4 flex items-center gap-6 md:gap-10 uppercase text-sm'>
                            Read More     
                            <span className='flex items-center justify-center w-3 h-3 rounded-full bg-white text-black transition-all duration-300 group-hover:scale-475'>
                                <FaArrowUp className="transition-transform duration-300 group-hover:rotate-45 text-[4px]" />
                            </span>
                        </button>
                    </div>
    
                    <div className='w-full md:w-1/2 h-64 sm:h-80 md:h-[70vh] overflow-hidden rounded-3xl'>
                        <img 
                            className="w-full h-full object-cover rounded-3xl transition-transform duration-700 ease-in-out group-hover/section:scale-110" 
                            src="./src/assets/me.jpeg" 
                            alt="Homepage" 
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default About;