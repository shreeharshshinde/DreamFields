import React, { useState } from 'react';
import logo from '../assets/img/logo.png'; // Importing the logo image
import CButton from './Common/CButton';
import { FaBars, FaTimes } from 'react-icons/fa'; // Importing icons for menu and close

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Close menu when clicking links
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  const NavLink = ({ href, children }) => (
    <a
      href={href}
      onClick={closeMenu}
      className="relative group text-text-main font-semibold text-lg transition-colors hover:text-primary"
    >
      {children}
      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
    </a>
  );

  return (
    <header className="fixed top-0 w-full z-50 transition-all duration-300">
      {/* Glassmorphism Container */}
      <div className="mx-4 mt-4 rounded-2xl bg-white/70 backdrop-blur-md border border-white/40 shadow-glass">
        <div className="container mx-auto px-6 py-3 flex items-center justify-between">

          {/* Logo */}
          <a href="#hero" className="flex items-center space-x-3 group">
            <div className="relative">
              <img src={logo} alt="DreamFields Logo" className="h-10 w-10 transform transition-transform group-hover:rotate-12" />
              <div className="absolute inset-0 bg-primary/20 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            <h1 className="font-heading text-2xl text-primary-dark tracking-wide pt-1">DreamFields</h1>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <NavLink href="#hero">Home</NavLink>
            <NavLink href="#about">About</NavLink>
            <NavLink href="#features">Features</NavLink>
            <NavLink href="#contact">Contact</NavLink>
            <div className="pl-4 border-l border-gray-200">
              <CButton text={"Start Adventure"} link={"/dashboard"} color={true} />
            </div>
          </nav>

          {/* Mobile Menu Icon */}
          <div className="lg:hidden text-2xl text-primary cursor-pointer p-2 rounded-lg hover:bg-primary/5 transition-colors" onClick={toggleMenu}>
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <div className={`lg:hidden fixed inset-x-4 top-24 rounded-2xl bg-white/90 backdrop-blur-xl border border-white/50 shadow-2xl overflow-hidden transition-all duration-300 origin-top transform ${isMenuOpen ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0'}`}>
        <div className="flex flex-col p-6 space-y-4 items-center text-center">
          <a href="#hero" onClick={closeMenu} className="w-full py-2 text-lg font-bold text-gray-800 hover:text-primary hover:bg-primary/5 rounded-xl transition-all">Home</a>
          <a href="#about" onClick={closeMenu} className="w-full py-2 text-lg font-bold text-gray-800 hover:text-primary hover:bg-primary/5 rounded-xl transition-all">About</a>
          <a href="#features" onClick={closeMenu} className="w-full py-2 text-lg font-bold text-gray-800 hover:text-primary hover:bg-primary/5 rounded-xl transition-all">Features</a>
          <a href="#contact" onClick={closeMenu} className="w-full py-2 text-lg font-bold text-gray-800 hover:text-primary hover:bg-primary/5 rounded-xl transition-all">Contact Us</a>
          <div className="pt-4 w-full flex justify-center border-t border-gray-100">
            <CButton text={"Start Adventure"} link={"/dashboard"} color={true} />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
