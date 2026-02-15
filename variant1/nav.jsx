import React from 'react';

const Nav = ({ theme }) => {
  const primaryStart = `primary-${theme}-start`;
  const primaryEnd = `primary-${theme}-end`;
  const accent = `accent-${theme}`;

  return (
    <nav className="sticky top-0 z-50 bg-secondary shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#" className="text-2xl font-bold font-inter text-gray-900 hover:text-gray-700 transition-colors">
              Rixly
            </a>
          </div>

          {/* Menu Links - Hidden on mobile, shown on lg+ */}
          <div className="hidden lg:flex space-x-8">
            <a href="#features" className="text-gray-700 hover:text-gray-900 transition-colors font-inter">Features</a>
            <a href="#pricing" className="text-gray-700 hover:text-gray-900 transition-colors font-inter">Pricing</a>
            <a href="#about" className="text-gray-700 hover:text-gray-900 transition-colors font-inter">About</a>
            <a href="#contact" className="text-gray-700 hover:text-gray-900 transition-colors font-inter">Contact</a>
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex">
            <button className={`bg-gradient-to-r from-${primaryStart} to-${primaryEnd} text-${accent} px-6 py-2 rounded-lg font-semibold hover:scale-105 transition-transform duration-300 shadow-md`}>
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button className="text-gray-700 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-gray-500">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu - Collapsible */}
        <div className="lg:hidden pb-4">
          <div className="flex flex-col space-y-2">
            <a href="#features" className="text-gray-700 hover:text-gray-900 transition-colors font-inter">Features</a>
            <a href="#pricing" className="text-gray-700 hover:text-gray-900 transition-colors font-inter">Pricing</a>
            <a href="#about" className="text-gray-700 hover:text-gray-900 transition-colors font-inter">About</a>
            <a href="#contact" className="text-gray-700 hover:text-gray-900 transition-colors font-inter">Contact</a>
            <button className={`bg-gradient-to-r from-${primaryStart} to-${primaryEnd} text-${accent} px-6 py-2 rounded-lg font-semibold hover:scale-105 transition-transform duration-300 shadow-md mt-2`}>
              Get Started
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Nav;