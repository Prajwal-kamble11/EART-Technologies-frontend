import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import BackgroundLayout from '../components/BackgroundLayout';

const Home = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Trigger the enter animations right after the component mounts
    setMounted(true);
  }, []);

  return (
    <BackgroundLayout isFixed={false} mounted={mounted} className="overflow-hidden flex flex-col items-center justify-center">
      {/* Main Content Box */}
      <div className='relative z-10 w-full max-w-7xl px-6 md:px-12 flex flex-col items-center justify-center'>

        {/* Text Area with Staggered Fade Up Animations using Tailwind Transitions */}
        <div className='flex flex-col items-center justify-center text-center w-full max-w-4xl mx-auto'>

          {/* Main Title */}
          <h1 className={`text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold uppercase mb-6 tracking-tight transition-all duration-1000 delay-200 ease-out transform ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <span className='text-white'>EART </span>
            {/* Note: since gradient shifting requires keyframes, replacing with a beautiful static text gradient */}
            <span className='text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-600'>
              Technologies
            </span>
          </h1>

          {/* Subtitle / Description */}
          <p className={`text-base sm:text-lg md:text-xl font-light text-gray-300 max-w-2xl mx-auto leading-relaxed font-sans transition-all duration-1000 delay-[400ms] ease-out transform ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            We are a technology-driven company providing cutting-edge <strong className='text-white font-medium'>Embedded IoT development</strong>, <strong className='text-white font-medium'>PCB design</strong>, and innovative hardware solutions for businesses worldwide.
          </p>

          {/* Call to Action Buttons */}
          <div className={`mt-10 flex flex-col sm:flex-row items-center justify-center gap-5 transition-all duration-1000 delay-[600ms] ease-out transform ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>

            {/* Primary Button */}
            <Link to="/About" className='group relative inline-flex items-center justify-center px-8 py-3.5 text-base font-bold text-black transition-all duration-300 bg-yellow-400 rounded-full hover:bg-yellow-300 focus:outline-none focus:ring-4 focus:ring-yellow-400/50'>
              <span className='absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-black pointer-events-none'></span>
              Explore Our Vision
              <svg className='w-5 h-5 ml-2 -mr-1 transition-transform duration-300 group-hover:translate-x-1' fill='none' stroke='currentColor' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'><path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M13 7l5 5m0 0l-5 5m5-5H6'></path></svg>
            </Link>

            {/* Secondary Button */}
            <Link to="/Contact" className='inline-flex items-center justify-center px-8 py-3.5 text-base font-medium text-white transition-all duration-300 border border-white/20 bg-white/5 backdrop-blur-md rounded-full hover:bg-white/10 hover:border-white/40 focus:outline-none focus:ring-4 focus:ring-white/20'>
              Contact Us
            </Link>
          </div>

        </div>
      </div>
    </BackgroundLayout>
  );
};

export default Home;