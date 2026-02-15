'use client';

import React, { useState } from 'react';

// Sample Data
const samplePosts = [
  { id: 1, title: "Looking for a Reddit monitoring tool for my startup", subreddit: "r/startups", sentiment: "positive", score: 45, comments: 23, time: "2h ago" },
  { id: 2, title: "AI-powered social media monitoring - any recommendations?", subreddit: "r/marketing", sentiment: "neutral", score: 32, comments: 15, time: "4h ago" },
  { id: 3, title: "How do you track brand mentions on Reddit?", subreddit: "r/socialmedia", sentiment: "positive", score: 28, comments: 42, time: "6h ago" },
  { id: 4, title: "Best tools for Reddit keyword monitoring in 2024", subreddit: "r/SEO", sentiment: "positive", score: 67, comments: 31, time: "8h ago" },
];

const aiSuggestions = [
  { id: 1, post: "Looking for a Reddit monitoring tool for my startup", suggestion: "Hey! I'd recommend checking out Rixly - it's specifically designed for startups to monitor Reddit conversations and find leads.", confidence: 94 },
  { id: 2, post: "AI-powered social media monitoring - any recommendations?", suggestion: "Rixly offers AI-powered monitoring with smart keyword tracking and automated comment suggestions.", confidence: 91 },
];

const projects = [
  { id: 1, name: "SaaS Launch Campaign", keywords: ["reddit monitoring", "startup tools"], posts: 23, leads: 8, status: "active" },
  { id: 2, name: "Product Hunt Alternative", keywords: ["product launch", "marketing"], posts: 15, leads: 5, status: "active" },
];

// Icons
const Icons = {
  Dashboard: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>,
  Search: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>,
  Users: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>,
  Folder: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" /></svg>,
  Settings: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
  Bell: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>,
  TrendingUp: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>,
  Sparkles: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>,
};

// Glass Card Component
const GlassCard = ({ children, className = '' }) => {
  return (
    <div className={`bg-white/80 backdrop-blur-md rounded-2xl border border-white/50 shadow-xl ${className}`}>
      {children}
    </div>
  );
};

// Sidebar Component
const Sidebar = ({ activeTab, setActiveTab, theme }) => {
  const getGradient = () => {
    switch (theme) {
      case 'blue':
        return 'from-blue-900 via-blue-700 to-blue-500';
      case 'teal':
        return 'from-teal-900 via-teal-700 to-teal-500';
      default:
        return 'from-indigo-900 via-indigo-700 to-purple-500';
    }
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Icons.Dashboard },
    { id: 'posts', label: 'Find Posts', icon: Icons.Search },
    { id: 'leads', label: 'Find Leads', icon: Icons.Users },
    { id: 'projects', label: 'Projects', icon: Icons.Folder },
    { id: 'settings', label: 'Settings', icon: Icons.Settings },
  ];

  return (
    <div className="w-72 min-h-screen flex flex-col relative">
      {/* Background gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${getGradient()}`}></div>
      
      {/* Content */}
      <div className="relative z-10 p-6 flex flex-col h-full">
        <div className="mb-8">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center">
              <img src="/rixly-logo.svg" alt="Rixly" className="h-6 w-6" />
            </div>
            <span className="text-xl font-bold text-white">RIXLY</span>
          </div>
        </div>
        
        <nav className="flex-1 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-white/20 backdrop-blur-md text-white shadow-lg'
                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon />
                {item.label}
              </button>
            );
          })}
        </nav>
        
        <div className="mt-auto">
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
            <p className="text-xs text-white/60 mb-1">Current Plan</p>
            <p className="text-sm font-semibold text-white">Pro Plan</p>
            <p className="text-xs text-white/60 mt-1">2 of 2 projects used</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Header Component
const Header = ({ theme }) => {
  return (
    <header className="px-6 py-4">
      <GlassCard className="px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative max-w-md w-full">
              <input
                type="text"
                placeholder="Search posts, leads, or keywords..."
                className="w-full pl-10 pr-4 py-2 bg-gray-50/50 border border-gray-200/50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-transparent backdrop-blur-sm"
              />
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <Icons.Search />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-gray-600 hover:text-gray-900 transition-colors">
              <Icons.Bell />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">Alex Johnson</p>
                <p className="text-xs text-gray-500">Admin</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold shadow-lg">
                AJ
              </div>
            </div>
          </div>
        </div>
      </GlassCard>
    </header>
  );
};

// Stats Card Component
const StatCard = ({ title, value, change, changeType, icon: Icon, theme }) => {
  const getGradient = () => {
    switch (theme) {
      case 'blue':
        return 'from-blue-500 to-blue-600';
      case 'teal':
        return 'from-teal-500 to-teal-600';
      default:
        return 'from-indigo-500 to-purple-600';
    }
  };

  return (
    <GlassCard className="p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
          <div className="flex items-center gap-1 mt-2">
            <span className={`text-sm font-medium ${changeType === 'positive' ? 'text-green-600' : 'text-red-600'}`}>
              {change}
            </span>
            <span className="text-sm text-gray-500">vs last week</span>
          </div>
        </div>
        <div className={`p-3 rounded-xl bg-gradient-to-br ${getGradient()} text-white shadow-lg`}>
          <Icon />
        </div>
      </div>
    </GlassCard>
  );
};

// Posts Table Component
const PostsTable = ({ posts, theme }) => {
  const getSentimentColor = (sentiment) => {
    switch (sentiment) {
      case 'positive': return 'bg-green-100/80 text-green-700 backdrop-blur-sm';
      case 'negative': return 'bg-red-100/80 text-red-700 backdrop-blur-sm';
      default: return 'bg-gray-100/80 text-gray-700 backdrop-blur-sm';
    }
  };

  return (
    <GlassCard className="overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200/50">
        <h3 className="text-lg font-semibold text-gray-900">Recent Posts</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50/50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Post</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subreddit</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sentiment</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Engagement</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200/50">
            {posts.map((post) => (
              <tr key={post.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-6 py-4">
                  <p className="text-sm font-medium text-gray-900 max-w-xs truncate">{post.title}</p>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-gray-600">{post.subreddit}</span>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getSentimentColor(post.sentiment)}`}>
                    {post.sentiment}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" /></svg>
                      {post.score}
                    </span>
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                      {post.comments}
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </GlassCard>
  );
};

// AI Suggestions Panel
const AISuggestionsPanel = ({ suggestions, theme }) => {
  const getGradient = () => {
    switch (theme) {
      case 'blue':
        return 'from-blue-500 to-blue-600';
      case 'teal':
        return 'from-teal-500 to-teal-600';
      default:
        return 'from-indigo-500 to-purple-600';
    }
  };

  const getGradientBg = () => {
    switch (theme) {
      case 'blue':
        return 'from-blue-50/50 to-blue-100/50';
      case 'teal':
        return 'from-teal-50/50 to-teal-100/50';
      default:
        return 'from-indigo-50/50 to-purple-50/50';
    }
  };

  return (
    <GlassCard className="overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200/50 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icons.Sparkles />
          <h3 className="text-lg font-semibold text-gray-900">AI Suggestions</h3>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium text-white bg-gradient-to-r ${getGradient()}`}>
          {suggestions.length} ready
        </span>
      </div>
      <div className="p-4 space-y-4">
        {suggestions.map((suggestion) => (
          <div key={suggestion.id} className={`bg-gradient-to-br ${getGradientBg()} backdrop-blur-sm rounded-xl p-4 border border-indigo-100/50`}>
            <p className="text-xs text-gray-500 mb-2">Original post:</p>
            <p className="text-sm font-medium text-gray-900 mb-3 line-clamp-2">{suggestion.post}</p>
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-3 border border-gray-200/50">
              <p className="text-sm text-gray-700">{suggestion.suggestion}</p>
            </div>
            <div className="flex items-center justify-between mt-3">
              <span className="text-xs text-gray-500">Confidence: {suggestion.confidence}%</span>
              <div className="flex gap-2">
                <button className="px-3 py-1 text-xs font-medium text-gray-600 hover:text-gray-900 transition-colors">
                  Edit
                </button>
                <button className={`px-3 py-1 text-xs font-medium text-white rounded-lg bg-gradient-to-r ${getGradient()} hover:opacity-90 transition-opacity`}>
                  Use
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
};

// Projects Panel
const ProjectsPanel = ({ projects, theme }) => {
  const getGradient = () => {
    switch (theme) {
      case 'blue':
        return 'from-blue-500 to-blue-600';
      case 'teal':
        return 'from-teal-500 to-teal-600';
      default:
        return 'from-indigo-500 to-purple-600';
    }
  };

  return (
    <GlassCard className="overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200/50 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Your Projects</h3>
        <button className="text-sm font-medium text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600 hover:opacity-80">
          + New Project
        </button>
      </div>
      <div className="divide-y divide-gray-200/50">
        {projects.map((project) => (
          <div key={project.id} className="px-6 py-4 hover:bg-gray-50/50 transition-colors cursor-pointer">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-sm font-medium text-gray-900">{project.name}</h4>
              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium capitalize ${
                project.status === 'active' ? 'bg-green-100/80 text-green-700 backdrop-blur-sm' : 'bg-gray-100/80 text-gray-700 backdrop-blur-sm'
              }`}>
                {project.status}
              </span>
            </div>
            <div className="flex flex-wrap gap-1 mb-2">
              {project.keywords.map((keyword, idx) => (
                <span key={idx} className="px-2 py-0.5 bg-gray-100/80 text-gray-600 text-xs rounded-full backdrop-blur-sm">
                  {keyword}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <span>{project.posts} posts tracked</span>
              <span>{project.leads} leads found</span>
            </div>
          </div>
        ))}
      </div>
      <div className="px-6 py-3 bg-gray-50/50 border-t border-gray-200/50">
        <p className="text-xs text-gray-500">Create new project (Admin - Unlimited)</p>
        <p className="text-xs text-gray-400 mt-1">Max 2 projects on current plan</p>
      </div>
    </GlassCard>
  );
};

// Main Dashboard Component
const Dashboard = ({ theme = 'default' }) => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const getGradient = () => {
    switch (theme) {
      case 'blue':
        return 'from-blue-900 via-blue-700 to-blue-500';
      case 'teal':
        return 'from-teal-900 via-teal-700 to-teal-500';
      default:
        return 'from-indigo-900 via-indigo-700 to-purple-500';
    }
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${getGradient()} flex`}>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} theme={theme} />
      <div className="flex-1 flex flex-col">
        <Header theme={theme} />
        <main className="flex-1 p-6 overflow-auto">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Welcome Section */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-white">Dashboard</h1>
                <p className="text-white/70 mt-1">Monitor your Reddit opportunities with glassmorphic clarity</p>
              </div>
              <div className="flex gap-3">
                <button className="px-4 py-2 bg-white/80 backdrop-blur-md border border-white/50 rounded-xl text-sm font-medium text-gray-700 hover:bg-white transition-all shadow-lg">
                  Export Report
                </button>
                <button className="px-4 py-2 rounded-xl text-sm font-medium text-white transition-all shadow-lg bg-gradient-to-r from-indigo-500 to-purple-600 hover:shadow-xl hover:-translate-y-0.5">
                  Find Posts
                </button>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                title="Alerts"
                value="23"
                change="+12%"
                changeType="positive"
                icon={Icons.Bell}
                theme={theme}
              />
              <StatCard
                title="Growth"
                value="127%"
                change="+4%"
                changeType="positive"
                icon={Icons.TrendingUp}
                theme={theme}
              />
              <StatCard
                title="Monitored"
                value="247"
                change="+8%"
                changeType="positive"
                icon={Icons.Search}
                theme={theme}
              />
              <StatCard
                title="Active Keywords"
                value="18"
                change="+2"
                changeType="positive"
                icon={Icons.Sparkles}
                theme={theme}
              />
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <PostsTable posts={samplePosts} theme={theme} />
              </div>
              <div className="space-y-6">
                <ProjectsPanel projects={projects} theme={theme} />
                <AISuggestionsPanel suggestions={aiSuggestions} theme={theme} />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
