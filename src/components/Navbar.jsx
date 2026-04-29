import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from './EaartLogofull-removebg-preview.png';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/About' },
  { label: 'Contact', path: '/Contact' },
];

const Navbar = () => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 w-full z-50 bg-black/20 backdrop-blur-xs border-b border-white/10 shadow-lg transition-all duration-300">
      <div className="w-full px-6 md:px-15 h-20 flex items-center justify-between max-w-7xl mx-auto">

        {/* Brand */}
        <div className="flex items-center gap-3">
          <img src={logo} alt="Logo" className="h-15 w-auto" />
          <span className="text-white font-semibold text-lg tracking-wide">
            EART Technologies
          </span>
        </div>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-20 text-white font-medium list-none m-0 p-0">
          {navLinks.map(({ label, path }) => (
            <li key={path}>
              <Link
                to={path}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200
                  ${location.pathname === path
                    ? 'text-white bg-white/10'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                  }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Hamburger (mobile) */}
        <button
          className="md:hidden flex flex-col justify-between w-6 h-5 bg-transparent border-none cursor-pointer p-0"
          onClick={() => setMenuOpen(prev => !prev)}
          aria-label="Toggle navigation"
        >
          <span className={`block h-0.5 bg-white/80 rounded transition-all duration-300 ${menuOpen ? 'translate-y-2.5 rotate-45' : ''}`} />
          <span className={`block h-0.5 bg-white/80 rounded transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block h-0.5 bg-white/80 rounded transition-all duration-300 ${menuOpen ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <ul className="md:hidden list-none m-0 px-4 pb-4 flex flex-col gap-1 bg-black/40 backdrop-blur-sm">
          {navLinks.map(({ label, path }) => (
            <li key={path}>
              <Link
                to={path}
                onClick={() => setMenuOpen(false)}
                className={`block px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200
                  ${location.pathname === path
                    ? 'text-white bg-white/10'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                  }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
