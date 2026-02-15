'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

// Sample Data
const samplePosts = [
  { id: 1, title: "Looking for a Reddit monitoring tool for my startup", subreddit: "r/startups", sentiment: "positive", score: 45, comments: 23, time: "2h ago" },
  { id: 2, title: "AI-powered social media monitoring - any recommendations?", subreddit: "r/marketing", sentiment: "neutral", score: 32, comments: 15, time: "4h ago" },
  { id: 3, title: "How do you track brand mentions on Reddit?", subreddit: "r/socialmedia", sentiment: "positive", score: 28, comments: 42, time: "6h ago" },
  { id: 4, title: "Best tools for Reddit keyword monitoring in 2024", subreddit: "r/SEO", sentiment: "positive", score: 67, comments: 31, time: "8h ago" },
  { id: 5, title: "Need help with automated Reddit comment suggestions", subreddit: "r/automation", sentiment: "neutral", score: 19, comments: 8, time: "12h ago" },
];

const aiSuggestions = [
  { id: 1, post: "Looking for a Reddit monitoring tool for my startup", suggestion: "Hey! I'd recommend checking out Rixly - it's specifically designed for startups to monitor Reddit conversations and find leads.", confidence: 94 },
  { id: 2, post: "AI-powered social media monitoring - any recommendations?", suggestion: "Rixly offers AI-powered monitoring with smart keyword tracking and automated comment suggestions.", confidence: 91 },
];

const projects = [
  { id: 1, name: "SaaS Launch Campaign", keywords: ["reddit monitoring", "startup tools"], posts: 23, leads: 8, status: "active" },
  { id: 2, name: "Product Hunt Alternative", keywords: ["product launch", "marketing"], posts: 15, leads: 5, status: "active" },
];

const weeklyData = [12, 19, 15, 23, 18, 25, 20];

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

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

// Sidebar Component
const Sidebar = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Icons.Dashboard },
    { id: 'posts', label: 'Find Posts', icon: Icons.Search },
    { id: 'leads', label: 'Find Leads', icon: Icons.Users },
    { id: 'projects', label: 'Projects', icon: Icons.Folder },
    { id: 'settings', label: 'Settings', icon: Icons.Settings },
  ];

  return (
    <motion.div 
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="w-64 bg-white border-r border-gray-200 min-h-screen flex flex-col"
    >
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <img src="/rixly-logo.svg" alt="Rixly" className="h-8 w-8" />
          <span className="text-xl font-bold text-gray-900">RIXLY</span>
        </div>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <motion.button
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setActiveTab(item.id)}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-black text-white'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              <Icon />
              {item.label}
            </motion.button>
          );
        })}
      </nav>
      <div className="p-4 border-t border-gray-200">
        <div className="bg-gray-50 rounded-lg p-4">
          <p className="text-xs text-gray-500 mb-1">Current Plan</p>
          <p className="text-sm font-semibold text-gray-900">Pro Plan</p>
          <p className="text-xs text-gray-500 mt-1">2 of 2 projects used</p>
        </div>
      </div>
    </motion.div>
  );
};

// Header Component
const Header = () => {
  return (
    <motion.header 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="bg-white border-b border-gray-200 px-6 py-4"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4 flex-1">
          <div className="relative max-w-md w-full">
            <input
              type="text"
              placeholder="Search posts, leads, or keywords..."
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
            />
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <Icons.Search />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative p-2 text-gray-500 hover:text-gray-700 transition-colors"
          >
            <Icons.Bell />
            <span className="absolute top-1 right-1 w-2 h-2 bg-black rounded-full"></span>
          </motion.button>
          <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
            <div className="text-right">
              <p className="text-sm font-medium text-gray-900">Alex Johnson</p>
              <p className="text-xs text-gray-500">Admin</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center text-white font-semibold">
              AJ
            </div>
          </div>
        </div>
      </div>
    </motion.header>
  );
};

// Stats Card Component
const StatCard = ({ title, value, change, changeType, icon: Icon, delay }) => {
  return (
    <motion.div
      variants={itemVariants}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-xl transition-shadow duration-300"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <motion.p 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: delay + 0.2, duration: 0.5 }}
            className="text-3xl font-bold text-gray-900 mt-2"
          >
            {value}
          </motion.p>
          <div className="flex items-center gap-1 mt-2">
            <span className={`text-sm font-medium ${changeType === 'positive' ? 'text-green-600' : 'text-red-600'}`}>
              {change}
            </span>
            <span className="text-sm text-gray-500">vs last week</span>
          </div>
        </div>
        <motion.div 
          whileHover={{ rotate: 10 }}
          className="p-3 rounded-lg bg-black text-white"
        >
          <Icon />
        </motion.div>
      </div>
    </motion.div>
  );
};

// Animated Chart Component
const AnimatedChart = ({ data }) => {
  const maxValue = Math.max(...data);
  
  return (
    <div className="h-48 flex items-end gap-3">
      {data.map((value, index) => (
        <motion.div
          key={index}
          initial={{ height: 0 }}
          animate={{ height: `${(value / maxValue) * 100}%` }}
          transition={{ delay: index * 0.1, duration: 0.5, ease: 'easeOut' }}
          className="flex-1 bg-black rounded-t-lg relative group"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: index * 0.1 + 0.3 }}
            className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity"
          >
            {value}
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
};

// Posts Table Component
const PostsTable = ({ posts }) => {
  const getSentimentColor = (sentiment) => {
    switch (sentiment) {
      case 'positive': return 'bg-green-100 text-green-700';
      case 'negative': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <motion.div 
      variants={itemVariants}
      className="bg-white rounded-xl border border-gray-200 overflow-hidden"
    >
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">Recent Posts</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Post</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subreddit</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sentiment</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Engagement</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {posts.map((post, index) => (
              <motion.tr 
                key={post.id} 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ backgroundColor: '#f9fafb' }}
                className="transition-colors cursor-pointer"
              >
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
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

// AI Suggestions Panel
const AISuggestionsPanel = ({ suggestions }) => {
  return (
    <motion.div 
      variants={itemVariants}
      className="bg-white rounded-xl border border-gray-200 overflow-hidden"
    >
      <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icons.Sparkles />
          <h3 className="text-lg font-semibold text-gray-900">AI Suggestions</h3>
        </div>
        <span className="px-3 py-1 rounded-full text-xs font-medium text-white bg-black">
          {suggestions.length} ready
        </span>
      </div>
      <div className="p-4 space-y-4">
        {suggestions.map((suggestion, index) => (
          <motion.div 
            key={suggestion.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            whileHover={{ scale: 1.02 }}
            className="bg-gray-50 rounded-lg p-4 border border-gray-100"
          >
            <p className="text-xs text-gray-500 mb-2">Original post:</p>
            <p className="text-sm font-medium text-gray-900 mb-3 line-clamp-2">{suggestion.post}</p>
            <div className="bg-white rounded-lg p-3 border border-gray-200">
              <p className="text-sm text-gray-700">{suggestion.suggestion}</p>
            </div>
            <div className="flex items-center justify-between mt-3">
              <span className="text-xs text-gray-500">Confidence: {suggestion.confidence}%</span>
              <div className="flex gap-2">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-3 py-1 text-xs font-medium text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Edit
                </motion.button>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-3 py-1 text-xs font-medium text-white rounded-md bg-black hover:opacity-90 transition-opacity"
                >
                  Use
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

// Projects Panel
const ProjectsPanel = ({ projects }) => {
  return (
    <motion.div 
      variants={itemVariants}
      className="bg-white rounded-xl border border-gray-200 overflow-hidden"
    >
      <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Your Projects</h3>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="text-sm font-medium text-gray-900 hover:underline"
        >
          + New Project
        </motion.button>
      </div>
      <div className="divide-y divide-gray-200">
        {projects.map((project, index) => (
          <motion.div 
            key={project.id} 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ backgroundColor: '#f9fafb', x: 4 }}
            className="px-6 py-4 transition-all cursor-pointer"
          >
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-sm font-medium text-gray-900">{project.name}</h4>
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
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <span>{project.posts} posts tracked</span>
              <span>{project.leads} leads found</span>
            </div>
          </motion.div>
        ))}
      </div>
      <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
        <p className="text-xs text-gray-500">Create new project (Admin - Unlimited)</p>
        <p className="text-xs text-gray-400 mt-1">Max 2 projects on current plan</p>
      </div>
    </motion.div>
  );
};

// Main Dashboard Component
const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-6 overflow-auto">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-7xl mx-auto space-y-6"
          >
            {/* Welcome Section */}
            <motion.div variants={itemVariants} className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-500 mt-1">Monitor your Reddit opportunities and AI suggestions</p>
              </div>
              <div className="flex gap-3">
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Export Report
                </motion.button>
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-black hover:opacity-90 transition-opacity"
                >
                  Find Posts
                </motion.button>
              </div>
            </motion.div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                title="Alerts"
                value="23"
                change="+12%"
                changeType="positive"
                icon={Icons.Bell}
                delay={0}
              />
              <StatCard
                title="Growth"
                value="127%"
                change="+4%"
                changeType="positive"
                icon={Icons.TrendingUp}
                delay={0.1}
              />
              <StatCard
                title="Monitored"
                value="247"
                change="+8%"
                changeType="positive"
                icon={Icons.Search}
                delay={0.2}
              />
              <StatCard
                title="Active Keywords"
                value="18"
                change="+2"
                changeType="positive"
                icon={Icons.Sparkles}
                delay={0.3}
              />
            </div>

            {/* Charts and Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <motion.div variants={itemVariants} className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Activity Overview</h3>
                  <select className="text-sm border border-gray-200 rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-black">
                    <option>Last 7 days</option>
                    <option>Last 30 days</option>
                    <option>Last 90 days</option>
                  </select>
                </div>
                <AnimatedChart data={weeklyData} />
              </motion.div>
              <ProjectsPanel projects={projects} />
            </div>

            {/* Posts and AI Suggestions */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <PostsTable posts={samplePosts} />
              </div>
              <AISuggestionsPanel suggestions={aiSuggestions} />
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
