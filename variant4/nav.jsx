import React from 'react';

const Nav = ({ theme }) => {
  const accent = `accent-${theme}`;

  return (
    <nav className="sticky top-0 z-50 bg-secondary shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center items-center py-4">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#" className={`text-2xl font-bold font-inter text-${accent} hover:opacity-80 transition-opacity`}>
              Rixly
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Nav;