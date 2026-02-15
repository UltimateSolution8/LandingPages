import React from 'react';

const Pricing = ({ theme }) => {
  const primary = `primary-${theme}`;
  const accent = `accent-${theme}`;

  return (
    <section id="pricing" className="py-20 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className={`text-4xl lg:text-5xl font-bold font-inter text-${accent} mb-4`}>Choose Your Plan</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">Select the perfect plan for your business needs.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Starter Plan */}
          <div className={`bg-${primary} p-8 rounded-lg text-center hover:bg-opacity-95 transition-colors duration-300`}>
            <h3 className={`text-2xl font-semibold text-${accent} mb-4`}>Starter</h3>
            <div className={`text-5xl font-bold text-${accent} mb-2`}>$9</div>
            <p className="text-gray-600 mb-8">per month</p>
            <ul className="text-left mb-8 space-y-2">
              <li className="flex items-center"><span className={`text-${accent} mr-2`}>✓</span> Up to 5 users</li>
              <li className="flex items-center"><span className={`text-${accent} mr-2`}>✓</span> Basic analytics</li>
              <li className="flex items-center"><span className={`text-${accent} mr-2`}>✓</span> Email support</li>
            </ul>
            <button className={`w-full bg-${accent} text-${primary} py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-colors duration-300`}>
              Get Started
            </button>
          </div>

          {/* Pro Plan - Popular */}
          <div className={`bg-${accent} text-${primary} p-8 rounded-lg text-center relative hover:bg-opacity-95 transition-colors duration-300`}>
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-yellow-400 text-black px-4 py-1 rounded-full text-sm font-semibold">Popular</div>
            <h3 className="text-2xl font-semibold mb-4">Pro</h3>
            <div className="text-5xl font-bold mb-2">$29</div>
            <p className="mb-8">per month</p>
            <ul className="text-left mb-8 space-y-2">
              <li className="flex items-center"><span className="mr-2">✓</span> Up to 50 users</li>
              <li className="flex items-center"><span className="mr-2">✓</span> Advanced analytics</li>
              <li className="flex items-center"><span className="mr-2">✓</span> Priority support</li>
              <li className="flex items-center"><span className="mr-2">✓</span> Advanced integrations</li>
            </ul>
            <button className={`w-full bg-${primary} text-${accent} py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300`}>
              Get Started
            </button>
          </div>

          {/* Enterprise Plan */}
          <div className={`bg-${primary} p-8 rounded-lg text-center hover:bg-opacity-95 transition-colors duration-300`}>
            <h3 className={`text-2xl font-semibold text-${accent} mb-4`}>Enterprise</h3>
            <div className={`text-5xl font-bold text-${accent} mb-2`}>$99</div>
            <p className="text-gray-600 mb-8">per month</p>
            <ul className="text-left mb-8 space-y-2">
              <li className="flex items-center"><span className={`text-${accent} mr-2`}>✓</span> Unlimited users</li>
              <li className="flex items-center"><span className={`text-${accent} mr-2`}>✓</span> Custom analytics</li>
              <li className="flex items-center"><span className={`text-${accent} mr-2`}>✓</span> 24/7 support</li>
              <li className="flex items-center"><span className={`text-${accent} mr-2`}>✓</span> White-label</li>
            </ul>
            <button className={`w-full bg-${accent} text-${primary} py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-colors duration-300`}>
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;