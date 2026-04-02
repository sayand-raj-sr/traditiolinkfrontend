import React, { useState } from 'react';
import { FaUser, FaBars } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import Darkmode from '../pages/Darkmode';

function Header({ scrollToSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-black/50 text-white shadow-2xl fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between p-4">
        
        <div className="flex items-center space-x-3">
          <img 
            src="https://img.freepik.com/premium-vector/kerala-theyyam-vector-illustration_707235-7.jpg" 
            alt="TradiTioLink Logo" 
            className="h-14 w-14 rounded-full border-4 border-white shadow-lg"
          />
          <span className="text-3xl font-extrabold tracking-wider drop-shadow-lg">
            TradiTioLink
          </span>
        </div>

       
        <nav className="hidden md:flex space-x-10 font-semibold text-lg">
          <button onClick={scrollToSection.home} className="hover:text-yellow-200 transition-all duration-300 border-b-2 border-transparent hover:border-yellow-200">Home</button>
          <button onClick={scrollToSection.about} className="hover:text-yellow-200 transition-all duration-300 border-b-2 border-transparent hover:border-yellow-200">About</button>
          <button onClick={scrollToSection.gallery} className="hover:text-yellow-200 transition-all duration-300 border-b-2 border-transparent hover:border-yellow-200">Gallery</button>
          <button onClick={scrollToSection.contact} className="hover:text-yellow-200 transition-all duration-300 border-b-2 border-transparent hover:border-yellow-200">Contact</button>
        </nav>

         <Darkmode/>
        <div className="flex items-center space-x-4">
          <FaUser className="text-2xl cursor-pointer hover:text-yellow-200 transition-colors"/>
          <Link to={'/login'}><button className="bg-green-600 hover:bg-green-700 transition-all px-4 py-2 rounded-lg text-white font-semibold shadow-md">
            Sign In
          </button></Link>
          <FaBars 
            className="text-2xl md:hidden cursor-pointer" 
            onClick={() => setMenuOpen(!menuOpen)} 
          />
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-black/90 shadow-lg w-full px-4 py-6">
          <nav className="flex flex-col space-y-4">
            <button onClick={scrollToSection.home} className="hover:text-yellow-200 font-semibold">Home</button>
            <button onClick={scrollToSection.about} className="hover:text-yellow-200 font-semibold">About</button>
            <button onClick={scrollToSection.gallery} className="hover:text-yellow-200 font-semibold">Gallery</button>
            <button onClick={scrollToSection.contact} className="hover:text-yellow-200 font-semibold">Contact</button>
            <button className="bg-green-600 hover:bg-green-700 transition-all px-4 py-2 rounded-lg text-white font-semibold text-center">
              Sign In
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Header;
