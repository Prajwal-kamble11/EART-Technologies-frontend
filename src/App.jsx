import React, { useState, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Navbar from './components/Navbar'

const App = () => {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [transitionStage, setTransitionStage] = useState('fadeIn');

  useEffect(() => {
    // When the route changes, start fading out the current page
    if (location.pathname !== displayLocation.pathname) {
      setTransitionStage('fadeOut');
      
      // Wait for the fade out to finish before rendering the new page
      setTimeout(() => {
        setDisplayLocation(location); // Render new page
        setTransitionStage('fadeIn'); // Start fading new page in
        window.scrollTo(0, 0); // Ensure the user starts at the top of the new page
      }, 300); // Match this with your duration-300
    }
  }, [location, displayLocation]);

  return (
    <div className="bg-black min-h-screen">
      {/* Navigation sits above the transitions so it never blinks */}
      <Navbar />
      
      {/* Wrap the routes in an animating div */}
      <div 
        className={`transition-opacity duration-300 ease-in-out ${
          transitionStage === 'fadeIn' ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* Pass the delayed displayLocation so the old component lingers during fade out */}
        <Routes location={displayLocation}>
          <Route path='/' element={<Home />}/>
          <Route path='/About' element={<About />}/>
          <Route path='/Contact' element={<Contact />}/>
        </Routes>
      </div>
    </div>
  )
}

export default App