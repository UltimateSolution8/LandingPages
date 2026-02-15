import React from 'react';

const Hero = ({ theme }) => {
  const primary = `primary-${theme}`;
  const accent = `accent-${theme}`;

  return (
    <section className={`bg-${primary} py-20 lg:py-32`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Minimal Icon */}
        <div className="mb-8">
          <svg
            className={`w-16 h-16 mx-auto text-${accent} opacity-80`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M13 10V3L4 14h7v7l9-11h-7z"
            />
          </svg>
        </div>

        {/* Headline */}
        <h1 className={`text-5xl lg:text-6xl xl:text-7xl font-bold font-inter text-${accent} mb-6 leading-tight`}>
          Transform Your Business
        </h1>

        {/* Subtext */}
        <p className="text-xl text-gray-600 mb-12 leading-relaxed max-w-2xl mx-auto">
          Streamline operations, boost productivity, and drive growth with our intuitive SaaS platform.
        </p>

        {/* Large CTA */}
        <div>
          <button className={`bg-${accent} text-${primary} px-12 py-5 rounded-lg font-semibold text-xl hover:bg-opacity-90 hover:scale-105 transition-all duration-300 shadow-lg focus:outline-none focus:ring-4 focus:ring-${accent} focus:ring-opacity-50`}>
            Get Started
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;