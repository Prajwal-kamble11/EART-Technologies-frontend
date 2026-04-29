import React from 'react';
import BackgroundImage from './BackgroundImage';

const BackgroundLayout = ({ children, isFixed = true, mounted = true, className = '' }) => {
  const positionClass = isFixed ? 'fixed' : 'absolute';
  
  return (
    <div className={`relative min-h-screen ${className}`}>
      {/* Background Section */}
      <div className={`${positionClass} inset-0 z-0 bg-black`}>
        <div className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${mounted ? 'opacity-100' : 'opacity-0'}`}>
          <BackgroundImage />
        </div>

        {/* Intricate Overlay Gradients for Premium Look */}
        <div className='absolute inset-0 bg-gradient-to-br from-black/60 via-black/30 to-black/60'></div>
        <div className='absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_100%)] opacity-40'></div>
      </div>
      
      {/* Main Content */}
      {children}
    </div>
  );
};

export default BackgroundLayout;
