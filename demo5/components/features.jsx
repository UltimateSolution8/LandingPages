'use client';

import React from 'react';
import { Search, Sparkles, Eye, MessageSquare, LayoutDashboard } from 'lucide-react';

const Features = ({ theme }) => {
  const features = [
    {
      icon: <Search className="w-12 h-12 text-accent" />,
      title: "Keyword tracking",
      description: "Follow exact brand, competitor, and category keywords. Get alerted when they appear in new Reddit threads."
    },
    {
      icon: <Sparkles className="w-12 h-12 text-accent" />,
      title: "Auto keyword extraction",
      description: "Let AI surface emerging topics automatically so you never miss a timely conversation.",
      badge: "New"
    },
    {
      icon: <Eye className="w-12 h-12 text-accent" />,
      title: "Reddit monitoring",
      description: "Watch target subreddits for relevant posts and comments as they happen — no manual searching."
    },
    {
      icon: <MessageSquare className="w-12 h-12 text-accent" />,
      title: "AI comment suggestions",
      description: "Receive context-aware reply drafts tuned to your voice and goals. Approve and post fast."
    },
    {
      icon: <LayoutDashboard className="w-12 h-12 text-accent" />,
      title: "Dashboard & alerts",
      description: "Prioritized inbox, trends over time, and notifications that keep your team in the loop."
    }
  ];

  return (
    <section id="features" className="py-20 bg-secondary overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Everything you need to spot and act on opportunities</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">Track what matters, discover what's next, and respond with AI — all in one place</p>
        </div>

        {/* Features - 5 Card Grid */}
        <div className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-primary p-6 rounded-xl shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300 text-center border border-gray-700">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-semibold text-white mb-2">
                  {feature.title}
                  {feature.badge && <span className="ml-2 text-xs bg-green-500 text-white px-2 py-1 rounded">{feature.badge}</span>}
                </h3>
                <p className="text-gray-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Features;
