import React from 'react';

const Features = ({ theme }) => {
  const primary = `primary-${theme}`;
  const secondary = `secondary-${theme}`;
  const accent = `accent-${theme}`;

  return (
    <section id="features" className={`py-20 bg-${secondary}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Why It Matters - 3 Column Stats */}
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold font-inter text-white mb-12">Why It Matters</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className={`bg-${primary} p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300`}>
              <div className={`text-6xl font-bold text-${accent} mb-4`}>500+</div>
              <p className="text-xl text-gray-300">Agencies Empowered</p>
            </div>
            <div className={`bg-${primary} p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300`}>
              <div className={`text-6xl font-bold text-${accent} mb-4`}>99.9%</div>
              <p className="text-xl text-gray-300">Client Satisfaction</p>
            </div>
            <div className={`bg-${primary} p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300`}>
              <div className={`text-6xl font-bold text-${accent} mb-4`}>24/7</div>
              <p className="text-xl text-gray-300">Dedicated Support</p>
            </div>
          </div>
        </div>

        {/* Features - 4 Card Grid */}
        <div className="mb-20">
          <h2 className="text-5xl font-bold font-inter text-white text-center mb-12">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className={`bg-${primary} p-6 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 text-center`}>
              <img src="https://via.placeholder.com/64x64?text=Icon" alt="Client Management Icon" className="w-16 h-16 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-white mb-2">Client Management</h3>
              <p className="text-gray-300">Streamline client relationships and project tracking.</p>
            </div>
            <div className={`bg-${primary} p-6 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 text-center`}>
              <img src="https://via.placeholder.com/64x64?text=Icon" alt="Collaboration Icon" className="w-16 h-16 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-white mb-2">Team Collaboration</h3>
              <p className="text-gray-300">Enhance productivity with integrated collaboration tools.</p>
            </div>
            <div className={`bg-${primary} p-6 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 text-center`}>
              <img src="https://via.placeholder.com/64x64?text=Icon" alt="Automation Icon" className="w-16 h-16 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-white mb-2">Workflow Automation</h3>
              <p className="text-gray-300">Automate repetitive tasks and focus on creativity.</p>
            </div>
            <div className={`bg-${primary} p-6 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 text-center`}>
              <img src="https://via.placeholder.com/64x64?text=Icon" alt="Reporting Icon" className="w-16 h-16 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-white mb-2">Advanced Reporting</h3>
              <p className="text-gray-300">Generate insightful reports for better decision-making.</p>
            </div>
          </div>
        </div>

        {/* How It Works - Numbered Steps */}
        <div className="mb-20">
          <h2 className="text-5xl font-bold font-inter text-white text-center mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className={`w-16 h-16 bg-${accent} text-black rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4`}>1</div>
              <h3 className="text-2xl font-semibold text-white mb-2">Onboard Clients</h3>
              <p className="text-gray-300">Easily add and manage client profiles and projects.</p>
            </div>
            <div className="text-center">
              <div className={`w-16 h-16 bg-${accent} text-black rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4`}>2</div>
              <h3 className="text-2xl font-semibold text-white mb-2">Assign Tasks</h3>
              <p className="text-gray-300">Delegate work efficiently with our task management system.</p>
            </div>
            <div className="text-center">
              <div className={`w-16 h-16 bg-${accent} text-black rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4`}>3</div>
              <h3 className="text-2xl font-semibold text-white mb-2">Track Progress</h3>
              <p className="text-gray-300">Monitor project timelines and milestones in real-time.</p>
            </div>
            <div className="text-center">
              <div className={`w-16 h-16 bg-${accent} text-black rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4`}>4</div>
              <h3 className="text-2xl font-semibold text-white mb-2">Deliver Results</h3>
              <p className="text-gray-300">Showcase completed work and gather client feedback.</p>
            </div>
          </div>
        </div>

        {/* Social Proof - Case Studies */}
        <div>
          <h2 className="text-5xl font-bold font-inter text-white text-center mb-12">Case Studies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className={`bg-${primary} p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300`}>
              <img src="https://via.placeholder.com/300x200?text=Case+Study+1" alt="Case Study 1" className="w-full h-48 object-cover rounded-lg mb-4" />
              <h3 className="text-2xl font-semibold text-white mb-2">Tech Startup Growth</h3>
              <p className="text-gray-300 mb-4">Helped a tech startup increase productivity by 40% through streamlined workflows.</p>
              <p className="text-sm text-gray-400">Result: 40% productivity boost</p>
            </div>
            <div className={`bg-${primary} p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300`}>
              <img src="https://via.placeholder.com/300x200?text=Case+Study+2" alt="Case Study 2" className="w-full h-48 object-cover rounded-lg mb-4" />
              <h3 className="text-2xl font-semibold text-white mb-2">E-commerce Expansion</h3>
              <p className="text-gray-300 mb-4">Supported an e-commerce business in scaling operations and improving client satisfaction.</p>
              <p className="text-sm text-gray-400">Result: 25% revenue increase</p>
            </div>
            <div className={`bg-${primary} p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300`}>
              <img src="https://via.placeholder.com/300x200?text=Case+Study+3" alt="Case Study 3" className="w-full h-48 object-cover rounded-lg mb-4" />
              <h3 className="text-2xl font-semibold text-white mb-2">Marketing Agency Success</h3>
              <p className="text-gray-300 mb-4">Empowered a marketing agency to deliver projects faster and more efficiently.</p>
              <p className="text-sm text-gray-400">Result: 30% faster delivery</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Features;