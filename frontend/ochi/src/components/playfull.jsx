// import React, { useEffect, useState } from 'react'

// function Playfull() {
//     const [rotate, setRotate] = useState(0);

//     useEffect(() => {
//         window.addEventListener("mousemove", (e) => {
//             let mouseX = e.clientX;
//             let mouseY = e.clientY;

//             let deltaX = mouseX - window.innerWidth / 2;
//             let deltaY = mouseY - window.innerHeight / 2;

//             var angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);
//             setRotate(angle - 180);
//         })
//     })

//     return (
//         <div className='relative w-full h-screen overflow-hidden bg-[#F4F4F4]'>
//             {/* Background Image/Container */}
//             <div className="relative w-full h-full bg-cover bg-center bg-[url('https://ochi.design/wp-content/uploads/2022/05/Top-Viewbbcbv-1-1440x921.jpg')]">
                
//                 <div className='flex gap-10 absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%]'>
                    
//                     {/* Left Eye */}
//                     <div className='flex items-center justify-center w-[15vw] h-[15vw] bg-zinc-100 rounded-full'>
//                         <div className='relative w-2/3 h-2/3 bg-zinc-900 rounded-full'>
//                             <div style={{transform: `translate(-50%, -50%) rotate(${rotate}deg)`}} className='line absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] w-full h-10'>
//                                 <div className='w-5 h-5 bg-zinc-100 rounded-full'></div>
//                             </div>
//                             <p className='absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] text-white uppercase font-medium'>Play</p>
//                         </div>
//                     </div>

//                     {/* Right Eye */}
//                     <div className='flex items-center justify-center w-[15vw] h-[15vw] bg-zinc-100 rounded-full'>
//                         <div className='relative w-2/3 h-2/3 bg-zinc-900 rounded-full'>
//                             <div style={{transform: `translate(-50%, -50%) rotate(${rotate}deg)`}} className='line absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] w-full h-10'>
//                                 <div className='w-5 h-5 bg-zinc-100 rounded-full'></div>
//                             </div>
//                             <p className='absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] text-white uppercase font-medium'>Play</p>
//                         </div>
//                     </div>

//                 </div>
//             </div>
//         </div>
//     )
// }

// export default Playfull


// RESPONCIVE VERSION
import React, { useEffect, useState } from 'react'

function Playfull() {
    const [rotate, setRotate] = useState(0);

    useEffect(() => {
        const handleMouseMove = (e) => {
            let mouseX = e.clientX;
            let mouseY = e.clientY;

            let deltaX = mouseX - window.innerWidth / 2;
            let deltaY = mouseY - window.innerHeight / 2;

            var angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);
            setRotate(angle - 180);
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    return (
        <div className='relative w-full h-screen overflow-hidden bg-[#F4F4F4]'>
            {/* Background Image/Container */}
            <div className="relative w-full h-full bg-cover bg-center bg-[url('https://ochi.design/wp-content/uploads/2022/05/Top-Viewbbcbv-1-1440x921.jpg')]">
                
                <div className='flex gap-4 sm:gap-6 md:gap-10 absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%]'>
                    
                    {/* Left Eye */}
                    <div className='flex items-center justify-center w-24 h-24 sm:w-32 sm:h-32 md:w-48 md:h-48 lg:w-60 lg:h-60 bg-zinc-100 rounded-full'>
                        <div className='relative w-2/3 h-2/3 bg-zinc-900 rounded-full'>
                            <div
                                style={{transform: `translate(-50%, -50%) rotate(${rotate}deg)`}}
                                className='line absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] w-full h-6 sm:h-8 md:h-10'
                            >
                                <div className='w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 bg-zinc-100 rounded-full'></div>
                            </div>
                            <p className='absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] text-white uppercase font-medium text-xs sm:text-sm md:text-base lg:text-lg'>
                                Play
                            </p>
                        </div>
                    </div>

                    {/* Right Eye */}
                    <div className='flex items-center justify-center w-24 h-24 sm:w-32 sm:h-32 md:w-48 md:h-48 lg:w-60 lg:h-60 bg-zinc-100 rounded-full'>
                        <div className='relative w-2/3 h-2/3 bg-zinc-900 rounded-full'>
                            <div
                                style={{transform: `translate(-50%, -50%) rotate(${rotate}deg)`}}
                                className='line absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] w-full h-6 sm:h-8 md:h-10'
                            >
                                <div className='w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 bg-zinc-100 rounded-full'></div>
                            </div>
                            <p className='absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] text-white uppercase font-medium text-xs sm:text-sm md:text-base lg:text-lg'>
                                Play
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Playfull