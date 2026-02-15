import React from 'react';

const Features = ({ theme }) => {
  const accent = `accent-${theme}`;

  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Why It Matters - 3 Column Stats */}
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold font-inter text-gray-900 mb-12">Why It Matters</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-secondary p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="text-6xl font-bold text-gray-900 mb-4">10M+</div>
              <p className="text-xl text-gray-700">Active Users Worldwide</p>
            </div>
            <div className="bg-secondary p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="text-6xl font-bold text-gray-900 mb-4">99.9%</div>
              <p className="text-xl text-gray-700">Uptime Guarantee</p>
            </div>
            <div className="bg-secondary p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="text-6xl font-bold text-gray-900 mb-4">24/7</div>
              <p className="text-xl text-gray-700">Customer Support</p>
            </div>
          </div>
        </div>

        {/* Features - 4 Card Grid */}
        <div className="mb-20">
          <h2 className="text-5xl font-bold font-inter text-gray-900 text-center mb-12">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-secondary p-6 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 text-center">
              <img src="icon-monitoring.svg" alt="Monitoring Icon" className="w-16 h-16 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Real-Time Monitoring</h3>
              <p className="text-gray-700">Track performance metrics in real-time with intuitive dashboards.</p>
            </div>
            <div className="bg-secondary p-6 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 text-center">
              <img src="icon-analytics.svg" alt="Analytics Icon" className="w-16 h-16 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Advanced Analytics</h3>
              <p className="text-gray-700">Gain insights with powerful analytics and customizable reports.</p>
            </div>
            <div className="bg-secondary p-6 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 text-center">
              <img src="icon-integration.svg" alt="Integration Icon" className="w-16 h-16 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Seamless Integration</h3>
              <p className="text-gray-700">Connect with your favorite tools and platforms effortlessly.</p>
            </div>
            <div className="bg-secondary p-6 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 text-center">
              <img src="icon-security.svg" alt="Security Icon" className="w-16 h-16 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Enterprise Security</h3>
              <p className="text-gray-700">Protect your data with top-tier security and compliance standards.</p>
            </div>
          </div>
        </div>

        {/* How It Works - Numbered Steps */}
        <div className="mb-20">
          <h2 className="text-5xl font-bold font-inter text-gray-900 text-center mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className={`w-16 h-16 bg-${accent} text-secondary rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4`}>1</div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Sign Up</h3>
              <p className="text-gray-700">Create your account in minutes with our simple onboarding process.</p>
            </div>
            <div className="text-center">
              <div className={`w-16 h-16 bg-${accent} text-secondary rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4`}>2</div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Integrate</h3>
              <p className="text-gray-700">Connect your existing tools and import your data seamlessly.</p>
            </div>
            <div className="text-center">
              <div className={`w-16 h-16 bg-${accent} text-secondary rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4`}>3</div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Monitor</h3>
              <p className="text-gray-700">Track performance and insights with real-time dashboards.</p>
            </div>
            <div className="text-center">
              <div className={`w-16 h-16 bg-${accent} text-secondary rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4`}>4</div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Scale</h3>
              <p className="text-gray-700">Grow your business with scalable solutions and premium support.</p>
            </div>
          </div>
        </div>

        {/* Social Proof - Testimonials */}
        <div>
          <h2 className="text-5xl font-bold font-inter text-gray-900 text-center mb-12">What Our Customers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-secondary p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
              <p className="text-gray-700 mb-4 italic">"Userixly transformed our workflow. Highly recommend!"</p>
              <div className="flex items-center">
                <img src="avatar1.png" alt="Customer Avatar" className="w-12 h-12 rounded-full mr-4" />
                <div>
                  <p className="font-semibold text-gray-900">John Doe</p>
                  <p className="text-gray-600">CEO, TechCorp</p>
                </div>
              </div>
            </div>
            <div className="bg-secondary p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
              <p className="text-gray-700 mb-4 italic">"Incredible analytics and ease of use. Game changer."</p>
              <div className="flex items-center">
                <img src="avatar2.png" alt="Customer Avatar" className="w-12 h-12 rounded-full mr-4" />
                <div>
                  <p className="font-semibold text-gray-900">Jane Smith</p>
                  <p className="text-gray-600">CTO, InnovateInc</p>
                </div>
              </div>
            </div>
            <div className="bg-secondary p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
              <p className="text-gray-700 mb-4 italic">"Reliable and secure. Our team loves it."</p>
              <div className="flex items-center">
                <img src="avatar3.png" alt="Customer Avatar" className="w-12 h-12 rounded-full mr-4" />
                <div>
                  <p className="font-semibold text-gray-900">Mike Johnson</p>
                  <p className="text-gray-600">Manager, DataFlow</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Features;