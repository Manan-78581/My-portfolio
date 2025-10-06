import React from 'react';

const Header = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-portfolio-bg-light/60 backdrop-blur-md py-4">
      <nav className="max-w-7xl mx-auto px-4 flex justify-between items-center text-portfolio-text">
        {/* Logo/Site Title */}
        <div className="text-2xl font-bold text-portfolio-accent">
          CodeWithManan
        </div>

        {/* Navigation Links */}
        <ul className="hidden md:flex space-x-6">
          <li>
            <a
              href="#home"
              className="relative text-lg font-medium transition-colors group hover:text-portfolio-accent"
            >
              Home
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-portfolio-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"></span>
            </a>
          </li>
          <li>
            <a
              href="#about"
              className="relative text-lg font-medium transition-colors group hover:text-portfolio-accent"
            >
              About
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-portfolio-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"></span>
            </a>
          </li>
          <li>
            <a
              href="#services"
              className="relative text-lg font-medium transition-colors group hover:text-portfolio-accent"
            >
              Services
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-portfolio-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"></span>
            </a>
          </li>
          <li>
            <a
              href="#projects"
              className="relative text-lg font-medium transition-colors group hover:text-portfolio-accent"
            >
              Projects
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-portfolio-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"></span>
            </a>
          </li>
          <li>
            <a
              href="#skills"
              className="relative text-lg font-medium transition-colors group hover:text-portfolio-accent"
            >
              Skills
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-portfolio-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"></span>
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className="relative text-lg font-medium transition-colors group hover:text-portfolio-accent"
            >
              Contact
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-portfolio-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"></span>
            </a>
          </li>
        </ul>

        {/* You might want to add a mobile menu/hamburger icon here */}
        <div className="md:hidden">
            {/* Placeholder for mobile menu icon, e.g., a simple SVG or icon library */}
            <svg className="w-8 h-8 text-portfolio-text cursor-pointer" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
        </div>
      </nav>
    </header>
  );
};

export default Header;
