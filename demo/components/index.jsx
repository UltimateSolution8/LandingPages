'use client';

import React, { useState } from 'react';
import Nav from './nav';
import Hero from './hero';
import Features from './features';
import Pricing from './pricing';
import Footer from './footer';

const Variant1 = () => {
  const [theme, setTheme] = useState('default');

  const getPrimaryColor = () => {
    switch (theme) {
      case 'blue':
        return 'bg-blue-900';
      case 'teal':
        return 'bg-teal-900';
      default:
        return 'bg-gray-900';
    }
  };

  return (
    <div className={`min-h-screen ${getPrimaryColor()} overflow-x-hidden`}>
      {/* Theme Switcher */}
      <div className="fixed top-20 right-4 z-40 flex flex-col sm:flex-row gap-2">
        <button
          onClick={() => setTheme('default')}
          className={`px-4 py-2 rounded-lg font-semibold transition-colors ${theme === 'default' ? 'bg-gray-700 text-white' : 'bg-gray-600 text-gray-200'}`}
          aria-label="Switch to default theme"
        >
          Default
        </button>
        <button
          onClick={() => setTheme('blue')}
          className={`px-4 py-2 rounded-lg font-semibold transition-colors ${theme === 'blue' ? 'bg-blue-600 text-white' : 'bg-blue-800 text-blue-200'}`}
          aria-label="Switch to cool blue theme"
        >
          Blue
        </button>
        <button
          onClick={() => setTheme('teal')}
          className={`px-4 py-2 rounded-lg font-semibold transition-colors ${theme === 'teal' ? 'bg-teal-600 text-white' : 'bg-teal-800 text-teal-200'}`}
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

export default Variant1;
