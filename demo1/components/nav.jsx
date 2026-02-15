import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Nav = ({ theme }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const getButtonGradient = () => {
    switch (theme) {
      case 'blue':
        return 'bg-gradient-to-r from-blue-600 to-blue-500';
      case 'teal':
        return 'bg-gradient-to-r from-teal-600 to-teal-500';
      default:
        return 'bg-gradient-to-r from-indigo-600 to-purple-500';
    }
  };

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="fixed top-0 w-full bg-white z-50 border-b border-gray-200 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo - Same as Rixly-Landing */}
          <div className="flex items-center space-x-2 cursor-pointer group">
            <img src="/logo.png" alt="Rixly Logo" className="w-8 h-8" />
            <span className="text-xl font-bold text-gray-900">RIXLY</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <a href="#features" className="text-gray-700 hover:text-gray-900 transition-colors font-inter">Features</a>
            <a href="#pricing" className="text-gray-700 hover:text-gray-900 transition-colors font-inter">Pricing</a>
            <a href="#contact" className="text-gray-700 hover:text-gray-900 transition-colors font-inter">Contact Us</a>
          </div>

          {/* Desktop CTA Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <button className={`${getButtonGradient()} text-white px-6 py-2 rounded-lg font-semibold hover:scale-105 transition-all duration-300 shadow-lg`}>
              Request Demo
            </button>
            <button className={`${getButtonGradient()} text-white px-6 py-2 rounded-lg font-semibold hover:scale-105 transition-all duration-300 shadow-lg`}>
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-gray-900 focus:outline-none p-2"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu - Collapsible with animation */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="flex flex-col space-y-2 pb-4">
            <a href="#features" onClick={closeMenu} className="text-gray-700 hover:text-gray-900 transition-colors font-inter px-2 py-2">Features</a>
            <a href="#pricing" onClick={closeMenu} className="text-gray-700 hover:text-gray-900 transition-colors font-inter px-2 py-2">Pricing</a>
            <a href="#contact" onClick={closeMenu} className="text-gray-700 hover:text-gray-900 transition-colors font-inter px-2 py-2">Contact Us</a>
            <button className={`${getButtonGradient()} text-white px-6 py-2 rounded-lg font-semibold hover:scale-105 transition-all duration-300 shadow-lg mt-2`}>
              Request Demo
            </button>
            <button className={`${getButtonGradient()} text-white px-6 py-2 rounded-lg font-semibold hover:scale-105 transition-all duration-300 shadow-lg mt-2`}>
              Get Started
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Nav;
