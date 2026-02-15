import React from 'react';

const Hero = ({ theme }) => {
  const primary = `primary-${theme}`;
  const accent = `accent-${theme}`;

  return (
    <section className={`bg-${primary} py-20 lg:py-32`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center">
          {/* Left Side: Text */}
          <div className="flex-1 text-center lg:text-left mb-12 lg:mb-0">
            <h1 className="text-6xl lg:text-7xl font-bold font-inter text-white mb-6 leading-tight">
              Elevate Your Agency with Userixly
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0">
              Empower your clients, streamline workflows, and scale your agency with our cutting-edge SaaS platform built for digital agencies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className={`bg-${accent} text-black px-8 py-4 rounded-lg font-semibold text-lg hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-${accent}/50`}>
                Start Free Trial
              </button>
              <button className={`border-2 border-${accent} text-${accent} px-8 py-4 rounded-lg font-semibold text-lg hover:bg-${accent} hover:text-black transition-all duration-300`}>
                Watch Demo
              </button>
            </div>
          </div>

          {/* Right Side: Product Card */}
          <div className="flex-1 flex justify-center lg:justify-end">
            <div className="relative">
              <img
                src="https://via.placeholder.com/500x400?text=Product+Mockup"
                alt="Userixly Product Mockup"
                className="w-full max-w-md lg:max-w-lg rounded-lg shadow-xl hover:scale-105 hover:shadow-2xl transition-all duration-300"
              />
              {/* Neon glow effect */}
              <div className={`absolute inset-0 rounded-lg bg-${accent} opacity-0 hover:opacity-30 transition-opacity duration-300 pointer-events-none blur-sm`}></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;