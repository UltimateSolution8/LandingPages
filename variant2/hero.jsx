import React from 'react';

const Hero = ({ theme }) => {
  const primary = `primary-${theme}`;
  const accent = `accent-${theme}`;

  return (
    <section className={`bg-${primary} py-16 lg:py-24`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl lg:text-5xl font-bold font-inter text-gray-900 mb-6 leading-tight">
          Enterprise-Grade Market Intelligence
        </h1>
        <p className="text-lg text-gray-700 mb-8 leading-relaxed max-w-2xl mx-auto">
          Unlock the power of analytics to make informed decisions, optimize performance, and drive unparalleled growth for your business.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className={`bg-${accent} text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-opacity-90 hover:scale-105 transition-all duration-300 shadow-lg`}>
            Start Free Trial
          </button>
          <button className="border-2 border-gray-900 text-gray-900 px-8 py-3 rounded-lg font-semibold text-lg hover:bg-gray-900 hover:text-white transition-all duration-300">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;