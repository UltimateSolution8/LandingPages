import React from 'react';

const Hero = ({ theme }) => {
  const getGradient = () => {
    switch (theme) {
      case 'blue':
        return 'bg-gradient-to-r from-blue-600 to-blue-400';
      case 'teal':
        return 'bg-gradient-to-r from-teal-600 to-teal-400';
      default:
        return 'bg-gradient-to-r from-indigo-600 to-purple-500';
    }
  };

  const getAccentColor = () => {
    switch (theme) {
      case 'blue':
        return 'bg-blue-700';
      case 'teal':
        return 'bg-teal-700';
      default:
        return 'bg-gray-900';
    }
  };

  return (
    <section className={`${getGradient()} py-20 lg:py-32`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center">
          {/* Left Side: Text */}
          <div className="flex-1 text-center lg:text-left mb-12 lg:mb-0">
            {/* Badge */}
            <div className="inline-block mb-6">
              <span className="bg-white/20 text-white px-4 py-2 rounded-full text-sm font-medium">
                AI-Powered Reddit Intelligence
              </span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Turn Reddit into your growth engine
            </h1>
            <p className="text-xl text-white/90 mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0">
              AI-powered monitoring, smart keyword tracking, and automated comment suggestions that turn Reddit conversations into real business opportunities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className={`${getAccentColor()} text-white px-8 py-4 rounded-lg font-semibold text-lg hover:opacity-90 hover:scale-105 transition-all duration-300 shadow-lg`}>
                Get Started
              </button>
            </div>
          </div>

          {/* Right Side: Product Card */}
          <div className="flex-1 flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-full max-w-md lg:max-w-lg bg-white rounded-lg shadow-2xl p-8 hover:scale-105 hover:shadow-3xl transition-all duration-300">
                <div className="space-y-4">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  <div className="grid grid-cols-3 gap-4 mt-6">
                    <div className="h-20 bg-gradient-to-br from-blue-100 to-blue-50 rounded-lg"></div>
                    <div className="h-20 bg-gradient-to-br from-purple-100 to-purple-50 rounded-lg"></div>
                    <div className="h-20 bg-gradient-to-br from-pink-100 to-pink-50 rounded-lg"></div>
                  </div>
                  <div className="h-32 bg-gradient-to-r from-gray-100 to-gray-50 rounded-lg mt-4"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
