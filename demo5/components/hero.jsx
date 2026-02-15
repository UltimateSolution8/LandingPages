'use client';

import React from 'react';

const Hero = ({ theme }) => {
  return (
    <section className="bg-primary py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center">
          {/* Left Side: Text */}
          <div className="flex-1 text-center lg:text-left mb-12 lg:mb-0">
            {/* Badge */}
            <div className="inline-block mb-6">
              <span className="bg-accent/20 text-accent px-4 py-2 rounded-full text-sm font-medium">
                AI-Powered Reddit Intelligence
              </span>
            </div>
            <h1 className="text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Turn Reddit into your growth engine
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0">
              AI-powered monitoring, smart keyword tracking, and automated comment suggestions that turn Reddit conversations into real business opportunities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button type="button" className="bg-accent text-black px-8 py-4 rounded-lg font-semibold text-lg hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-accent/50">
                Get Started
              </button>
            </div>
          </div>

          {/* Right Side: Product Card */}
          <div className="flex-1 flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-full max-w-md lg:max-w-lg rounded-lg shadow-xl hover:scale-105 hover:shadow-2xl transition-all duration-300 overflow-hidden bg-secondary">
                <div className="p-8">
                  <div className="space-y-4">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    <div className="h-32 bg-gradient-to-br from-gray-100 to-gray-50 rounded-lg"></div>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="h-16 bg-gradient-to-br from-accent/20 to-accent/10 rounded"></div>
                      <div className="h-16 bg-gradient-to-br from-accent/20 to-accent/10 rounded"></div>
                      <div className="h-16 bg-gradient-to-br from-accent/20 to-accent/10 rounded"></div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Neon glow effect */}
              <div className="absolute inset-0 rounded-lg bg-accent opacity-0 hover:opacity-30 transition-opacity duration-300 pointer-events-none blur-sm"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
