'use client';

import React, { useState, useEffect } from 'react';

// Sample Data
const samplePosts = [
  { id: 1, title: "Looking for a Reddit monitoring tool for my startup", subreddit: "r/startups", sentiment: "positive", score: 45, comments: 23, time: "2h ago", status: "new" },
  { id: 2, title: "AI-powered social media monitoring - any recommendations?", subreddit: "r/marketing", sentiment: "neutral", score: 32, comments: 15, time: "4h ago", status: "new" },
  { id: 3, title: "How do you track brand mentions on Reddit?", subreddit: "r/socialmedia", sentiment: "positive", score: 28, comments: 42, time: "6h ago", status: "viewed" },
  { id: 4, title: "Best tools for Reddit keyword monitoring in 2024", subreddit: "r/SEO", sentiment: "positive", score: 67, comments: 31, time: "8h ago", status: "viewed" },
  { id: 5, title: "Need help with automated Reddit comment suggestions", subreddit: "r/automation", sentiment: "neutral", score: 19, comments: 8, time: "12h ago", status: "saved" },
  { id: 6, title: "Reddit marketing strategy for B2B SaaS", subreddit: "r/SaaS", sentiment: "positive", score: 54, comments: 27, time: "1d ago", status: "viewed" },
];

const aiSuggestions = [
  { id: 1, post: "Looking for a Reddit monitoring tool for my startup", suggestion: "Hey! I'd recommend checking out Rixly - it's specifically designed for startups to monitor Reddit conversations and find leads. Happy to share more details!", confidence: 94, used: 12 },
  { id: 2, post: "AI-powered social media monitoring - any recommendations?", suggestion: "Rixly offers AI-powered monitoring with smart keyword tracking and automated comment suggestions. Perfect for what you're looking for!", confidence: 91, used: 8 },
  { id: 3, post: "How do you track brand mentions on Reddit?", suggestion: "I use Rixly for this - it tracks keywords across subreddits and sends alerts when your brand is mentioned. The AI suggestions are a game changer!", confidence: 88, used: 15 },
];

const projects = [
  { id: 1, name: "SaaS Launch Campaign", keywords: ["reddit monitoring", "startup tools"], posts: 23, leads: 8, status: "active", lastActive: "2m ago" },
  { id: 2, name: "Product Hunt Alternative", keywords: ["product launch", "marketing"], posts: 15, leads: 5, status: "active", lastActive: "15m ago" },
  { id: 3, name: "Competitor Analysis", keywords: ["brand mentions", "tracking"], posts: 42, leads: 12, status: "paused", lastActive: "2h ago" },
];

const realTimeStats = {
  activeMonitors: 247,
  newAlerts: 23,
  avgResponseTime: "1.2s",
  uptime: "99.9%",
};

// Icons
const Icons = {
  Dashboard: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>,
  Search: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>,
  Users: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>,
  Folder: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" /></svg>,
  Settings: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
  Bell: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>,
  TrendingUp: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>,
  Activity: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
  Clock: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  Wifi: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" /></svg>,
  Sparkles: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>,
  CheckCircle: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
};

// Live Indicator Component
const LiveIndicator = () => {
  return (
    <div className="flex items-center gap-2">
      <span className="relative flex h-3 w-3">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
      </span>
      <span className="text-xs font-medium text-blue-600">LIVE</span>
    </div>
  );
};

// Sidebar Component
const Sidebar = ({ activeTab, setActiveTab, theme }) => {
  const getAccentColor = () => {
    switch (theme) {
      case 'blue': return 'bg-blue-600';
      case 'teal': return 'bg-teal-600';
      default: return 'bg-blue-600';
    }
  };

  const getAccentText = () => {
    switch (theme) {
      case 'blue': return 'text-blue-600';
      case 'teal': return 'text-teal-600';
      default: return 'text-blue-600';
    }
  };

  const getAccentBg = () => {
    switch (theme) {
      case 'blue': return 'bg-blue-50';
      case 'teal': return 'bg-teal-50';
      default: return 'bg-blue-50';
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
    <div className="w-64 bg-white border-r border-gray-200 min-h-screen flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <img src="/rixly-logo.svg" alt="Rixly" className="h-8 w-8" />
          <span className="text-xl font-bold text-gray-900">RIXLY</span>
        </div>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive
                  ? `${getAccentBg()} ${getAccentText()}`
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <Icon />
              {item.label}
              {item.id === 'posts' && (
                <span className="ml-auto bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">3</span>
              )}
            </button>
          );
        })}
      </nav>
      <div className="p-4 border-t border-gray-200">
        <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs text-gray-500">Monitoring Status</p>
            <LiveIndicator />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-gray-600">Active Monitors</span>
              <span className="font-medium text-gray-900">247</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-gray-600">Uptime</span>
              <span className="font-medium text-green-600">99.9%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Header Component
const Header = ({ theme }) => {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4 flex-1">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 rounded-lg border border-blue-200">
            <LiveIndicator />
            <span className="text-xs text-blue-700 font-medium">All systems operational</span>
          </div>
          <div className="relative max-w-md w-full">
            <input
              type="text"
              placeholder="Search posts, leads, or keywords..."
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <Icons.Search />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="relative p-2 text-gray-500 hover:text-gray-700 transition-colors">
            <Icons.Bell />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
          </button>
          <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
            <div className="text-right">
              <p className="text-sm font-medium text-gray-900">Alex Johnson</p>
              <p className="text-xs text-gray-500">Admin</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-semibold">
              AJ
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

// Stats Card Component
const StatCard = ({ title, value, change, changeType, icon: Icon, theme, live }) => {
  const getAccentColor = () => {
    switch (theme) {
      case 'blue': return 'bg-blue-100 text-blue-600';
      case 'teal': return 'bg-teal-100 text-teal-600';
      default: return 'bg-blue-100 text-blue-600';
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all duration-200 relative overflow-hidden">
      {live && (
        <div className="absolute top-4 right-4">
          <LiveIndicator />
        </div>
      )}
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-2">{value}</p>
          <div className="flex items-center gap-1 mt-2">
            <span className={`text-sm font-medium ${changeType === 'positive' ? 'text-green-600' : 'text-red-600'}`}>
              {change}
            </span>
            <span className="text-sm text-gray-500">vs last hour</span>
          </div>
        </div>
        <div className={`p-3 rounded-lg ${getAccentColor()}`}>
          <Icon />
        </div>
      </div>
    </div>
  );
};

// Activity Feed Component
const ActivityFeed = ({ posts, theme }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'new': return 'bg-blue-500';
      case 'viewed': return 'bg-gray-400';
      case 'saved': return 'bg-green-500';
      default: return 'bg-gray-400';
    }
  };

  const getSentimentColor = (sentiment) => {
    switch (sentiment) {
      case 'positive': return 'text-green-600 bg-green-50';
      case 'negative': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icons.Activity />
          <h3 className="text-lg font-semibold text-gray-900">Live Activity Feed</h3>
        </div>
        <LiveIndicator />
      </div>
      <div className="divide-y divide-gray-200 max-h-96 overflow-y-auto">
        {posts.map((post) => (
          <div key={post.id} className="px-6 py-4 hover:bg-gray-50 transition-colors flex items-start gap-4">
            <div className={`w-2 h-2 rounded-full mt-2 ${getStatusColor(post.status)} ${post.status === 'new' ? 'animate-pulse' : ''}`}></div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900 line-clamp-1">{post.title}</p>
              <div className="flex items-center gap-3 mt-1">
                <span className="text-xs text-gray-500">{post.subreddit}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${getSentimentColor(post.sentiment)}`}>
                  {post.sentiment}
                </span>
                <span className="text-xs text-gray-400">{post.time}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span className="flex items-center gap-1">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" /></svg>
                {post.score}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// AI Suggestions Panel
const AISuggestionsPanel = ({ suggestions, theme }) => {
  const getAccentColor = () => {
    switch (theme) {
      case 'blue': return 'bg-blue-600';
      case 'teal': return 'bg-teal-600';
      default: return 'bg-blue-600';
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icons.Sparkles />
          <h3 className="text-lg font-semibold text-gray-900">AI Suggestions</h3>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium text-white ${getAccentColor()}`}>
          {suggestions.length} ready
        </span>
      </div>
      <div className="p-4 space-y-4 max-h-96 overflow-y-auto">
        {suggestions.map((suggestion) => (
          <div key={suggestion.id} className="bg-blue-50 rounded-lg p-4 border border-blue-100">
            <p className="text-xs text-gray-500 mb-2">Original post:</p>
            <p className="text-sm font-medium text-gray-900 mb-3 line-clamp-2">{suggestion.post}</p>
            <div className="bg-white rounded-lg p-3 border border-gray-200">
              <p className="text-sm text-gray-700">{suggestion.suggestion}</p>
            </div>
            <div className="flex items-center justify-between mt-3">
              <div className="flex items-center gap-3">
                <span className="text-xs text-gray-500">Confidence: {suggestion.confidence}%</span>
                <span className="text-xs text-gray-400">Used {suggestion.used}x</span>
              </div>
              <div className="flex gap-2">
                <button className="px-3 py-1 text-xs font-medium text-gray-600 hover:text-gray-900 transition-colors">
                  Edit
                </button>
                <button className={`px-3 py-1 text-xs font-medium text-white rounded-md ${getAccentColor()} hover:opacity-90 transition-opacity`}>
                  Use
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Projects Panel
const ProjectsPanel = ({ projects, theme }) => {
  const getAccentColor = () => {
    switch (theme) {
      case 'blue': return 'text-blue-600';
      case 'teal': return 'text-teal-600';
      default: return 'text-blue-600';
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Your Projects</h3>
        <button className={`text-sm font-medium ${getAccentColor()} hover:underline`}>
          + New Project
        </button>
      </div>
      <div className="divide-y divide-gray-200">
        {projects.map((project) => (
          <div key={project.id} className="px-6 py-4 hover:bg-gray-50 transition-colors cursor-pointer">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-medium text-gray-900">{project.name}</h4>
                {project.status === 'active' && <LiveIndicator />}
              </div>
              <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium capitalize ${
                project.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
              }`}>
                {project.status}
              </span>
            </div>
            <div className="flex flex-wrap gap-1 mb-2">
              {project.keywords.map((keyword, idx) => (
                <span key={idx} className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded">
                  {keyword}
                </span>
              ))}
            </div>
            <div className="flex items-center justify-between text-xs text-gray-500">
              <div className="flex gap-4">
                <span>{project.posts} posts tracked</span>
                <span>{project.leads} leads found</span>
              </div>
              <span>Active {project.lastActive}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
        <p className="text-xs text-gray-500">Create new project (Admin - Unlimited)</p>
        <p className="text-xs text-gray-400 mt-1">Max 2 projects on current plan</p>
      </div>
    </div>
  );
};

// System Status Panel
const SystemStatusPanel = ({ stats }) => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">System Status</h3>
      </div>
      <div className="p-6 grid grid-cols-2 gap-4">
        <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-100">
          <Icons.Wifi />
          <p className="text-xs text-gray-500 mt-2">Active Monitors</p>
          <p className="text-xl font-bold text-gray-900">{stats.activeMonitors}</p>
        </div>
        <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-100">
          <Icons.Bell />
          <p className="text-xs text-gray-500 mt-2">New Alerts</p>
          <p className="text-xl font-bold text-gray-900">{stats.newAlerts}</p>
        </div>
        <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-100">
          <Icons.Clock />
          <p className="text-xs text-gray-500 mt-2">Avg Response</p>
          <p className="text-xl font-bold text-gray-900">{stats.avgResponseTime}</p>
        </div>
        <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-100">
          <Icons.CheckCircle />
          <p className="text-xs text-gray-500 mt-2">Uptime</p>
          <p className="text-xl font-bold text-green-600">{stats.uptime}</p>
        </div>
      </div>
    </div>
  );
};

// Main Dashboard Component
const Dashboard = ({ theme = 'default' }) => {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen bg-blue-50 flex">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} theme={theme} />
      <div className="flex-1 flex flex-col">
        <Header theme={theme} />
        <main className="flex-1 p-6 overflow-auto">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Welcome Section */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Monitoring Dashboard</h1>
                <p className="text-gray-500 mt-1">Real-time Reddit monitoring and AI-powered insights</p>
              </div>
              <div className="flex gap-3">
                <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                  Export Report
                </button>
                <button className={`px-4 py-2 rounded-lg text-sm font-medium text-white transition-colors ${
                  theme === 'blue' ? 'bg-blue-600 hover:bg-blue-700' :
                  theme === 'teal' ? 'bg-teal-600 hover:bg-teal-700' :
                  'bg-blue-600 hover:bg-blue-700'
                }`}>
                  Find Posts
                </button>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                title="Active Monitors"
                value="247"
                change="+12"
                changeType="positive"
                icon={Icons.Wifi}
                theme={theme}
                live
              />
              <StatCard
                title="New Alerts"
                value="23"
                change="+5"
                changeType="positive"
                icon={Icons.Bell}
                theme={theme}
                live
              />
              <StatCard
                title="Avg Response"
                value="1.2s"
                change="-0.3s"
                changeType="positive"
                icon={Icons.Clock}
                theme={theme}
              />
              <StatCard
                title="System Uptime"
                value="99.9%"
                change="+0.1%"
                changeType="positive"
                icon={Icons.CheckCircle}
                theme={theme}
              />
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <ActivityFeed posts={samplePosts} theme={theme} />
              </div>
              <div className="space-y-6">
                <SystemStatusPanel stats={realTimeStats} />
                <ProjectsPanel projects={projects} theme={theme} />
              </div>
            </div>

            {/* AI Suggestions */}
            <AISuggestionsPanel suggestions={aiSuggestions} theme={theme} />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
