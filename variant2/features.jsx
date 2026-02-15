import React from 'react';

const Features = ({ theme }) => {
  const secondary = `secondary-${theme}`;
  const accent = `accent-${theme}`;

  const features = [
    {
      icon: '📊',
      title: 'Data Visualization',
      description: 'Transform raw data into stunning, interactive visualizations that tell your story.',
    },
    {
      icon: '🔍',
      title: 'Deep Insights',
      description: 'Uncover hidden patterns and trends with advanced AI-powered analytics.',
    },
    {
      icon: '⚡',
      title: 'Real-Time Updates',
      description: 'Stay ahead with live data feeds and instant notifications on key metrics.',
    },
    {
      icon: '🔒',
      title: 'Secure & Compliant',
      description: 'Enterprise-grade security ensures your data is protected and compliant.',
    },
  ];

  return (
    <section id="features" className={`py-20 bg-${secondary}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold font-inter text-gray-900 text-center mb-12">Powerful Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 text-center">
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-700">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;