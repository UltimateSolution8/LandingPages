import React from 'react';

const Hero = ({ theme }) => {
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

  const getAccentColor = () => {
    switch (theme) {
      case 'blue':
        return 'bg-blue-600';
      case 'teal':
        return 'bg-teal-600';
      default:
        return 'bg-emerald-500';
    }
  };

  return (
    <section className={`${getPrimaryColor()} pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Left Side: Text */}
          <div className="flex-1 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-block mb-6">
              <span className="bg-white/10 text-white px-4 py-2 rounded-full text-sm font-medium">
                AI-Powered Reddit Intelligence
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Turn Reddit into your growth engine
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0">
              AI-powered monitoring, smart keyword tracking, and automated comment suggestions that turn Reddit conversations into real business opportunities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className={`${getAccentColor()} text-white px-8 py-4 rounded-lg font-semibold text-lg hover:scale-105 transition-all duration-300 shadow-lg`}>
                Get Started
              </button>
            </div>
          </div>

          {/* Right Side: Product Card */}
          <div className="flex-1 flex justify-center lg:justify-end w-full">
            <div className="relative w-full max-w-md lg:max-w-lg">
              <div className="w-full rounded-lg shadow-xl hover:scale-105 hover:shadow-2xl transition-all duration-300 overflow-hidden bg-white">
                <div className="p-8">
                  <div className="space-y-4">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    <div className="h-32 bg-gradient-to-br from-gray-100 to-gray-50 rounded-lg"></div>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="h-16 bg-gradient-to-br from-indigo-100 to-indigo-50 rounded"></div>
                      <div className="h-16 bg-gradient-to-br from-indigo-100 to-indigo-50 rounded"></div>
                      <div className="h-16 bg-gradient-to-br from-indigo-100 to-indigo-50 rounded"></div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Glow effect */}
              <div className="absolute inset-0 rounded-lg bg-indigo-600 opacity-0 hover:opacity-30 transition-opacity duration-300 pointer-events-none blur-sm"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
