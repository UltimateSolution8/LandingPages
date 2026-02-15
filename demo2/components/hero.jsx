import React from 'react';

const Hero = ({ theme }) => {
  const primary = `primary-${theme}`;
  const accent = `accent-${theme}`;

  return (
    <section className={`bg-${primary} py-16 lg:py-24`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-block mb-6">
          <span className="bg-white/10 text-gray-900 px-4 py-2 rounded-full text-sm font-medium">
            AI-Powered Reddit Intelligence
          </span>
        </div>
        <h1 className="text-4xl lg:text-5xl font-bold font-inter text-gray-900 mb-6 leading-tight">
          Turn Reddit into your growth engine
        </h1>
        <p className="text-xl text-gray-700 mb-4 leading-relaxed max-w-2xl mx-auto font-semibold">
          AI-powered monitoring, smart keyword tracking, and automated comment suggestions
        </p>
        <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto">
          AI-powered monitoring, smart keyword tracking, and automated comment suggestions that turn Reddit conversations into real business opportunities.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className={`bg-${accent} text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-opacity-90 hover:scale-105 transition-all duration-300 shadow-lg`}>
            Get Started
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
