'use client';

import React, { useState, useEffect } from 'react';
import Nav from './nav';
import Hero from './hero';
import Features from './features';
import Pricing from './pricing';
import Footer from './footer';

const Variant4 = () => {
  const [theme, setTheme] = useState('default');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div className="font-inter">
      {/* Theme Switcher */}
      <div className="fixed top-4 right-4 z-50 flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
        <button
          onClick={() => setTheme('default')}
          className={`px-3 py-2 rounded-lg font-semibold transition-colors text-sm ${theme === 'default' ? 'bg-gray-900 text-white' : 'bg-gray-200 text-gray-900'}`}
          aria-label="Switch to default theme"
        >
          Default
        </button>
        <button
          onClick={() => setTheme('blue')}
          className={`px-3 py-2 rounded-lg font-semibold transition-colors text-sm ${theme === 'blue' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-900'}`}
          aria-label="Switch to cool blue theme"
        >
          Blue
        </button>
        <button
          onClick={() => setTheme('teal')}
          className={`px-3 py-2 rounded-lg font-semibold transition-colors text-sm ${theme === 'teal' ? 'bg-teal-600 text-white' : 'bg-gray-200 text-gray-900'}`}
          aria-label="Switch to warm teal theme"
        >
          Teal
        </button>
      </div>

      <Nav />
      <Hero />
      <Features />
      <Pricing />
      <Footer />
    </div>
  );
};

export default Variant4;
