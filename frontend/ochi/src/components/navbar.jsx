

import React, { useState, useEffect, useRef } from 'react'

function Navbar() {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Ref to keep the latest menu open state inside the scroll handler
  const menuOpenRef = useRef(isMenuOpen);
  useEffect(() => {
    menuOpenRef.current = isMenuOpen;
  }, [isMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 50) {
        // Scrolling down – hide navbar
        setIsVisible(false);
      } else {
        // Scrolling up – show navbar
        setIsVisible(true);
        // If the mobile menu is open, close it when scrolling up
        if (menuOpenRef.current) {
          setIsMenuOpen(false);
        }
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const toggleMenu = () => setIsMenuOpen(prev => !prev);

  const links = ['services', 'our work', 'about us', 'insights', 'Contact us'];

  return (
    <>
      <div className={`w-full px-4 sm:px-8 md:px-12 lg:px-20 py-4 md:py-8 font-NeueMontreal flex items-center justify-between fixed top-0 left-0 z-999 transition-transform duration-500 border-b border-white/10 bg-white/10 backdrop-blur-lg ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}>
        <div className="flex font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-500 text-2xl sm:text-3xl md:text-4xl">
          jami
        </div>

        {/* Desktop Navigation */}
        <div className='hidden lg:flex nav-links capitalize gap-4 sm:gap-6 md:gap-8 lg:gap-12'>
          {links.map((link, index) => (
            <a key={index} href="#" className={`text-sm sm:text-base md:text-lg text-black hover:text-gray-600 transition whitespace-nowrap ${index === 4 && 'ml-8 sm:ml-12 md:ml-16 lg:ml-62'}`}>
              {link}
            </a>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden flex items-center justify-center w-10 h-10 text-black hover:text-gray-600 transition"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            // Close icon
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            // Hamburger icon
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <div className={`lg:hidden fixed top-[72px] sm:top-[80px] md:top-[88px] left-0 w-full bg-white/10 backdrop-blur-lg border-b border-white/10 z-50 transition-all duration-300 overflow-hidden ${
        isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="flex flex-col px-4 sm:px-8 py-4 gap-4 capitalize">
          {links.map((link, index) => (
            <a
              key={index}
              href="#"
              className="text-black text-lg hover:text-gray-600 transition"
              onClick={() => setIsMenuOpen(false)}
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </>
  )
}

export default Navbar



