import React from 'react';

const Hero = ({ theme }) => {
  const primaryStart = `primary-${theme}-start`;
  const primaryEnd = `primary-${theme}-end`;
  const accent = `accent-${theme}`;

  return (
    <section className={`bg-gradient-to-r from-${primaryStart} to-${primaryEnd} py-20 lg:py-32`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center">
          {/* Left Side: Text */}
          <div className="flex-1 text-center lg:text-left mb-12 lg:mb-0">
            <h1 className="text-6xl lg:text-7xl font-bold font-inter text-gray-900 mb-6 leading-tight">
              Turn Data into Your Growth Engine
            </h1>
            <p className="text-xl text-gray-700 mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0">
              Streamline your operations, boost productivity, and drive growth with our intuitive SaaS platform designed for modern teams.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className={`bg-${accent} text-secondary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-opacity-90 hover:scale-105 transition-all duration-300 shadow-lg`}>
                Start Free Trial
              </button>
              <button className="border-2 border-gray-900 text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-900 hover:text-secondary transition-all duration-300">
                Watch Demo
              </button>
            </div>
          </div>

          {/* Right Side: Product Card */}
          <div className="flex-1 flex justify-center lg:justify-end">
            <div className="relative">
              <img
                src="product-mockup.png"
                alt="Userixly Product Mockup"
                className="w-full max-w-md lg:max-w-lg rounded-lg shadow-xl hover:scale-105 hover:shadow-2xl transition-all duration-300"
              />
              {/* Subtle glow effect on hover */}
              <div className={`absolute inset-0 rounded-lg bg-${accent} opacity-0 hover:opacity-20 transition-opacity duration-300 pointer-events-none`}></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;