import React from 'react';

const Pricing = ({ theme }) => {
  const primary = `primary-${theme}`;
  const secondary = `secondary-${theme}`;
  const accent = `accent-${theme}`;

  return (
    <section id="pricing" className={`py-20 bg-${secondary}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold font-inter text-white mb-4">Choose Your Plan</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">Select the perfect plan for your agency needs. Upgrade or downgrade at any time.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Starter Plan */}
          <div className={`bg-${primary} p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 text-center`}>
            <h3 className="text-3xl font-semibold text-white mb-4">Starter</h3>
            <div className={`text-6xl font-bold text-${accent} mb-2`}>$19</div>
            <p className="text-gray-400 mb-8">per month</p>
            <ul className="text-left mb-8 space-y-2">
              <li className="flex items-center"><span className={`text-${accent} mr-2`}>✓</span> Up to 10 clients</li>
              <li className="flex items-center"><span className={`text-${accent} mr-2`}>✓</span> Basic project tracking</li>
              <li className="flex items-center"><span className={`text-${accent} mr-2`}>✓</span> Email support</li>
              <li className="flex items-center"><span className="text-gray-500 mr-2">✗</span> Advanced reporting</li>
            </ul>
            <button className={`w-full bg-${accent} text-black py-3 rounded-lg font-semibold hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-${accent}/50`}>
              Get Started
            </button>
          </div>

          {/* Pro Plan - Popular */}
          <div className={`bg-${accent} text-black p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 text-center relative`}>
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-yellow-400 text-black px-4 py-1 rounded-full text-sm font-semibold">Most Popular</div>
            <h3 className="text-3xl font-semibold mb-4">Pro</h3>
            <div className="text-6xl font-bold mb-2">$49</div>
            <p className="mb-8">per month</p>
            <ul className="text-left mb-8 space-y-2">
              <li className="flex items-center"><span className="mr-2">✓</span> Up to 100 clients</li>
              <li className="flex items-center"><span className="mr-2">✓</span> Advanced project management</li>
              <li className="flex items-center"><span className="mr-2">✓</span> Priority support</li>
              <li className="flex items-center"><span className="mr-2">✓</span> Custom integrations</li>
            </ul>
            <button className={`w-full bg-black text-${accent} py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-300`}>
              Get Started
            </button>
          </div>

          {/* Enterprise Plan */}
          <div className={`bg-${primary} p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 text-center`}>
            <h3 className="text-3xl font-semibold text-white mb-4">Enterprise</h3>
            <div className={`text-6xl font-bold text-${accent} mb-2`}>$149</div>
            <p className="text-gray-400 mb-8">per month</p>
            <ul className="text-left mb-8 space-y-2">
              <li className="flex items-center"><span className={`text-${accent} mr-2`}>✓</span> Unlimited clients</li>
              <li className="flex items-center"><span className={`text-${accent} mr-2`}>✓</span> White-label platform</li>
              <li className="flex items-center"><span className={`text-${accent} mr-2`}>✓</span> 24/7 dedicated support</li>
              <li className="flex items-center"><span className={`text-${accent} mr-2`}>✓</span> API access</li>
            </ul>
            <button className={`w-full bg-${accent} text-black py-3 rounded-lg font-semibold hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-${accent}/50`}>
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;