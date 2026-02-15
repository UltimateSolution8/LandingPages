import React from 'react';

const Pricing = ({ theme }) => {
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

  return (
    <section id="pricing" className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Pricing</h2>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">Choose a plan that fits your needs and start growing your business with Rixly today.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-1 gap-8 max-w-lg mx-auto">
          {/* Business Growth Plan */}
          <div className={`${getAccentColor()} text-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 text-center relative`}>
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-yellow-400 text-black px-4 py-1 rounded-full text-sm font-semibold">
              67% OFF
            </div>
            <h3 className="text-2xl font-semibold mb-4">Business Growth</h3>
            <div className="flex items-center justify-center gap-2 mb-2">
              <div className="text-2xl font-bold text-white/70 line-through">$50</div>
              <div className="text-5xl font-bold text-white">$16.99</div>
            </div>
            <p className="mb-8 text-white/90">per month</p>
            <ul className="text-left mb-8 space-y-3">
              <li className="flex items-center text-white"><span className="mr-3 text-emerald-300">✓</span> UNLIMITED <strong className="ml-1">100</strong> Posts to view</li>
              <li className="flex items-center text-white"><span className="mr-3 text-emerald-300">✓</span> UNLIMITED <strong className="ml-1">50</strong> keyword matches</li>
              <li className="flex items-center text-white"><span className="mr-3 text-emerald-300">✓</span> UNLIMITED <strong className="ml-1">15</strong> keywords monitored</li>
              <li className="flex items-center text-white"><span className="mr-3 text-emerald-300">✓</span> 2 projects</li>
              <li className="flex items-center text-white"><span className="mr-3 text-emerald-300">✓</span> Daily email notifications</li>
              <li className="flex items-center text-white"><span className="mr-3 text-emerald-300">✓</span> Chat & email support</li>
              <li className="flex items-center text-white"><span className="mr-3 text-emerald-300">✓</span> Detailed Basic reports</li>
            </ul>
            <button className="w-full bg-white text-gray-900 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
