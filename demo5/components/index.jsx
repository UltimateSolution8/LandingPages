'use client';

import React, { useState, useEffect } from 'react';
import Nav from './nav';
import Hero from './hero';
import Features from './features';
import Pricing from './pricing';
import Footer from './footer';

const Variant5 = () => {
  const [theme, setTheme] = useState('default');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div className="font-inter">
      {/* Theme Switcher */}
      <div className="fixed top-4 right-4 z-50 flex space-x-2">
        <button
          type="button"
          onClick={() => setTheme('default')}
          className={`px-4 py-2 rounded-lg font-semibold transition-colors ${theme === 'default' ? 'bg-gray-900 text-white' : 'bg-gray-200 text-gray-900'}`}
          aria-label="Switch to default theme"
        >
          Default
        </button>
        <button
          type="button"
          onClick={() => setTheme('blue')}
          className={`px-4 py-2 rounded-lg font-semibold transition-colors ${theme === 'blue' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-900'}`}
          aria-label="Switch to cool blue theme"
        >
          Blue
        </button>
        <button
          type="button"
          onClick={() => setTheme('teal')}
          className={`px-4 py-2 rounded-lg font-semibold transition-colors ${theme === 'teal' ? 'bg-teal-600 text-white' : 'bg-gray-200 text-gray-900'}`}
          aria-label="Switch to warm teal theme"
        >
          Teal
        </button>
      </div>

      <Nav theme={theme} />
      <Hero theme={theme} />
      <Features theme={theme} />
      <Pricing theme={theme} />
      <Footer theme={theme} />
    </div>
  );
};

export default Variant5;
