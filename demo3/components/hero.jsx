import React from 'react';

const Hero = ({ theme }) => {
  const getAccentColor = () => {
    switch (theme) {
      case 'blue':
        return 'bg-blue-600';
      case 'teal':
        return 'bg-teal-600';
      default:
        return 'bg-indigo-600';
    }
  };

  const getGradient = () => {
    switch (theme) {
      case 'blue':
        return 'bg-gradient-to-br from-blue-900 via-blue-700 to-blue-500';
      case 'teal':
        return 'bg-gradient-to-br from-teal-900 via-teal-700 to-teal-500';
      default:
        return 'bg-gradient-to-br from-indigo-900 via-indigo-700 to-purple-500';
    }
  };

  return (
    <section className={`relative min-h-screen flex items-center justify-center overflow-hidden ${getGradient()}`}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      {/* Frosted Glass Overlay Card */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white/20 backdrop-blur-md rounded-2xl p-8 md:p-12 shadow-2xl border border-white/30">
          <div className="text-center">
            {/* Badge */}
            <div className="inline-block mb-6">
              <span className="bg-white/20 text-white px-4 py-2 rounded-full text-sm font-medium">
                AI-Powered Reddit Intelligence
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Turn Reddit into your growth engine
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed max-w-2xl mx-auto">
              AI-powered monitoring, smart keyword tracking, and automated comment suggestions that turn Reddit conversations into real business opportunities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className={`${getAccentColor()} text-white px-8 py-4 rounded-lg font-semibold text-lg hover:opacity-90 hover:scale-105 transition-all duration-300 shadow-lg`}>
                Get Started
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
