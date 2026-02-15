import React from 'react';
import { Search, Sparkles, Eye, MessageSquare, LayoutDashboard } from 'lucide-react';

const Features = ({ theme }) => {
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

  const getSecondaryColor = () => {
    switch (theme) {
      case 'blue':
        return 'bg-blue-800';
      case 'teal':
        return 'bg-teal-800';
      default:
        return 'bg-gray-800';
    }
  };

  const features = [
    {
      icon: <Search className="w-12 h-12 text-emerald-400" />,
      title: 'Keyword tracking',
      description: 'Follow exact brand, competitor, and category keywords. Get alerted when they appear in new Reddit threads.',
    },
    {
      icon: <Sparkles className="w-12 h-12 text-emerald-400" />,
      title: 'Auto keyword extraction',
      description: 'Let AI surface emerging topics automatically so you never miss a timely conversation.',
      badge: 'New',
    },
    {
      icon: <Eye className="w-12 h-12 text-emerald-400" />,
      title: 'Reddit monitoring',
      description: 'Watch target subreddits for relevant posts and comments as they happen — no manual searching.',
    },
    {
      icon: <MessageSquare className="w-12 h-12 text-emerald-400" />,
      title: 'AI comment suggestions',
      description: 'Receive context-aware reply drafts tuned to your voice and goals. Approve and post fast.',
    },
    {
      icon: <LayoutDashboard className="w-12 h-12 text-emerald-400" />,
      title: 'Dashboard & alerts',
      description: 'Prioritized inbox, trends over time, and notifications that keep your team in the loop.',
    },
  ];

  return (
    <section id="features" className={`${getSecondaryColor()} py-20 overflow-hidden`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-inter text-white mb-4">Everything you need to spot and act on opportunities</h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">Track what matters, discover what's next, and respond with AI — all in one place</p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              className={`${getPrimaryColor()} p-6 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 text-center border border-gray-700 ${index === 4 ? 'md:col-span-2 lg:col-span-1' : ''}`}
            >
              <div className="flex justify-center mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                {feature.title}
                {feature.badge && (
                  <span className="text-xs bg-emerald-500 text-white px-2 py-1 rounded ml-2">{feature.badge}</span>
                )}
              </h3>
              <p className="text-gray-300">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
